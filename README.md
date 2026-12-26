# setPaper 🖼️

A beautiful, lightweight desktop wallpaper manager for Linux, built with **Electron, React, and Vite**.

setPaper helps you browse, search, organize, and apply wallpapers from your local collection through a clean, modern interface. It supports category-based folders, real-time search, responsive layouts, and smooth wallpaper transitions.

---

## ✨ Features

- **Modern UI:** Clean interface with a glassmorphism-inspired design.
- **Local Wallpaper Library:** Automatically loads wallpapers from your local directory.
- **Category Folders:** Organize wallpapers into folders and browse them by category.
- **Real-time Search:** Quickly find wallpapers by name.
- **Responsive Design:** Adapts to different window sizes.
- **Wallpaper Preview:** Browse your collection through image cards.
- **One-click Wallpaper Change:** Apply wallpapers directly from the application.
- **Smooth Transitions:** Uses `awww` for animated wallpaper transitions.
- **Lightweight:** Built with Electron, React, and Vite.

---

## 📸 Screenshots

### Main Interface

![setPaper Main Interface](assets/setPaper-fullscreen.png)

### Wallpaper Search

Search your wallpaper collection instantly by name.

![Search Feature](assets/Search-feature.png)

### Responsive Design

![Responsive Design](assets/Responsive-design.png)

### Category-based Organization

Organize your wallpapers into folders. Each folder appears as a separate category inside setPaper.

![Category Folders](assets/image-and-category-folder.png)

### Wallpaper Changing

Apply your favorite wallpaper directly from the application.

![Wallpaper Change](assets/wallpaper-change.png)

---

## 🚀 Installation

### Prerequisites

Before installing setPaper, make sure you have:

- Linux operating system.
- Node.js and npm.
- Git.
- A Wayland compositor (Hyprland recommended).
- [awww](https://github.com/LGFae/awww) installed and configured.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/setPaper.git
```

### 2. Navigate to the project directory

```bash
cd setPaper
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm run dev
```

---

## 🖼️ How to Use

### 1. Add Your Wallpapers

Place your wallpaper images inside:

```bash
~/Pictures/wallpapers/
```

You can add images directly or organize them into category folders.

Example directory structure:

```text
Pictures/
└── wallpapers/
    ├── autumn-red-leaves.jpg
    ├── snow-mountains.jpg
    ├── colorful-sky.png
    │
    └── Anime/
        ├── naruto.jpg
        ├── batman.png
        └── anime-wallpaper.jpg
```

### 2. Browse Your Collection

Launch setPaper to automatically browse your local wallpaper collection.

### 3. Use Categories

Select a category to filter wallpapers belonging to that folder.

### 4. Search Wallpapers

Use the search bar to find wallpapers by their filenames.

### 5. Apply a Wallpaper

Select a wallpaper and use the wallpaper-changing functionality to apply it to your desktop.

---

## 🛠️ Built With

| Technology | Purpose                              |
| ---------- | ------------------------------------ |
| Electron   | Desktop application framework        |
| React      | User interface                       |
| Vite       | Development server and build tool    |
| JavaScript | Application logic                    |
| CSS        | Styling and responsive design        |
| awww       | Wallpaper management and transitions |

---

## 📁 Project Structure

```text
setPaper/
├── electron/
│   ├── main.js
│   └── preload.js
│
├── src/
│   ├── components/
│   │   └── CustomSelect.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── docs/
│   └── images/
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 📦 Building the Application

To create a production build:

```bash
npm run build
```

To package the Electron application:

```bash
npm run dist
```

The exact build commands depend on the scripts configured in `package.json`.

---

## 🐧 Platform Support

setPaper is currently designed for Linux desktop environments, particularly Wayland-based setups such as Hyprland.

Wallpaper changing depends on the `awww` wallpaper utility being installed and configured.

---

## 🔮 Future Improvements

- [ ] Wallpaper favorites and collections.
- [ ] More sorting and filtering options.
- [ ] Additional wallpaper metadata.
- [ ] Customizable transition effects.
- [ ] Improved wallpaper management.
- [ ] Additional desktop environment support.

---

## 📄 License

This project is open source. A license has not yet been specified.

---

**Made with ❤️ using Electron, React, and Vite.**
