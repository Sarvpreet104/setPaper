const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("wallpaperAPI", {
  getWallpapers: () => ipcRenderer.invoke("wallpaper:list"),

  applyWallpaper: (imagePath) =>
    ipcRenderer.invoke("wallpaper:apply", imagePath),
});
