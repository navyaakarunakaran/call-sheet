# Call Sheet

A small call sheet tool for film shoots, made as a test task for Pauly Jr Pictures. It keeps a shoot day's scenes and cast calls in one clean, time-ordered sheet that anyone can open on their phone.

**Live link:** (add after deploying)

## Features
- Enter the shoot day: date, location and general call time
- Add scenes (number, description, time) and cast (name, character, call time)
- Call sheet view sorted by time, built for phone screens
- Print (editor is hidden in print view) and Share (native share sheet, or copy to clipboard)
- No sign-in; data is saved in the browser with localStorage

## Tech
Vanilla HTML, CSS and JavaScript (ES modules). No build step.

## Structure
- `index.html`: page structure
- `css/styles.css`: styles, including print rules
- `js/logic.js`: pure functions (sorting, date formatting, escaping)
- `js/app.js`: state, rendering and events

## Run locally
ES modules don't load from `file://`, so serve the folder:

    python -m http.server 8000

Then open http://localhost:8000
