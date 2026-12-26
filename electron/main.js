const { app, BrowserWindow, ipcMain, protocol } = require("electron");
const path = require("node:path");
const os = require("node:os");
const fs = require("node:fs/promises");
const { execFile } = require("node:child_process");

protocol.registerSchemesAsPrivileged([
  {
    scheme: "wallpaper",
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      stream: true,
    },
  },
]);

const wallpaperDir = path.join(os.homedir(), "Pictures", "wallpapers");

const imageMimeTypes = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
};

function isInsideWallpaperDirectory(filePath) {
  const relative = path.relative(wallpaperDir, path.resolve(filePath));

  return (
    relative !== "" &&
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

function toWallpaperUrl(filePath) {
  const relativePath = path.relative(wallpaperDir, filePath);

  const encodedPath = relativePath
    .split(path.sep)
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `wallpaper://local/${encodedPath}`;
}

async function handleWallpaperRequest(request) {
  try {
    const url = new URL(request.url);
    const segments = url.pathname
      .split("/")
      .filter(Boolean)
      .map((segment) => decodeURIComponent(segment));

    const filePath = path.resolve(wallpaperDir, ...segments);

    if (!isInsideWallpaperDirectory(filePath)) {
      return new Response("Forbidden", { status: 403 });
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = imageMimeTypes[extension];

    if (!contentType) {
      return new Response("Unsupported image type", { status: 415 });
    }

    const image = await fs.readFile(filePath);

    return new Response(image, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-cache",
      },
    });
  } catch {
    return new Response("Image not found", { status: 404 });
  }
}

async function scanImageDirectory(directory, topLevelCategory = null) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      const category = topLevelCategory ?? entry.name;
      const nestedImages = await scanImageDirectory(fullPath, category);
      results.push(...nestedImages);
      continue;
    }

    if (!entry.isFile()) continue;

    const extension = path.extname(entry.name).toLowerCase();
    if (!imageMimeTypes[extension]) continue;

    const stats = await fs.stat(fullPath);

    results.push({
      name: entry.name,
      path: fullPath,
      url: toWallpaperUrl(fullPath),
      category: topLevelCategory,
      modifiedAt: stats.mtimeMs,
      size: stats.size,
    });
  }

  return results;
}

ipcMain.handle("wallpaper:list", async () => {
  try {
    const wallpapers = await scanImageDirectory(wallpaperDir);

    wallpapers.sort((a, b) => b.modifiedAt - a.modifiedAt);

    const categories = [
      ...new Set(
        wallpapers.map((wallpaper) => wallpaper.category).filter(Boolean),
      ),
    ].sort((a, b) => a.localeCompare(b));

    return { wallpapers, categories };
  } catch (error) {
    console.error("Could not scan wallpaper directory: ", error);

    if (error.code === "ENOENT") {
      throw new Error(
        "Wallpaper folder not found. Create ~/Pictures/wallpapers and add images.",
      );
    }

    throw new Error(`Could not load wallpapers: ${error.message}`);
  }
});

ipcMain.handle("wallpaper:apply", async (_event, requestedPath) => {
  if (
    typeof requestedPath !== "string" ||
    !isInsideWallpaperDirectory(requestedPath)
  ) {
    throw new Error("That image is not inside ~/Pictures/wallpapers.");
  }

  const extension = path.extname(requestedPath).toLowerCase();

  if (!imageMimeTypes[extension]) {
    throw new Error("That file type is not supported as a wallpaper.");
  }

  await fs.access(requestedPath);

  return new Promise((resolve, reject) => {
    execFile(
      "awww",
      [
        "img",
        "--transition-type",
        "random",
        "--transition-duration",
        "2",
        "--transition-fps",
        "60",
        requestedPath,
      ],
      { timeout: 20000 },
      (error, stdout, stderr) => {
        if (error) {
          const details = (stderr || error.message || "").trim();

          reject(
            new Error(
              `awww could not set this wallpaper. Is awww-daemon running? ${details}`,
            ),
          );
          return;
        }

        resolve({ success: true, path: requestedPath });
      },
    );
  });
});

async function createWindow() {
  const isDev = !app.isPackaged;

  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 320,
    minHeight: 400,
    transparent: true,
    backgroundColor: "#00000000",
    show: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  if (!isDev) win.removeMenu();

  // win.once("ready-to-show", () => win.show());

  if (isDev) {
    win.loadURL("http://127.0.0.1:5173");
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

app.whenReady().then(() => {
  protocol.handle("wallpaper", handleWallpaperRequest);

  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
