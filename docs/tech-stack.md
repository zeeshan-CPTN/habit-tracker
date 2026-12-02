# Tech Stack & Decisions

This file records **what** we're using and **why**, so future-me (or anyone reading the repo) understands the choices.

## Requirements that shaped the stack
- Must run on **macOS and Windows** laptops
- I'm a **first-time app builder**, so the stack should be beginner-friendly with lots of tutorials
- Data should work **offline** and stay on the user's computer (for v1)

---

## Decision 1: Electron for the desktop app

**Chosen:** Electron
**Alternatives considered:**
- **Tauri:** much smaller app size, but requires learning Rust in addition to JavaScript. Harder for a beginner.
- **.NET MAUI / C#:** good on Windows, but weaker Mac support and a different language.
- **Swift (Mac only) / WinUI (Windows only):** would mean building the app twice.

**Why Electron:** everything is JavaScript, it builds for both platforms from one codebase, and well-known apps like VS Code, Slack, and Discord are built with it, so help is easy to find.

**Trade-off we accept:** Electron apps are fairly large (around 100 MB+) and use more memory. That's fine for a habit tracker.

## Decision 2: Plain JavaScript first, then React + Vite for the user interface

**Update (v0.1.0):** the first version uses plain HTML/CSS/JavaScript with Vite. The project template uses Vite 8, and React will be added once its Vite plugin is confirmed compatible and the React basics are learned.

**Why:** React is the most widely used UI library, so tutorials and answers are everywhere. Vite reloads the app instantly when code changes.

**Plan:** learn basic JavaScript first, then React basics, before building the UI.

## Decision 3: JavaScript first, TypeScript later

**Why:** one new thing at a time. TypeScript adds type checking that catches bugs, so we'll switch once the basics feel comfortable.

## Decision 4: A JSON file for saving data (v1)

**What:** the main process saves habits to `habits.json` in the app-data folder (`~/Library/Application Support/Habit Tracker/` on Mac, `%APPDATA%\Habit Tracker\` on Windows) using Node's built-in `fs`.

**Why:** no extra library, no database or server to set up. (electron-store was the original plan; plain `fs` does the same job with one less dependency.)

**Later option:** move to SQLite if history data gets large, or to Supabase/Firebase if accounts and cloud sync are added.

## Decision 5: Electron Forge for packaging

**Why:** it's the official Electron tool for creating installers (`.dmg` / `.zip` for Mac, `.exe` for Windows).

**Notes:**
- Mac builds need a Mac; Windows builds are easiest on Windows. GitHub Actions can build both automatically.
- Without paid code signing, users will see an "unidentified developer" (Mac) or SmartScreen (Windows) warning. That's okay for personal use and friends.

---

## Developer tools
- **VS Code:** code editor
- **Node.js (LTS):** runs Electron and the build tools
- **Git + GitHub:** version control and backup
- **GitHub Issues / Projects:** tracking tasks from the roadmap
