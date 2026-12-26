import {
  Dot,
  Expand,
  FolderOpen,
  Grid2X2,
  Image,
  ImageIcon,
  Monitor,
  Search,
  X,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import CustomSelect from "./components/CustomSelect";

// --------------------------------------------------
// Helper functions
// --------------------------------------------------

function prettyName(filename = "") {
  return filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return "Unknown size";
  }

  if (bytes === 0) {
    return "0 Bytes";
  }

  const units = ["Bytes", "KB", "MB", "GB", "TB"];

  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  const value = bytes / Math.pow(1024, index);

  return `${value.toFixed(index === 0 ? 0 : 2)} ${units[index]}`;
}

function formatDate(timestamp) {
  if (!Number.isFinite(timestamp)) {
    return "Unknown date";
  }

  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function SkeletonBlock({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl bg-white/[0.07] ${className}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-[skeleton-shimmer_1.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.10] to-transparent" />
    </div>
  );
}

function AppSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading wallpaper library"
      className="relative min-h-screen p-2 text-white"
    >
      {/* Header skeleton */}
      <header className="flex flex-col w-full h-[260px] min-h-[260px] md:h-[380px] p-2 md:p-4">
        <div className="relative flex flex-col justify-between w-full h-full overflow-hidden rounded-3xl border border-white/15 bg-white/[0.035] backdrop-blur-2xl p-4 md:p-8 lg:p-12">
          {/* Header text */}
          <div className="relative z-10 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="size-2 rounded-full" />
              <SkeletonBlock className="h-3 w-40 rounded-full" />
            </div>

            <SkeletonBlock className="h-10 md:h-12 w-44 md:w-56 rounded-lg" />

            <SkeletonBlock className="h-3 w-64 max-w-full rounded-full" />
          </div>

          {/* Search skeleton */}
          <div className="flex items-center gap-3 w-full max-w-4xl h-12 self-center px-4 rounded-full border border-white/15 bg-neutral-950/20 backdrop-blur-xl">
            <SkeletonBlock className="size-5 rounded-full shrink-0" />

            <SkeletonBlock className="h-3 w-40 rounded-full" />

            <div className="ml-auto">
              <SkeletonBlock className="h-7 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </header>

      {/* Toolbar skeleton */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4 px-4 md:px-0 md:pr-4">
        {/* Category pills */}
        <div className="flex items-center gap-2 overflow-hidden">
          {[110, 125, 100, 115].map((width, index) => (
            <SkeletonBlock
              key={index}
              className="h-10 shrink-0 rounded-full"
              style={{ width }}
            />
          ))}
        </div>

        {/* Sort dropdown */}
        <div className="flex items-center gap-3 pl-1 md:pl-0">
          <SkeletonBlock className="h-3 w-10 rounded-full" />
          <SkeletonBlock className="h-10 w-28 rounded-full border border-white/10" />
        </div>
      </div>

      {/* Collection heading */}
      <div className="flex justify-between items-center px-4 mt-5 mb-4">
        <div className="flex flex-col gap-3">
          <SkeletonBlock className="h-2.5 w-28 rounded-full" />
          <SkeletonBlock className="h-6 w-36 rounded-md" />
        </div>

        <SkeletonBlock className="h-4 w-16 rounded-full" />
      </div>

      {/* Wallpaper grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 px-2 md:px-4 py-2 md:py-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className={`relative h-[250px] min-h-[250px] overflow-hidden rounded-3xl border border-white/15 bg-white/[0.045] backdrop-blur-xl ${
              index === 0 ? "md:col-span-2" : ""
            }`}
          >
            {/* Image shimmer */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.025] via-white/[0.07] to-white/[0.025]" />

              <div className="absolute inset-0 -translate-x-full animate-[skeleton-shimmer_1.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />
            </div>

            {/* Information glass panel */}
            <div className="absolute bottom-2 left-2 right-2 flex items-end justify-between gap-3">
              <div className="flex flex-col gap-2 w-fit max-w-[75%] p-3 rounded-2xl border border-white/15 bg-neutral-950/20 backdrop-blur-xl">
                <SkeletonBlock className="h-3 w-32 max-w-full rounded-full" />

                <div className="flex items-center gap-2">
                  <SkeletonBlock className="size-3 rounded-full" />
                  <SkeletonBlock className="h-2 w-12 rounded-full" />
                  <SkeletonBlock className="size-1 rounded-full" />
                  <SkeletonBlock className="h-2 w-14 rounded-full" />
                </div>
              </div>

              {/* Expand button placeholder */}
              <SkeletonBlock className="size-11 shrink-0 rounded-2xl border border-white/15 bg-white/[0.08]" />
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">Loading wallpapers...</span>
    </div>
  );
}

// --------------------------------------------------
// Main application
// --------------------------------------------------

function App() {
  // Wallpaper data
  const [wallpapers, setWallpapers] = useState([]);
  const [categories, setCategories] = useState([]);

  // Filters
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  // Application states
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  // Preview modal
  const [selected, setSelected] = useState(null);

  // Remember only the path of the current wallpaper.
  const [currentPath, setCurrentPath] = useState(() => {
    try {
      return localStorage.getItem("setpaper:current") || "";
    } catch {
      return "";
    }
  });

  // Resolve the saved wallpaper against the latest library.
  const current =
    wallpapers.find((wallpaper) => wallpaper.path === currentPath) ??
    wallpapers[0] ??
    null;

  // --------------------------------------------------
  // Load wallpapers
  // --------------------------------------------------

  async function loadWallpapers() {
    setLoading(true);
    setError("");

    try {
      if (!window.wallpaperAPI?.getWallpapers) {
        throw new Error(
          "Wallpaper API is unavailable. Check your Electron preload configuration.",
        );
      }

      const result = await window.wallpaperAPI.getWallpapers();

      if (!result || !Array.isArray(result.wallpapers)) {
        throw new Error("The wallpaper service returned invalid data.");
      }

      const validWallpapers = result.wallpapers.filter(
        (item) =>
          item &&
          typeof item.path === "string" &&
          typeof item.url === "string" &&
          typeof item.name === "string",
      );

      const validCategories = Array.isArray(result.categories)
        ? result.categories.filter((item) => typeof item === "string")
        : [];

      setWallpapers(validWallpapers);
      setCategories(validCategories);

      // Reset category if it no longer exists.
      setCategory((previous) => {
        if (previous === "all" || validCategories.includes(previous)) {
          return previous;
        }

        return "all";
      });

      // Keep the saved wallpaper if it still exists.
      // Otherwise, select the first available wallpaper.
      setCurrentPath((previous) => {
        const stillExists = validWallpapers.some(
          (wallpaper) => wallpaper.path === previous,
        );

        return stillExists ? previous : (validWallpapers[0]?.path ?? "");
      });

      // Close a preview if its wallpaper was removed.
      setSelected((previous) => {
        if (!previous) return null;

        const stillExists = validWallpapers.some(
          (wallpaper) => wallpaper.path === previous.path,
        );

        return stillExists
          ? validWallpapers.find(
              (wallpaper) => wallpaper.path === previous.path,
            )
          : null;
      });
    } catch (err) {
      console.error("Failed to load wallpapers:", err);

      setError(err?.message || "Could not load your wallpaper collection.");

      setWallpapers([]);
      setCategories([]);
      setCurrentPath("");
      setSelected(null);
    } finally {
      setLoading(false);
    }
  }

  // --------------------------------------------------
  // Apply wallpaper
  // --------------------------------------------------

  async function applyWallpaper(wallpaper) {
    if (!wallpaper?.path) {
      setError("No valid wallpaper was selected.");
      return false;
    }

    if (!window.wallpaperAPI?.applyWallpaper) {
      setError(
        "Wallpaper API is unavailable. Check your Electron preload configuration.",
      );

      return false;
    }

    setApplying(true);
    setError("");

    try {
      await window.wallpaperAPI.applyWallpaper(wallpaper.path);

      // Update current wallpaper only after success.
      setCurrentPath(wallpaper.path);

      // Persist the selected wallpaper.
      try {
        localStorage.setItem("setpaper:current", wallpaper.path);
      } catch (storageError) {
        console.warn("Could not save wallpaper preference:", storageError);
      }

      return true;
    } catch (err) {
      console.error("Failed to apply wallpaper:", err);

      setError(err?.message || "Could not apply the selected wallpaper.");

      return false;
    } finally {
      setApplying(false);
    }
  }

  // --------------------------------------------------
  // Initial loading
  // --------------------------------------------------

  useEffect(() => {
    loadWallpapers();
  }, []);

  // --------------------------------------------------
  // Keyboard shortcuts
  // --------------------------------------------------

  useEffect(() => {
    function handleKeyboardShortcuts(event) {
      // Ctrl + K or Cmd + K: Focus search.
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();

        document.getElementById("wallpaper-search")?.focus();
      }

      // Escape: Close preview.
      if (event.key === "Escape") {
        setSelected(null);
      }
    }

    window.addEventListener("keydown", handleKeyboardShortcuts);

    return () => {
      window.removeEventListener("keydown", handleKeyboardShortcuts);
    };
  }, []);

  // --------------------------------------------------
  // Sorting options
  // --------------------------------------------------

  const sortOptions = [
    { option: "Newest", value: "newest" },
    { option: "Oldest", value: "oldest" },
    { option: "Name", value: "name" },
  ];

  // --------------------------------------------------
  // Search, filter and sort
  // --------------------------------------------------

  const filteredWallpapers = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = wallpapers.filter((wallpaper) => {
      const name = wallpaper.name?.toLowerCase() ?? "";

      const matchesCategory =
        category === "all" || wallpaper.category === category;

      const matchesQuery = name.includes(query);

      return matchesCategory && matchesQuery;
    });

    return [...result].sort((a, b) => {
      if (sort === "oldest") {
        return (a.modifiedAt ?? 0) - (b.modifiedAt ?? 0);
      }

      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      return (b.modifiedAt ?? 0) - (a.modifiedAt ?? 0);
    });
  }, [wallpapers, category, search, sort]);

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  if (loading) {
    return <AppSkeleton />;
  }

  return (
    <div className="relative min-h-screen">
      {/* ==========================================
          HEADER
      ========================================== */}

      <header className="flex flex-col gap-4 w-full h-[260px] min-h-[260px] max-h-[380px] md:h-[380px] p-2 md:p-4">
        <div
          className="relative flex flex-col gap-4 w-full h-full ring-1 ring-white/20 hover:ring-white/50 transition-all duration-300 ease-in-out rounded-3xl overflow-hidden px-4 py-6 lg:px-12 lg:py-12 bg-cover bg-center bg-no-repeat bg-transparent"
          style={
            current?.url
              ? {
                  backgroundImage: `url("${current.url}")`,
                }
              : undefined
          }
        >
          {/* Overlay */}

          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/40 via-neutral-950/20 to-transparent" />

          {/* Header content */}

          <div className="relative z-10 flex flex-col gap-1.5">
            <div className="flex gap-2 items-center text-xs font-semibold tracking-widest">
              <div className="size-1.5 shadow-lg shadow-white/50 bg-white rounded-full" />
              LOCAL WALLPAPER LIBRARY
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-wider">
              setPaper
            </h1>

            <p className="text-sm tracking-wide">
              Browse, discover and set your next desktop wallpaper.
            </p>
          </div>

          {/* Search */}

          <label className="flex self-center w-full max-w-4xl pl-4 pr-1 py-1 gap-2 ring-1 ring-white/20 hover:ring-white/50 transition-all duration-300 ease-in-out rounded-full z-10 mt-6 bg-neutral-950/10 backdrop-blur-xs group/search cursor-text">
            <Search size={20} className="self-center shrink-0" />

            <input
              id="wallpaper-search"
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search images..."
              aria-label="Search wallpapers by filename"
              className="flex-1 outline-0 py-2 min-w-0 bg-transparent"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="shrink-0"
              >
                <X size={20} />
              </button>
            )}

            <div className="shrink-0 text-xs sm:text-sm ring-1 ring-white/20 rounded-full px-4 flex justify-center items-center text-center group-hover/search:ring-white/50 transition-all duration-300 ease-in-out">
              Ctrl + K
            </div>
          </label>
        </div>
      </header>

      {/* ==========================================
          ERROR MESSAGE
      ========================================== */}

      {error && (
        <div
          role="alert"
          className="mx-4 mb-4 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200"
        >
          <div className="flex items-start justify-between gap-3">
            <p className="break-words">{error}</p>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Dismiss error"
              className="shrink-0"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {/* ==========================================
          TOOLBAR
      ========================================== */}

      <div className="md:pr-4 flex flex-col md:flex-row gap-4 md:justify-between overflow-hidden">
        {/* Categories */}

        <div className="flex gap-2 items-center flex-1 overflow-x-auto pl-4 pb-1 md:pb-6 pt-1 h-full scrollbar-custom">
          <button
            type="button"
            className={`rounded-full ring-1 ring-white/20 hover:ring-white/50 transition-all duration-300 ease-in-out px-4 py-2 text-base flex justify-center items-center gap-2 bg-neutral-950/10 backdrop-blur-lg hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 cursor-pointer focus:ring-white/50 focus:outline-none shrink-0 ${
              category === "all" ? "bg-white/20 ring-white/50" : ""
            }`}
            onClick={() => setCategory("all")}
          >
            <Grid2X2 size={20} />
            All Images
          </button>

          {categories.map((folderName) => (
            <button
              type="button"
              key={folderName}
              className={`shrink-0 rounded-full ring-1 ring-white/20 hover:ring-white/50 transition-all duration-300 ease-in-out px-4 py-2 text-base flex justify-center items-center gap-2 bg-neutral-950/10 backdrop-blur-lg hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 cursor-pointer focus:ring-white/50 focus:outline-none ${
                category === folderName ? "bg-white/20 ring-white/50" : ""
              }`}
              onClick={() => setCategory(folderName)}
            >
              <FolderOpen size={20} />

              {folderName}
            </button>
          ))}
        </div>

        {/* Sorter */}

        <div className="flex items-center h-fit gap-2 text-sm text-white/80 pl-4 md:pl-0 pt-1 pb-1 md:pb-0">
          <span className="tracking-wide text-base">Sort:</span>

          <CustomSelect value={sort} onChange={setSort} options={sortOptions} />
        </div>
      </div>

      {/* ==========================================
          COLLECTION HEADING
      ========================================== */}

      <div className="flex gap-4 px-4 justify-between mt-4 mb-4 md:mt-0">
        <div>
          <span className="text-xs font-semibold tracking-widest">
            YOUR COLLECTION
          </span>

          <h2 className="text-xl font-bold tracking-wide">
            {category === "all" ? "All Images" : category}
          </h2>
        </div>

        <div className="flex gap-1 items-center">
          <ImageIcon size={16} />
          {filteredWallpapers.length}{" "}
          {filteredWallpapers.length === 1 ? "image" : "images"}
        </div>
      </div>

      {/* ==========================================
          EMPTY STATES
      ========================================== */}

      {!loading && wallpapers.length === 0 && (
        <div className="px-4 py-10 text-center text-white/70">
          <ImageIcon size={36} className="mx-auto mb-3 opacity-50" />

          <p className="text-base font-semibold">No wallpapers found</p>

          <p className="text-sm mt-2">Add images to ~/Pictures/wallpapers.</p>

          <button
            type="button"
            onClick={loadWallpapers}
            className="mt-4 rounded-full px-5 py-2 ring-1 ring-white/30 hover:bg-white/10 transition"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && wallpapers.length > 0 && filteredWallpapers.length === 0 && (
        <div className="px-4 py-10 text-center text-white/70">
          <Search size={32} className="mx-auto mb-3 opacity-50" />

          <p className="text-base font-semibold">No matching wallpapers</p>

          <p className="text-sm mt-2">Try another search or category.</p>
        </div>
      )}

      {/* ==========================================
          WALLPAPER GRID
      ========================================== */}

      {!loading && filteredWallpapers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-2 md:px-4 py-2 md:py-4">
          {filteredWallpapers.map((wallpaper) => (
            <div
              key={wallpaper.path}
              role="button"
              tabIndex={0}
              aria-label={`Preview ${wallpaper.name}`}
              className="md:first:col-span-2 rounded-3xl w-full h-full max-h-[250px] min-h-[250px] overflow-hidden group cursor-pointer ring-1 ring-white/20 hover:ring-white/50 transition-all ease-in-out duration-300 relative"
              onClick={() => setSelected(wallpaper)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected(wallpaper);
                }
              }}
            >
              {/* Wallpaper image */}

              <img
                src={wallpaper.url}
                alt={wallpaper.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-104 transition-all ease-in-out duration-300"
              />

              {/* Wallpaper information */}

              <div className="absolute bottom-0 left-0 w-full h-fit flex gap-4 justify-between items-end px-2 py-2">
                <div className="h-full w-fit min-w-0 p-2 sm:p-3 ring-1 ring-white/20 bg-neutral-950/10 backdrop-blur-lg group-hover:ring-white/50 transition-all ease-in-out duration-300 rounded-2xl flex flex-col gap-1">
                  <p className="font-semibold text-sm font-stretch-normal md:font-stretch-expanded tracking-normal md:tracking-wider truncate">
                    {prettyName(wallpaper.name)}
                  </p>

                  <p className="text-xs flex items-center gap-1">
                    <Image size={16} />

                    {wallpaper.name.split(".").pop().toUpperCase()}

                    <Dot size={12} stroke="white" />

                    {formatBytes(wallpaper.size)}
                  </p>
                </div>

                {/* Expand button */}

                <button
                  type="button"
                  className="size-11 sm:size-12 rounded-2xl bg-neutral-950/10 backdrop-blur-lg group-hover:ring-white/50 ring-1 ring-white/20 transition-all ease-in-out duration-300 shrink-0 flex justify-center items-center cursor-pointer group/expand hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 focus:ring-white/50 focus:outline-none"
                  onClick={(event) => {
                    event.stopPropagation();
                    setSelected(wallpaper);
                  }}
                  aria-label={`Expand ${wallpaper.name}`}
                >
                  <Expand
                    size={20}
                    className="group-hover/expand:scale-108 transition-all duration-300 ease-in-out"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ==========================================
          WALLPAPER PREVIEW MODAL
      ========================================== */}

      {selected && (
        <div
          className="fixed inset-0 z-50 flex justify-center items-center p-3 sm:p-5 bg-neutral-950/30 backdrop-blur-xs"
          role="presentation"
        >
          {/* Backdrop */}

          <button
            type="button"
            className="absolute inset-0 cursor-default focus:outline-white/50 transition-all duration-300 ease-in-out focus:outline-1"
            onClick={() => {
              if (!applying) {
                setSelected(null);
              }
            }}
            aria-label="Close wallpaper preview"
          />

          {/* Modal */}

          <div
            role="dialog"
            aria-modal="true"
            aria-label="Wallpaper preview"
            className="relative flex flex-col w-full max-w-[1100px] max-h-[700px] h-full min-h-0 rounded-3xl ring-1 ring-white/20 overflow-hidden group hover:ring-white/50 transition-all duration-300 ease-in-out"
          >
            {/* Wallpaper */}

            <img
              src={selected.url}
              alt={selected.name}
              className="flex-1 min-h-0 w-full object-cover"
            />

            {/* Information panel */}

            <div className="sm:absolute sm:bottom-4 sm:left-4 sm:right-4 flex flex-col md:flex-row justify-between gap-4 h-fit md:min-h-24 backdrop-blur-lg bg-neutral-950/10 sm:rounded-2xl p-3 md:p-4 ring-1 ring-white/20 group-hover:ring-white/50 transition-all duration-300 ease-in-out">
              <div className="flex flex-col gap-2 min-w-0">
                <p className="text-xs sm:text-sm text-white/80 tracking-widest">
                  Wallpaper Preview
                </p>

                <div className="flex flex-col gap-0.5 min-w-0">
                  <p className="text-sm sm:text-lg md:text-xl font-semibold tracking-wider truncate">
                    {prettyName(selected.name)}
                  </p>

                  <div className="flex flex-col text-xs sm:text-sm tracking-wide text-white/90">
                    <div className="flex flex-wrap gap-1 items-center">
                      <Image size={16} />

                      <p className="break-all">{selected.name}</p>

                      <Dot size={12} />

                      <p>{formatBytes(selected.size)}</p>
                    </div>

                    <p className="mt-1 text-white/60">
                      {selected.category || "Uncategorized"}
                    </p>

                    <p className="text-white/60">
                      {formatDate(selected.modifiedAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Apply button */}

              <button
                type="button"
                disabled={applying}
                className="font-normal tracking-wider text-sm bg-neutral-950/10 backdrop-blur-lg cursor-pointer rounded-full p-2 sm:p-3 ring-1 ring-white/20 hover:ring-white/50 hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 transition-all duration-300 ease-in-out text-white h-fit w-full md:w-fit shrink-0 flex gap-2 justify-center items-center focus:ring-white/50 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed selected-wallpaper"
                onClick={async () => {
                  const success = await applyWallpaper(selected);

                  if (success) {
                    setSelected(null);
                  }
                }}
              >
                <Monitor size={20} />

                {applying ? "Applying..." : "Set As Wallpaper"}
              </button>
            </div>

            {/* Close button */}

            <button
              type="button"
              disabled={applying}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 rounded-full ring-1 ring-white/20 hover:ring-white/40 size-7 md:size-8 cursor-pointer bg-neutral-950/30 backdrop-blur-lg transition-all duration-300 ease-in-out flex justify-center items-center group/x hover:shadow-md md:hover:shadow-lg hover:shadow-white/50 focus:ring-white/50 focus:outline-none disabled:opacity-50"
              onClick={() => setSelected(null)}
              aria-label="Close preview"
            >
              <X className="size-4 sm:size-5 group-hover/x:scale-110 transition-all duration-300 ease-in-out" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
