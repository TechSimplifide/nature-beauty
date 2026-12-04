# NATURE — Week 5 Technical Report
## Developing a Single Page Application (SPA) Simulation

**Project:** NATURE — Explore The Wild  
**Technology:** HTML5, CSS3, Vanilla JavaScript (ES modules), History API, Node.js built-in test runner  
**Purpose:** Demonstrate client-side navigation and dynamic view rendering without reloading the main HTML document.

## 1. Project plan

The existing NATURE website was originally a static single-page site with anchor links. For this task, it was reorganized into a small client-side routed application while retaining its nature-focused identity and local image assets.

The plan was to:
1. Keep one persistent HTML document as the application shell.
2. Add a navigation menu whose links map to application routes.
3. Render each route into one main content container using JavaScript.
4. Use the History API to update the address bar without a full document navigation.
5. Listen for browser Back and Forward events and render the matching view.
6. Provide a Not Found view, responsive styling, accessible menu state and form validation.
7. Test route normalization and route selection with repeatable automated tests.

## 2. Project structure

```text
NATURE_SPA_Week5/
├── Assets/
│   ├── heroImage.jpg
│   ├── logo.png
│   └── images/
├── src/
│   ├── app.js
│   └── spa.css
├── tests/
│   └── router.test.js
├── index.html
├── package.json
├── README.md
└── TECHNICAL_REPORT.md
```

## 3. Application architecture

`src/router.js` contains the pure path-normalization and route-resolution functions so they can be tested independently. `index.html` contains the shared header, navigation, `<main id="app">` render target and footer. The browser loads this document once. The JavaScript module replaces only the contents of the main container when the route changes.

The application supports these paths:

| URL path | View |
|---|---|
| `/` | Home |
| `/gallery` | Gallery |
| `/about` | About |
| `/contact` | Contact |
| Any other path | Not Found |

The view functions (`homeView`, `galleryView`, `aboutView`, and `contactView`) return the HTML for their respective page content. The `views` object maps route names to those functions. `renderRoute()` resolves the current path, calls the matching view function and updates the active navigation link.

## 4. Client-side routing and History API

The function `normalizePath(pathname)` removes trailing slashes and treats an empty path as `/`. `resolveRoute(pathname)` maps the normalized path to a route name. Unknown paths return `not-found`.

Navigation links use the `data-link` attribute. A document-level click handler checks that the user clicked an eligible same-origin link. It prevents the browser's normal navigation and calls `navigate()` instead. The navigation function uses `history.pushState({}, "", destination.pathname)` to update the URL, renders the new view, moves focus to the main container and scrolls to the top.

The application listens for the `popstate` event. When the browser Back or Forward button changes the active history entry, `renderRoute(window.location.pathname)` displays the corresponding view. The `replaceState()` method is used to normalize a URL with a trailing slash without adding an extra history entry.

## 5. Dynamic content and user interface

The main container is the only region replaced during route navigation. The shared header and footer remain in place. The gallery is generated from a JavaScript array of image labels and local image paths. This avoids repeating the same card markup manually.

The stylesheet provides a consistent colour palette, responsive layouts, hover feedback and a short view-entry animation. A `prefers-reduced-motion` media query reduces animation for users who request reduced motion. The mobile menu uses `aria-expanded` and an accessible button label to communicate its state.

The contact form uses native required-field and email validation. On valid submission, it displays an on-page confirmation explaining that this is a frontend demo. No message is transmitted to a server.

## 6. Error handling and limitations

- Unknown paths display a dedicated 404-style view rather than leaving an empty content area.
- External links and modified clicks (Ctrl/Cmd/Shift/Alt) are not intercepted by the SPA navigation handler.
- The contact form does not have a backend endpoint and therefore does not send or save data.
- A static host must be configured to rewrite unknown application paths to `index.html` for direct refreshes of `/gallery`, `/about` or `/contact`. Without this hosting fallback, the server may return its own 404 before the JavaScript application starts.
- The application uses local assets included in the ZIP. Google Fonts require an internet connection; system fallback fonts remain available.

## 7. Testing and evidence

The repository includes `tests/router.test.js`, which imports the pure routing helpers from `src/router.js` and uses Node.js's built-in `node:test` and `assert` modules. The automated test command was executed in the project environment (Node.js v22.16.0) and returned exit code 0: **4 tests passed, 0 failed**. It checks:
1. The root path resolves to Home.
2. All four supported paths resolve to the correct view.
3. Trailing slashes are normalized.
4. Unknown paths resolve to Not Found.

The start script runs `serve` in single-page mode (`serve -s .`) so unknown paths are served through the application shell during local testing. Run the automated checks with:

```bash
npm test
```

### Manual browser test checklist

The following checks should be performed in a browser after starting the local server with `npm start`. Record the actual outcome and capture screenshots before submitting:

| Test | Procedure | Expected result |
|---|---|---|
| Navigation | Click Home, Gallery, About and Contact | Content changes and URL updates; no full-page navigation |
| Back | Navigate Home → Gallery → About, then click Back | Gallery view returns |
| Forward | Click Forward after Back | About view returns |
| Invalid route | Open `/this-route-does-not-exist` through the app server | Not Found view is displayed |
| Mobile menu | Use a narrow viewport and toggle menu | Menu opens/closes and `aria-expanded` changes |
| Contact validation | Submit empty form, then valid details | Required-field validation appears; valid form displays demo confirmation |
| Responsive layout | Inspect narrow and wide viewport sizes | Navigation and content adapt to screen width |

**Evidence note:** Automated routing tests can be run with `npm test`. The manual browser checks above are a test plan, not claimed results. Add dated screenshots and mark each test Pass/Fail only after performing it in your browser. Do not submit unverified manual results as completed tests.

## 8. Challenges and solutions

**Challenge — converting anchor-based sections into separate views:** The original site used in-page anchors. These were replaced with explicit application paths and view-rendering functions so each navigation item represents a distinct route.

**Challenge — keeping the URL and visible content synchronized:** The History API changes the address bar but does not render content automatically. The app therefore calls `renderRoute()` after `pushState()` and listens to `popstate` for browser Back/Forward navigation.

**Challenge — handling invalid paths:** A fallback view is rendered for paths that do not match the supported route map.

**Challenge — maintaining a consistent experience on mobile:** The navigation collapses into a toggleable menu, while the CSS grid and split layouts adapt at smaller viewport widths.

## 9. Conclusion

The revised NATURE project demonstrates the core SPA workflow using a single HTML shell, JavaScript-driven route rendering, History API navigation, browser history event handling, responsive CSS and a fallback route. The included automated tests provide repeatable checks for the route resolver. Browser-level manual checks and screenshots should be completed locally and added as submission evidence.
