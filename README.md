# Xdebug Helper for Chrome

[![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-brightgreen?logo=google-chrome)](https://developer.chrome.com/docs/extensions/)
[![Manifest Version](https://img.shields.io/badge/Manifest-v3-blue)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Version](https://img.shields.io/badge/version-1.6.1-orange)](./manifest.json)
[![License](https://img.shields.io/badge/license-MIT-lightgrey)](./License)

A lightweight and powerful Google Chrome extension that makes it effortless to toggle **Xdebug** debugging, profiling, and tracing sessions directly from your browser toolbar — no more manually editing cookies or URLs.

---

## Table of Contents

- [Xdebug Helper for Chrome](#xdebug-helper-for-chrome)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Features](#features)
  - [Screenshots](#screenshots)
  - [Requirements](#requirements)
  - [Installation](#installation)
    - [Install from Source (Developer Mode)](#install-from-source-developer-mode)
  - [Usage](#usage)
    - [Toolbar Icon States](#toolbar-icon-states)
    - [Popup Controls](#popup-controls)
    - [Keyboard Shortcuts](#keyboard-shortcuts)
  - [Configuration](#configuration)
    - [IDE Key](#ide-key)
    - [Trace Trigger Value](#trace-trigger-value)
    - [Profile Trigger Value](#profile-trigger-value)
  - [How It Works](#how-it-works)
  - [Supported IDEs](#supported-ides)
  - [Project Structure](#project-structure)
  - [Development](#development)
    - [Prerequisites](#prerequisites)
    - [Loading for Development](#loading-for-development)
    - [Key APIs Used](#key-apis-used)
  - [Contributing](#contributing)
  - [Credits](#credits)
  - [License](#license)

---

## Overview

**Xdebug Helper** simplifies the PHP debugging workflow by managing the Xdebug session cookies (`XDEBUG_SESSION`, `XDEBUG_PROFILE`, `XDEBUG_TRACE`) automatically. With a single click, you can switch between debugging, profiling, and tracing modes — or disable them entirely — without touching the browser's developer tools or manually editing cookies.

This extension targets PHP developers who use Xdebug for day-to-day debugging in IDEs such as PhpStorm, Eclipse, NetBeans, or any other IDE that supports Xdebug remote debugging.

---

## Features

- **One-click toggle** between Debug, Profile, Trace, and Disabled modes
- **Visual toolbar icon** that updates instantly to reflect the current Xdebug state
- **Keyboard shortcuts** for rapid workflow — open popup or toggle debug mode without touching the mouse
- **Configurable IDE key** — supports Eclipse, NetBeans, MacGDBp, PhpStorm, or any custom key
- **Custom trace and profile trigger values** for advanced Xdebug configurations
- **Per-tab state detection** — the icon reflects the Xdebug state of the currently active tab
- **Chrome Manifest V3** — built on the latest, most secure extension platform
- **Minimal permissions** — only requests `tabs`, `storage`, and `host_permissions` for HTTP/HTTPS pages

---

## Screenshots

> The extension toolbar icon changes color and icon depending on the active mode:

| State | Icon | Description |
|-------|------|-------------|
| Disabled | 🐛 *(gray)* | Xdebug is off — no cookies set |
| Debug | 🐛 *(green)* | `XDEBUG_SESSION` cookie is active |
| Profile | ⏰ *(blue)* | `XDEBUG_PROFILE` cookie is active |
| Trace | 🔍 *(deep purple)* | `XDEBUG_TRACE` cookie is active |

---

## Requirements

- **Google Chrome** version 88 or higher (Manifest V3 support)
- **Xdebug** installed and configured on your PHP server/environment
- A PHP-aware IDE (PhpStorm, Eclipse PDT, NetBeans, VSCode with PHP Debug, etc.)

---

## Installation

### Install from Source (Developer Mode)

1. **Clone the repository:**

   ```bash
   git clone https://github.com/YOUR_USERNAME/xdebug-helper.git
   cd xdebug-helper
   ```

2. **Open Chrome Extensions page:**

   Navigate to `chrome://extensions/` in your browser.

3. **Enable Developer Mode:**

   Toggle the **Developer mode** switch in the top-right corner.

4. **Load the unpacked extension:**

   Click **"Load unpacked"** and select the cloned project folder.

5. **Verify installation:**

   The Xdebug helper icon will appear in your browser toolbar. Pin it for quick access.

---

## Usage

### Toolbar Icon States

The extension icon in the toolbar visually indicates the current Xdebug state for the active tab:

- **Gray bug** — All Xdebug sessions are disabled
- **Green bug** — Debug mode is active (`XDEBUG_SESSION` cookie set)
- **Blue clock** — Profile mode is active (`XDEBUG_PROFILE` cookie set)
- **Purple magnifier** — Trace mode is active (`XDEBUG_TRACE` cookie set)

### Popup Controls

Click the toolbar icon to open the popup and select a mode:

| Button | Action |
|--------|--------|
| **Debug** | Sets the `XDEBUG_SESSION` cookie with your configured IDE key |
| **Profile** | Sets the `XDEBUG_PROFILE` cookie with the configured profile trigger |
| **Trace** | Sets the `XDEBUG_TRACE` cookie with the configured trace trigger |
| **Disable** | Clears all Xdebug cookies |

### Keyboard Shortcuts

| Shortcut | Platform | Action |
|----------|----------|--------|
| `Ctrl + Shift + X` | Windows / Linux | Open the extension popup |
| `Cmd + Shift + X` | macOS | Open the extension popup |
| `Alt + Shift + X` | All platforms | Toggle between debug states |

> **Tip:** You can customize these shortcuts at `chrome://extensions/shortcuts`.

---

## Configuration

Open the extension options page by right-clicking the toolbar icon and selecting **"Options"**, or by visiting `chrome://extensions/` → Details → Extension options.

### IDE Key

The IDE key identifies your IDE to Xdebug's remote debugger. Select a preset or enter a custom value:

| IDE | Key |
|-----|-----|
| Eclipse | `XDEBUG_ECLIPSE` *(default)* |
| NetBeans | `netbeans-xdebug` |
| MacGDBp | `macgdbp` |
| PhpStorm | `PHPSTORM` |
| Custom | Any value you define |

This key is used as the value of the `XDEBUG_SESSION` cookie.

### Trace Trigger Value

If your Xdebug configuration uses a specific `xdebug.trace_trigger_value`, enter it here. Leave blank to use the IDE key as the trigger value.

### Profile Trigger Value

If your Xdebug configuration uses a specific `xdebug.profile_trigger_value`, enter it here. Leave blank to use the IDE key as the trigger value.

> All settings are stored via `chrome.storage.local` and persist across browser sessions.

---

## How It Works

The extension uses **cookies** to communicate the Xdebug mode to your PHP server:

1. When you select **Debug**, the extension sets a `XDEBUG_SESSION` cookie on the current domain with your configured IDE key as the value.
2. When PHP handles the request, Xdebug detects this cookie and initiates a remote debugging session back to your IDE.
3. Similarly, `XDEBUG_PROFILE` triggers a profiling run and `XDEBUG_TRACE` triggers a function trace.
4. Selecting **Disable** deletes all three cookies, stopping any active Xdebug session.

The **content script** (`content.js`) runs in the context of every web page to read and write these cookies. The **background service worker** (`background.js`) listens for tab updates and updates the toolbar icon to reflect the current state.

---

## Supported IDEs

Any IDE or editor with an Xdebug-compatible remote debugging client will work. Notable examples:

- [JetBrains PhpStorm](https://www.jetbrains.com/phpstorm/)
- [Eclipse PDT](https://projects.eclipse.org/projects/tools.pdt)
- [NetBeans](https://netbeans.apache.org/)
- [MacGDBp](https://www.bluestatic.org/software/macgdbp/)
- [VS Code](https://code.visualstudio.com/) with [PHP Debug](https://marketplace.visualstudio.com/items?itemName=xdebug.php-debug) extension (use a custom IDE key)

---

## Project Structure

```
xdebug-helper/
├── images/                  # Extension icons and toolbar images
│   ├── bug.png              # Active/debug icon
│   ├── bug-gray.png         # Default/disabled icon
│   ├── clock.png            # Profile mode icon
│   ├── script.png           # Trace mode icon
│   └── icon--*.png          # Extension store icons (16, 48, 128, 256, 512)
├── background.js            # Service worker: tab monitoring, icon updates, keyboard shortcuts
├── content.js               # Content script: cookie read/write per tab
├── popup.html               # Toolbar popup UI
├── popup.js                 # Popup interaction logic
├── popup.css                # Popup styles
├── options.html             # Extension options page
├── options.js               # Options page logic (save/restore settings)
├── options.css              # Options page styles
├── jquery.js                # jQuery (bundled)
├── keymaster.js             # Keyboard shortcut library (bundled)
├── manifest.json            # Chrome Extension manifest (v3)
└── License                  # MIT License
```

---

## Development

### Prerequisites

- Google Chrome 88+
- A text editor or IDE of your choice
- Basic knowledge of Chrome Extension APIs

### Loading for Development

1. Make your code changes.
2. Go to `chrome://extensions/`.
3. Click the **refresh icon** on the Xdebug Helper card to reload the extension.
4. Test your changes in the browser.

### Key APIs Used

- [`chrome.tabs`](https://developer.chrome.com/docs/extensions/reference/tabs/) — Query active tabs and listen for updates
- [`chrome.storage.local`](https://developer.chrome.com/docs/extensions/reference/storage/) — Persist user settings
- [`chrome.runtime.sendMessage`](https://developer.chrome.com/docs/extensions/reference/runtime/) — Communication between popup, background, and content scripts
- [`chrome.commands`](https://developer.chrome.com/docs/extensions/reference/commands/) — Keyboard shortcut handling

---

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and test them thoroughly
4. Commit with a descriptive message: `git commit -m "feat: add support for X"`
5. Push to your fork: `git push origin feature/your-feature-name`
6. Open a Pull Request describing your changes

Please follow consistent code style and ensure the extension works correctly in Chrome before submitting.

---

## Credits

Originally developed by **Mathijs Kadijk**.

---

## License

This project is licensed under the **MIT License**. See the [License](./License) file for details.
