# Habit Tracker

A simple desktop app for building and tracking daily habits, for **macOS** and **Windows**.

> 🚧 **Status:** v0.1.0. You can add habits, tick them off, see streaks and the last 7 days, and your data is saved. See the [Roadmap](docs/roadmap.md).

---

## ✨ Planned features

- Add, edit, and delete habits
- Check off habits for today
- Streaks (how many days in a row)
- Calendar / history view
- Daily reminder notifications
- Data saved locally on your computer (no account needed)

## 🛠 Tech stack

| Part | Tool | Why |
|---|---|---|
| Desktop shell | [Electron](https://www.electronjs.org/) | One JavaScript codebase builds for both Mac and Windows |
| User interface | Plain HTML/CSS/JavaScript + [Vite](https://vitejs.dev/) (React planned) | Simple to learn first, with fast reloads while developing |
| Language | JavaScript (TypeScript later) | Beginner-friendly, with a huge amount of help online |
| Local storage | A JSON file (Node.js `fs`) | Saves data as a simple file on the user's computer, with no extra libraries |
| Notifications | Electron `Notification` API | Built in, no extra setup |
| Packaging | [Electron Forge](https://www.electronforge.io/) | Turns the app into a `.dmg` (Mac) and `.exe` installer (Windows) |

More detail and the reasoning behind each choice: [docs/tech-stack.md](docs/tech-stack.md)

## 🚀 Getting started (for developers)

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS version)
- [Git](https://git-scm.com/)
- A code editor, e.g. [VS Code](https://code.visualstudio.com/)

### Run the app locally
```bash
git clone https://github.com/zeeshan-CPTN/habit-tracker.git
cd habit-tracker
npm install
npm start
```

### Build an installer
```bash
npm run make
```
The installer appears in the `out/` folder. Note: build the Mac version on a Mac and the Windows version on Windows (or use GitHub Actions to do both automatically, as planned for Phase 6).

## 📁 Project structure

```
habit-tracker/
├── src/
│   ├── main.js      # Electron "main process": the window and saving data
│   ├── preload.js   # Safe bridge between main and the UI
│   ├── renderer.js  # The UI logic (what the user sees and clicks)
│   └── index.css    # Styles
├── index.html       # The page layout
├── docs/            # Project documentation
├── forge.config.mjs # Electron Forge (build/packaging) settings
├── README.md
└── package.json
```

## 📚 Documentation

- [Tech stack & decisions](docs/tech-stack.md)
- [Roadmap](docs/roadmap.md)
- [Changelog](CHANGELOG.md)

## 📄 License

Not chosen yet. (MIT is a common pick for personal projects.)
