# NATURE — Week 5 SPA Simulation

A client-side Single Page Application built with HTML, CSS and vanilla JavaScript. It keeps one HTML document loaded and renders Home, Gallery, About, Contact and Not Found views dynamically.

## Run locally
1. Install Node.js (18 or newer).
2. Run `npm install`.
3. Run `npm start` and open the local URL printed by the server.
   - A local static server is required because the application uses JavaScript ES modules and browser history routing.
4. Run the automated routing tests with `npm test`.

## Routes
- `/` — Home
- `/gallery` — Gallery
- `/about` — About
- `/contact` — Contact
- Any other path — Not Found view

## Main files
- `index.html` — persistent application shell and navigation.
- `src/app.js` — History API navigation, view rendering, menu state and contact form validation.\n- `src/router.js` — path normalization and route matching.
- `src/spa.css` — responsive styles, transitions and reduced-motion support.
- `tests/router.test.js` — Node.js tests for route normalization and route selection.
- `TECHNICAL_REPORT.md` — implementation plan, architecture, challenges and test evidence.

## Notes
This is a frontend demonstration. The contact form validates input locally and displays a message; it does not send or store messages. Direct deep-link refreshes depend on the static host being configured to serve `index.html` as a fallback for unknown paths.
