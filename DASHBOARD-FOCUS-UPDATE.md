# Nama v0.4 — Dashboard and focus timer

Apply this patch over Nama v0.3 (interactive quizzes). Back up your own edits first. Extract into the repository root and replace matching files. Run index.html with Live Server (same origin/port each time).

## New pages
- `dashboard.html`, `css/dashboard.css`, `js/dashboard.js`: overall and per-course lesson completion, last visited lesson, quiz attempts/latest/best scores, mean of latest scores across attempted courses, completed focus sessions and minutes.
- `pomodoro.html`, `css/pomodoro.css`, `js/pomodoro.js`: 25/5/15-minute modes, start/pause/resume/reset, countdown, ticking toggle, completion alarm and session counters. Focus sessions count only upon completion. No background music, automatic cycling or task lists. Keep the timer tab open. Click Start to enable sound; browser policies and sleeping devices can affect audio and background timers.
- `assets/audio/tick.wav`, `assets/audio/alarm.wav`: original synthesized sound effects, no third-party audio.
- `js/storage.js`: browser storage helpers; progress, notes, last lesson, quiz statistics, theme and focus counts persist locally on the same origin. No authentication, server, database or synchronization across devices. The existing in-memory state from v0.3 is not migrated. If storage is blocked, cross-page persistence is unavailable.

Updated navigation on home, courses, workspace and quizzes. Workspace and quiz scripts now save progress; existing question bank, multimedia resources, logo files and viewer code are unchanged. The dashboard launches the timer in a new tab so it can run while studying.

## Testing
All JS files passed Node syntax checks. Chromium DOM tests with simulated shared storage passed for lesson/notes restoration, correct quiz grading, dashboard metrics, timer start/pause/resume/reset, all three modes, counting focus sessions but not breaks, audio playing/paused state, dark theme and dashboard mobile width. Timer completion was accelerated by setting the deadline. Direct HTTP navigation was blocked by the test environment, so verify real localStorage, audio audibility and actual page navigation via Live Server on your computer. YouTube/PDF playback was not retested; their existing code was preserved.

## Course concepts
HTML forms, audio, tables, semantic structure; CSS selectors, responsive layout, transitions; JavaScript variables, arrays, loops, functions, conditionals, arithmetic, DOM manipulation and event listeners. Small extensions: localStorage/JSON, Date.now, setInterval/clearInterval, media play/pause promises, CSS grid/flex for the dashboard.
