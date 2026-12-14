# Nama — Interactive quiz update

Extract into the existing repository root (the folder containing index.html and .git). Back up local edits before replacing files. This patch is based on the original core ZIP plus the branding/YouTube update. It includes only new or changed files; retain your existing css/style.css, js/main.js, js/data.js, logos and PDFs.

## New files
- quiz.html — quiz form, course selector, score and results table.
- css/quiz.css — question cards, selected/correct/incorrect states, responsive and dark mode styles.
- js/quiz-data.js — 18 original practice questions, keyed by web, ml, cloud; answer is a zero-based option index.
- js/quiz.js — dynamically creates questions, handles events, validates submission, grades answers and generates results.

## Changed files
- index.html, courses.html, workspace.html — Quizzes navigation; home shortcut; course-specific workspace quiz link.
- js/workspace.js — sets the quiz link to the selected course.

## Run
Open index.html using VS Code Live Server. Select Quizzes, or open the Practice quiz link from a course workspace (opens a new tab). Pick a course, answer all questions, submit, review feedback, and try again. Results reset when leaving/reloading or changing courses. No external dependencies.

## Verification
JavaScript syntax checks passed. Chromium inline-page tests passed for all three quiz banks, full and mixed scoring, incomplete submission, reset/retry, course switching, theme toggle, mobile overflow and workspace link/state. Direct local-server navigation was blocked by the testing environment, so verify navigation and external media in Live Server on your machine.
