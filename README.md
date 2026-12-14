# Call Sheet

A small call sheet tool for film shoots, made as a test task for Pauly Jr Pictures. It keeps a shoot day's scenes and cast calls in one clean, time-ordered sheet that anyone can open on their phone.

**Live link:** https://navyaakarunakaran.github.io/call-sheet/

## Features
- Enter the shoot day: date, location and general call time
- Add scenes (number, description, time) and cast (name, character, call time)
- Edit (✎) or delete (✕) any scene or cast entry
- Call sheet view merges scenes and cast calls into one list, sorted by time, built for phone screens
- Print (editor is hidden in print view) and Share (native share sheet, or copy to clipboard)
- No sign-in; data is saved in the browser with localStorage

## Tech
Vanilla HTML, CSS and JavaScript (ES modules). No build step. Hosted on GitHub Pages.

## Structure
- `index.html`: page structure
- `css/styles.css`: styles, including print rules
- `js/logic.js`: pure functions (sorting, date formatting, escaping, share text)
- `js/app.js`: state, rendering and events

## Run locally
ES modules don't load from `file://`, so serve the folder:

    python -m http.server 8000

Then open http://localhost:8000

## Notes
- Data is stored in the browser's localStorage, so it stays on the device that entered it.
- Sample data in my screenshots is fictional.

## What's next
- Multiple shoot days with a day picker
- Unit tests for the functions in `logic.js`
- Paste a plain-text scene list and fill the sheet automatically
- Shareable link so the sheet opens with the same data on another phone

## AI use
I used Claude (claude.ai) for some code snippets and troubleshooting. I reviewed, applied and tested each change myself on the live site.
