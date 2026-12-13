# Nama JS — Core implementation

Extract this archive into your existing `nama-js` repository, preserving its `.git`, README and LICENSE. Back up any existing nonempty files before replacing them.

Serve the root using a local web server (e.g. VS Code Live Server), then open `index.html`. Serving over HTTP is recommended for YouTube embeds. No runtime library or build tools are required.

## Implemented
- Basic home/navigation, course catalog with live search and category selection.
- Learning workspace with YouTube iframe, native embedded PDFs and fallback links.
- Dynamic lesson list, previous/next navigation, completion progress, per-lesson notes, character count, theme toggle.
- Six sample lessons across three subjects; PDF notes are original demo content, not official course slides or video transcripts.

## Limits
- Internet and permission from video owners are needed for YouTube playback; a Watch on YouTube link is provided. Embedded video playback has not been verified end-to-end here.
- Notes, completion and theme are in memory only. Reloading or leaving the page resets them. Login, registration, dashboard and quizzes are not part of this core package.
- A few small browser/HTML features supplement the course: URL fragments, the hidden property, and keyboard modifier checks. CSS media queries improve small-screen layout. No libraries.

## Edit course resources
All course content is in `js/data.js`. Add permitted PDFs to `assets/pdfs`, and set the lesson's `pdf` and `videoId`. Video owners retain rights to their videos. Do not upload private university content or copyrighted textbooks without permission.

## Sample video sources
- freeCodeCamp.org: https://www.youtube.com/watch?v=a_iQb1lnAEQ and https://www.youtube.com/watch?v=PkZNo7MFNFg
- Traversy Media: https://www.youtube.com/watch?v=0ik6X4DJKCc and https://www.youtube.com/watch?v=wK2cBMcDTss
- StatQuest: https://www.youtube.com/watch?v=Gv9_4yMHFhI
- Amazon Web Services: https://www.youtube.com/watch?v=mxT233EdY5c

## Planned module ownership
Aziz: workspace and shared data/CSS/JS integration. Member 2: home. Member 3: auth. Member 4: catalog/dashboard. Member 5: quiz. This is a shared starter; subsequent commits should accurately reflect each person's real work.
