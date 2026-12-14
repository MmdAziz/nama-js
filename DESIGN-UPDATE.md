# Nama v0.6 — Final design polish

Apply this patch to the repository after v0.5 (floating timer, accounts and resource library). Back up your changes first. Extract the contents at repository root, not into a nested directory. Keep the original .git folder and existing assets, data and functional JavaScript files.

## Changes
- Redesigned homepage with CSS-only hero, real navigation shortcuts, course cards generated from js/data.js and dynamic resource counts.
- All ten HTML pages use a consistent navigation, active page highlight, favicon, footer and shared css/polish.css stylesheet.
- Improved layouts for course catalog, workspace, dashboard, quizzes, resource library, account pages and Pomodoro timer.
- Light/dark appearance, mobile layout, visible keyboard focus and reduced-motion support.
- New files: css/home.css, css/polish.css, js/home.js. All original feature scripts and learning data remain unchanged.

## Test
Use VS Code Live Server and the same HTTP address as before to preserve local browser data. Test navigation, dark mode, videos, PDFs, quiz results, timer persistence/audio and the account/library flows. The account system remains a passwordless local demonstration; it is not secure authentication. The existing timer has the same browser audio restrictions.

QA: all ten pages rendered at 1440px and 390px in both themes using Chromium with inline local assets and simulated browser storage. No horizontal page overflow or uncaught JS errors observed in these checks. Homepage data counts and catalog search/category filters were tested. Local HTTP navigation is blocked by the testing environment, so actual navigation, external media and persistence need a Live Server smoke test.
