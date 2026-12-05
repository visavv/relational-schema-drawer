# Relational Schema Drawer

A tool for learning relational database design. Type your tables as text or draw them on the board, and the app
turns them into a relation diagram, relational schemas and a foreign key table. Text and diagram stay in sync,
whichever one you edit.

![Relation diagram, relational schemas and foreign key table](docs/diagram.png)

The interface is in English.

## Download

Installers are on the [Releases page](../../releases/latest).

| System | File | Notes |
|---|---|---|
| Linux | `Relational-Schema-Drawer-<version>-linux-x86_64.AppImage` | Runs as is, see below |
| Linux (Debian/Ubuntu) | `Relational-Schema-Drawer-<version>-linux-amd64.deb` | Installs to the app menu |
| Windows | `...-win-x64-setup.exe` or `...-win-x64-portable.exe` | Unsigned |
| macOS | `...-mac-arm64.dmg` (Apple Silicon) or `...-mac-x64.dmg` (Intel) | Unsigned |

### Linux

**AppImage**

```bash
chmod +x Relational-Schema-Drawer-*.AppImage
./Relational-Schema-Drawer-*.AppImage
```

If the AppImage does not start:

- Ubuntu 22.04 and newer need the FUSE 2 library: `sudo apt install libfuse2t64` (22.04: `libfuse2`).
- Ubuntu 24.04 may block Electron's sandbox. Use the .deb package instead, or start it with
  `./Relational-Schema-Drawer-*.AppImage --no-sandbox`.

**.deb**

```bash
sudo apt install ./Relational-Schema-Drawer-*-linux-amd64.deb
```

The app then appears in your menu as Relational Schema Drawer.

### Windows

SmartScreen warns because the app is not signed: choose **More info → Run anyway**. The portable version runs
without installing.

### macOS

The app is not signed. The first time, right-click it and choose **Open**, or allow it under
System Settings → Privacy & Security.

## Features

- **Text ↔ diagram.** Type `Order (_OrderNo_, Date, *CustomerNo*)` and the table and its line appear. Edit a table
  on the board and the text updates.
- **Relational schemas and the foreign key table**, ready to copy as formatted text, plain text or a table.
- **Lines on either side.** A line attaches to the nearest sides of the tables; drag a new relationship from either
  edge of a table. A line can be selected and cut.
- **Concept diagrams** without keys: `Customer 1 -- 0..* Order : Places ->`.
- **Starting point and result side by side.** Mark an old table with `~`, or select tables, copy and paste: the
  originals fade out as disabled, so you can see where you started and where you ended up.
- **Free text** on the board for your own notes (`# note`).
- **Several boards**, each with its own text, layout and style.
- **Export** to PNG, SVG, Markdown and JSON, and JSON import.
- **Two styles** (orange and cyan / black and grey), light and dark mode, and a layout that works in a
  phone-sized window.
- **Concepts explained** in the app's help: primary key, foreign key, relational schema, foreign key table.

| Starting point and result | Editing a table |
|---|---|
| ![Faded starting-point table](docs/starting-point.png) | ![Edit table panel](docs/edit-table.png) |
| **Concept diagram** | **Dark mode** |
| ![Concept diagram](docs/concepts.png) | ![Dark mode](docs/diagram-dark.png) |

<img src="docs/phone.png" alt="Phone-sized window" width="260">

## Syntax

| Type | Meaning |
|---|---|
| `Table (_PrimaryKey_, Column, *ForeignKey*)` | a table; `_underlined_` is a primary key, `*italic*` a foreign key |
| `_*OrderNo*_` | both primary and foreign key |
| `*Code* -> Table` or `-> Table.Column` | sets the foreign key's target yourself |
| `*CustomerNo* [1..*:1]` | counts at the line ends: referencing : referenced |
| `Child 0..* -- 0..* Hobby : Has ->` | concept relationship without keys |
| `Department` | a name alone is a concept box |
| `~ Table (...)` | disabled: a faded starting point |
| `# text` | a note on the board |

## Controls

| Action | How |
|---|---|
| Move a table | drag its title |
| New relationship | drag from the handle on a table's edge to another table |
| Multi-select | Ctrl/Shift + click, or Ctrl/Shift + drag a box from an empty spot |
| Copy / paste / select all | Ctrl+C / Ctrl+V / Ctrl+A |
| Delete the selected table, line or text | Delete |
| Undo / redo | Ctrl+Z / Ctrl+Y or the arrows in the toolbar |
| Pan | drag an empty spot |
| Zoom | Ctrl + mouse wheel, pinch, or − / + in the toolbar |

## Your data

Everything stays on your computer: boards are saved in the app's local storage (localStorage). The app sends
nothing over the network. Back up important boards with **Export → Backup .json**.

## Build it yourself

You need Node.js 20 or newer.

```bash
npm install
npm start            # run in development mode
npm run smoke        # quick check: the page loads without errors
npm run dist:linux   # or dist:win / dist:mac -> dist/
```

The whole app is one file, `web/index.html`; you can also open it directly in a browser. `electron/main.js` is the
window around it. Screenshots: `npm run screenshots`; icon: `node scripts/make-icon.mjs` (uses Playwright's
Chromium; set `PW_CHROME=<path to chrome>` if needed).

New version: update `version` in `package.json` and `CHANGELOG.md`, then `git tag v1.x.y && git push --tags`.
GitHub Actions builds the packages for all three systems and creates the release.

## License

MIT, see [LICENSE](LICENSE). Fonts Oswald and Cabin: SIL Open Font License 1.1 (`web/fonts`).
