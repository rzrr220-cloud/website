# Interactive Campus Navigation System

This is a web-based Campus Navigation System built with HTML, CSS, and Vanilla JavaScript.

## 📂 Project Structure

- **`index.html`**: The main HTML file containing the map structure and UI elements.
- **`styles.css`**: The CSS file responsible for the visual design and layout.
- **`js/app.js`**: The core JavaScript file containing:
    - Building and Point data (`buildings`, `points`, `edges`).
    - Map rendering logic (Canvas API).
    - Pathfinding algorithm (Dijkstra).
    - Event handlers (Click, Pan, Zoom).

## 🚀 How to Run

1.  **Double-click** `index.html` to open it in your default web browser.
2.  **OR** run `run_app.bat` if available.
3.  **OR** use a local server like "Live Server" in VS Code for the best experience.

## 🛠️ How to Edit

To modify the map (add buildings, move points, change colors):

1.  Open the folder in a code editor (like VS Code).
2.  Open `js/app.js`.
3.  **To change buildings:** Locate the `buildings` array (at the top of the file). You can adjust `x`, `y`, `width`, `height`, and `color`.
4.  **To update the graph:** Locate the `points` and `edges` arrays.
    - `points`: Define navigable locations (Entrances, Intersections).
    - `edges`: Define the connections between points.

## ✨ Features

- **Interactive Map:** Zoom and Pan support.
- **Shortest Path:** Calculates the best route between two points.
- **Search:** Find buildings and facilities easily.
- **Responsive:** Works on desktop and mobile.

---
*Created by Antigravity Assistant*
