# Flat Plan Studio — 25_HOUSE

An interactive architectural floor plan editor and schema for **Flat 302 (Maruti Mansion, Baner, Pune)**. Easily add, remove, edit, and link rooms, doors, windows, and dimensions.

---

## 🚀 Quick Start

### Option 1: Live Interactive Server (Recommended with Auto-Sync)
Run the lightweight built-in Python server (zero external dependencies):
```bash
cd LEARNING/25_HOUSE
python server.py
```
Open **[http://localhost:8765/index.html](http://localhost:8765/index.html)** in your browser.
> **Auto-Sync Benefit:** Clicking **"Save to Files"** updates [house_map.md](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/house_map.md) and [flat302_editable_layout.svg](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/flat302_editable_layout.svg) directly on your disk!

### Option 2: Standalone Browser Mode
Double-click [index.html](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/index.html) to open directly in Google Chrome, Microsoft Edge, or Firefox. It runs 100% locally with no web server required.

---

## 🛠️ Key Capabilities & Editing Features

| Feature | How It Works |
| :--- | :--- |
| **Add Rooms** | Click any preset room in the left sidebar (*Master Bed, Bedroom 2, Living/Dining, Kitchen, Toilets, Balconies, Utility, Store*) or click **+ Add Room** in the inspector. |
| **Move & Snap Rooms** | Drag any room directly on the canvas. Snaps automatically to the 10px architectural grid (toggleable). |
| **Resize Rooms** | Select a room to reveal 8 boundary handles (*NW, N, NE, E, SE, S, SW, W*). Drag any handle to resize. |
| **Linked Doors** | Select a room, click **Add Door** (Single Swing, Sliding Glass, or Opening Arch). Doors automatically attach to the wall (*Top, Bottom, Left, Right*) with swing direction arcs. Drag doors along the wall or use the offset slider. |
| **Linked Windows** | Add standard, sliding, or ventilator windows attached directly to room walls. Windows automatically follow the room when moved. |
| **Live Inspector** | Edit room name, real-world dimensions in meters, carpet area calculation ($m^2$ and $sq.ft$), zone colors, wall attachments, and door swing orientations. |
| **Delete & Duplicate** | Press <kbd>Delete</kbd> / <kbd>Backspace</kbd> or click **Delete** in the inspector. Duplicate rooms with one click. |
| **Undo / Redo** | Full history stack with <kbd>Ctrl+Z</kbd> (Undo) and <kbd>Ctrl+Y</kbd> (Redo). |
| **View Modes** | Switch between **Color Zones** and high-contrast **Architectural Blueprint** mode. |
| **Export & Sync** | Export clean standalone SVG vector plans, copy JSON to clipboard, download updated [house_map.md](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/house_map.md), or save directly. |

---

## 📁 File Structure

- [index.html](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/index.html) — Modern, responsive Floor Plan Studio web application.
- [style.css](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/style.css) — Custom architectural CSS styling, dark/blueprint themes, and smooth micro-animations.
- [app.js](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/app.js) — Interactive floor planner engine with linked walls, doors, windows, geometry math, and history management.
- [house_map.md](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/house_map.md) — Clean JSON format storing rooms, doors, windows, and project metadata.
- [flat302_editable_layout.svg](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/flat302_editable_layout.svg) — Vector schematic floor plan matching the updated data.
- [server.py](file:///c:/Users/Dell/Documents/Jayesh/learning/LEARNING/25_HOUSE/server.py) — Python HTTP and live file synchronization server.
