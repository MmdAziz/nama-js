// Shared clock on every page. The saved deadline survives normal navigation.
var modes = [25, 5, 15];
var modeNames = ["FOCUS SESSION", "SHORT BREAK", "LONG BREAK"];
var modeButtons = ["focusMode", "shortMode", "longMode"];
var clock, tickAudio, alarmAudio, floating, pageTitle, audible = false;
function initialClock(mode) {
    return {mode: mode, remaining: modes[mode] * 60, deadline: 0, running: false, finished: false, id: "", shown: false};
}
function getClock() { return readStudy("timer", initialClock(0)); }
function saveClock() { writeStudy("timer", clock); }
function secondsLeft() { return clock.running ? Math.max(0, Math.ceil((clock.deadline - Date.now()) / 1000)) : clock.remaining; }
function twoDigits(n) { return n < 10 ? "0" + n : String(n); }
function timerText(n) { return twoDigits(Math.floor(n / 60)) + ":" + twoDigits(n % 60); }
function setTimerText(id, text) { var el = document.getElementById(id); if (el) el.textContent = text; }
function setTimerWidth(id, percent) { var el = document.getElementById(id); if (el) el.style.width = percent + "%"; }
function stopTick() { tickAudio.pause(); tickAudio.currentTime = 0; }
function syncSound() {
    if (clock.running && readStudy("timerTick", true) && !document.hidden && audible) {
        if (tickAudio.paused) tickAudio.play().catch(function () { audible = false; });
    } else if (!tickAudio.paused) stopTick();
}
function renderCounts() {
    var stats = getFocusStats();
    setTimerText("sessionCount", stats.sessions); setTimerText("focusMinutes", stats.minutes);
    setTimerText("nextSession", "#" + (stats.sessions + 1));
    setTimerText("floatSessions", stats.sessions + " completed · " + stats.minutes + " min");
    setTimerText("roundMessage", stats.sessions > 0 && stats.sessions % 4 == 0 ? "Four-session milestone reached. Consider a long break." : (stats.sessions % 4) + " of 4 focus sessions toward a long break.");
    setTimerText("focusStat", stats.sessions); setTimerText("minutesStat", stats.minutes + " minutes focused");
}
function renderClock() {
    var n = secondsLeft(), text = timerText(n), percent = 100 * (1 - n / (modes[clock.mode] * 60));
    var button = clock.running ? "Pause" : clock.finished ? "Start again" : n < modes[clock.mode] * 60 ? "Resume" : "Start";
    var status = clock.finished ? (clock.mode == 0 ? "Focus complete! Time for a break." : "Break complete!") : clock.running ? "Running" : n < modes[clock.mode] * 60 ? "Paused" : "Ready";
    setTimerText("timerDisplay", text); setTimerText("floatTime", text);
    setTimerText("timerLabel", modeNames[clock.mode]); setTimerText("floatMode", modeNames[clock.mode]);
    setTimerText("startTimer", button); setTimerText("floatStart", button);
    setTimerText("timerStatus", status); setTimerText("floatStatus", status);
    setTimerWidth("timerBar", percent); setTimerWidth("floatBar", percent);
    var full = document.getElementById("timerDisplay");
    floating.hidden = !!full || !clock.shown;
    document.title = clock.running ? text + " | " + pageTitle : pageTitle;
    for (var i = 0; i < modeButtons.length; i++) {
        var el = document.getElementById(modeButtons[i]);
        if (el) { el.className = i == clock.mode ? "mode active" : "mode"; el.setAttribute("aria-pressed", i == clock.mode ? "true" : "false"); }
    }
    var enabled = readStudy("timerTick", true), check = document.getElementById("tickEnabled");
    if (check) check.checked = enabled;
    setTimerText("floatSound", enabled ? "Tick on" : "Tick off");
    document.getElementById("floatSound").setAttribute("aria-pressed", String(enabled));
    renderCounts(); syncSound();
}
function finishClock() {
    // Re-read state so a second tab normally observes the completed session, not a new completion.
    clock = getClock();
    if (!clock.running || secondsLeft() > 0) return;
    clock.running = false; clock.finished = true; clock.remaining = 0; clock.shown = true;
    saveClock(); stopTick();
    if (clock.mode == 0) {
        var stats = getFocusStats();
        if (stats.lastTimerId !== clock.id) {
            stats.sessions++; stats.minutes += modes[0]; stats.lastTimerId = clock.id;
            writeStudy("focus", stats);
        }
    }
    alarmAudio.currentTime = 0;
    alarmAudio.play().catch(function () { setTimerText("floatAudioNote", "Alarm blocked. Tap Enable sound for future sessions."); setTimerText("timerNotice", "Session complete. Browser blocked alarm audio; tap Enable sound for future sessions."); });
}
function refreshClock() {
    clock = getClock();
    if (clock.running && secondsLeft() == 0) finishClock();
    renderClock();
}
function enableSound() {
    // User gesture permits audio on the current document in most browsers.
    audible = true;
    if (clock.running && readStudy("timerTick", true)) syncSound();
    // Brief muted playback unlocks the alarm without sounding it early.
    alarmAudio.muted = true;
    alarmAudio.play().then(function () { alarmAudio.pause(); alarmAudio.currentTime = 0; alarmAudio.muted = false; }).catch(function () { alarmAudio.muted = false; });
    setTimerText("floatAudioNote", "Sound enabled on this page.");
}
function startOrPause() {
    clock = getClock();
    if (clock.running && secondsLeft() == 0) { refreshClock(); return; }
    if (clock.running) { clock.remaining = secondsLeft(); clock.running = false; }
    else {
        if (clock.finished) clock = initialClock(clock.mode);
        if (!clock.id) clock.id = String(Date.now()) + "-" + Math.random();
        clock.running = true; clock.deadline = Date.now() + clock.remaining * 1000;
    }
    clock.shown = true; saveClock(); enableSound(); renderClock();
}
function resetClock() {
    clock = initialClock(getClock().mode); clock.shown = true; saveClock();
    alarmAudio.pause(); alarmAudio.currentTime = 0; stopTick(); renderClock();
}
function setMode(index) {
    clock = getClock();
    if (clock.mode == index) return;
    if (!clock.finished && (clock.running || secondsLeft() < modes[clock.mode] * 60) && !window.confirm("Discard the unfinished timer and switch modes?")) return;
    clock = initialClock(index); clock.shown = true; saveClock(); stopTick(); renderClock();
}
function bindTimer(id, event, fn) { var el = document.getElementById(id); if (el) el.addEventListener(event, fn); }
function registerMode(index) { bindTimer(modeButtons[index], "click", function () { setMode(index); }); }
function moveFloat(x, y) {
    x = Math.max(0, Math.min(x, window.innerWidth - floating.offsetWidth));
    y = Math.max(0, Math.min(y, window.innerHeight - floating.offsetHeight));
    floating.style.left = x + "px"; floating.style.top = y + "px"; floating.style.right = "auto"; floating.style.bottom = "auto";
}
function initDrag() {
    var handle = document.getElementById("floatHandle"), dragging = false, dx, dy;
    handle.addEventListener("pointerdown", function (event) {
        if (event.button !== 0) return;
        var rect = floating.getBoundingClientRect(); dx = event.clientX - rect.left; dy = event.clientY - rect.top;
        dragging = true; handle.setPointerCapture(event.pointerId); event.preventDefault();
    });
    handle.addEventListener("pointermove", function (event) { if (dragging) moveFloat(event.clientX - dx, event.clientY - dy); });
    function endDrag() { if (dragging) { dragging = false; writeStudy("timerPosition", {x: floating.offsetLeft, y: floating.offsetTop}); } }
    handle.addEventListener("pointerup", endDrag); handle.addEventListener("pointercancel", endDrag);
    handle.addEventListener("keydown", function (event) {
        var x = floating.offsetLeft, y = floating.offsetTop;
        if (event.key == "ArrowLeft") x -= 20; else if (event.key == "ArrowRight") x += 20; else if (event.key == "ArrowUp") y -= 20; else if (event.key == "ArrowDown") y += 20; else return;
        event.preventDefault(); moveFloat(x, y); writeStudy("timerPosition", {x: floating.offsetLeft, y: floating.offsetTop});
    });
    function restore() { var p = readStudy("timerPosition", null); if (p && !floating.hidden) moveFloat(p.x, p.y); }
    restore(); window.addEventListener("resize", restore);
}
function initPomodoro() {
    pageTitle = document.title;
    floating = document.createElement("aside"); floating.id = "floatingTimer"; floating.hidden = true; floating.setAttribute("aria-label", "Floating focus timer");
    floating.innerHTML = '<div id="floatHandle" tabindex="0" title="Drag or use arrow keys">⠿ &nbsp; FOCUS TIMER</div><div class="float-content"><p id="floatMode"></p><strong id="floatTime" role="timer">25:00</strong><div class="float-track"><div id="floatBar"></div></div><p id="floatStatus" role="status"></p><div class="float-actions"><button id="floatStart" type="button">Start</button><button id="floatReset" type="button" class="secondary">Reset</button></div><button id="floatDetails" type="button" class="secondary" aria-expanded="true">Hide details</button><div id="floatExtra"><p id="floatSessions"></p><div class="float-links"><a href="pomodoro.html">Full timer</a><button id="floatSound" type="button" class="secondary">Tick on</button></div><button id="floatEnable" type="button" class="secondary">Enable sound</button><p id="floatAudioNote">Sound may need enabling after navigation.</p></div></div>';
    document.body.appendChild(floating);
    tickAudio = document.createElement("audio"); tickAudio.src = "assets/audio/tick.wav"; tickAudio.loop = true; tickAudio.volume = .35; tickAudio.preload = "auto";
    alarmAudio = document.createElement("audio"); alarmAudio.src = "assets/audio/alarm.wav"; alarmAudio.volume = .7; alarmAudio.preload = "auto";
    document.body.appendChild(tickAudio); document.body.appendChild(alarmAudio);
    clock = getClock();
    for (var i = 0; i < modeButtons.length; i++) registerMode(i);
    bindTimer("startTimer", "click", startOrPause); bindTimer("floatStart", "click", startOrPause);
    bindTimer("resetTimer", "click", resetClock); bindTimer("floatReset", "click", resetClock);
    bindTimer("tickEnabled", "change", function () { writeStudy("timerTick", this.checked); enableSound(); renderClock(); });
    bindTimer("floatSound", "click", function () { writeStudy("timerTick", !readStudy("timerTick", true)); enableSound(); renderClock(); });
    function renderDetails() { var collapsed = readStudy("timerCollapsed", false); document.getElementById("floatExtra").hidden = collapsed; var control = document.getElementById("floatDetails"); control.textContent = collapsed ? "Show details" : "Hide details"; control.setAttribute("aria-expanded", String(!collapsed)); }
    renderDetails();
    bindTimer("floatDetails", "click", function () { writeStudy("timerCollapsed", !readStudy("timerCollapsed", false)); renderDetails(); var pos = floating.getBoundingClientRect(); moveFloat(pos.left, pos.top); });
    bindTimer("floatEnable", "click", enableSound); bindTimer("enableTimerSound", "click", enableSound);
    // Resume audio when the browser permits it; otherwise the first interaction unlocks it.
    audible = true; refreshClock(); initDrag();
    document.addEventListener("click", function () { if (!audible && getClock().running) { clock = getClock(); enableSound(); } });
    window.addEventListener("storage", refreshClock); window.addEventListener("pageshow", refreshClock);
    document.addEventListener("visibilitychange", refreshClock);
    setInterval(refreshClock, 250);
    if (!storageAvailable()) setTimerText("timerNotice", "Browser storage is unavailable. Use Live Server to preserve the timer between pages.");
}
window.addEventListener("load", initPomodoro, false);
