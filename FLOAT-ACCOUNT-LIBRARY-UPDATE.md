# Nama v0.5 — Floating focus timer, local profiles and resource library

## Install
Extract the update into the existing nama-js repository after the dashboard/Pomodoro v0.4 update. Replace the matching files, preserving .git, README and existing assets. Back up independent changes first. Run index.html using VS Code Live Server, with the same hostname and port each time (storage is origin-specific).

## Focus timer
Start a session at pomodoro.html. Navigate to another Nama page: the floating timer reappears with the remaining time calculated from the saved absolute deadline. Drag its teal heading with mouse/touch, or focus the heading and use arrow keys. Hide details to reduce its size; pause/resume/reset remain available. The full timer and widget use the same state. Completed focus sessions count; breaks and resets do not. Keep a Nama page open. Browser policies may require clicking Enable sound after navigating; there may be a brief gap in ticking during normal page loads. If the browser is closed, no alarm can play, but elapsed time is reconciled on return. This is an in-site widget, not an operating-system overlay.

## Demo accounts
Use register.html to create a display name and example email, login.html to select that registered profile, account.html to edit the display name or sign out. No passwords or real authentication. Existing learning data remains browser-wide, not private or separate by profile. Do not use this demo to store sensitive information.

## Library
library.html builds the catalog from js/data.js. Search, filter by course or resource type, preview PDF/YouTube resources, open them separately and bookmark them. Bookmarks are stored locally. The original six sample PDFs and six YouTube references are reused. Add more authorized resources by extending the course data. YouTube requires an HTTP/HTTPS origin and embedding permission.

## Code map
- js/pomodoro.js: shared deadline, render, controls, pointer/keyboard drag, completion and audio events.
- css/style.css: fixed position, z-index, floating panel and shared nav styles.
- pomodoro.html: full timer UI.
- login.html, register.html, account.html, css/account.css, js/account.js: local profile flows and validation.
- js/main.js: theme and account navigation/greeting.
- library.html, css/library.css, js/library.js: resource generation, search/filter, previews, bookmarks.
- dashboard.html: personalized greeting and same-tab focus link.

## Testing
Node syntax checks and Chromium DOM interaction tests passed with simulated browser storage and accelerated deadlines. HTTP navigation was blocked in the test environment; actual relative redirects, YouTube/PDF rendering, real browser storage and audible ticking/alarm must be checked on Live Server. Test moving between pages while the clock runs, pause/resume, completing a session, profile registration/edit/sign-out/sign-in, and library filtering/bookmarking.
