// Arrays hold the current course state; browser storage preserves it across pages.
var selectedCourse;
var currentLesson = 0;
var completed = [];
var notes = [];
var activeTab = "video";

function selectCourse() {
    // Small browser feature: the URL fragment identifies the selected course.
    var id = window.location.hash.substring(1);
    selectedCourse = courses[0];
    for (var i = 0; i < courses.length; i++) {
        if (courses[i].id == id) {
            selectedCourse = courses[i];
            break;
        }
    }
    currentLesson = 0;
    completed = [];
    notes = [];
    for (var j = 0; j < selectedCourse.lessons.length; j++) {
        completed[j] = readStudy(lessonKey(selectedCourse.id, j, "complete"), false);
        notes[j] = readStudy(lessonKey(selectedCourse.id, j, "note"), "");
    }
    document.getElementById("courseTitle").textContent = selectedCourse.title;
    document.getElementById("courseQuizLink").href = "quiz.html#" + selectedCourse.id;
    var resume = readStudy(selectedCourse.id + ".lastLesson", 0);
    if (resume < 0 || resume >= selectedCourse.lessons.length) resume = 0;
    showLesson(resume);
}

function registerLessonButton(button, index) {
    // Parameters keep the correct lesson index for each click handler.
    button.addEventListener("click", function () {
        showLesson(index);
    }, false);
}

function renderLessonList() {
    var list = document.getElementById("lessonList");
    list.innerHTML = "";
    for (var i = 0; i < selectedCourse.lessons.length; i++) {
        var button = document.createElement("button");
        button.type = "button";
        button.className = "lesson-button";
        if (i == currentLesson)
            button.className += " active";
        button.textContent = (completed[i] ? "✓ " : "") + (i + 1) + ". " + selectedCourse.lessons[i].title;
        registerLessonButton(button, i);
        list.appendChild(button);
    }
}

function showLesson(index) {
    if (index < 0 || index >= selectedCourse.lessons.length)
        return;
    currentLesson = index;
    writeStudy("lastCourse", selectedCourse.id);
    writeStudy(selectedCourse.id + ".lastLesson", index);
    var lesson = selectedCourse.lessons[index];
    document.getElementById("lessonNumber").textContent = "LESSON " + (index + 1) + " OF " + selectedCourse.lessons.length;
    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("creator").textContent = lesson.creator;
    document.getElementById("youtubeLink").href = "https://www.youtube.com/watch?v=" + lesson.videoId;
    document.getElementById("pdfLink").href = lesson.pdf;
    document.getElementById("practice").textContent = lesson.exercise;
    document.getElementById("personalNotes").value = notes[index];
    document.getElementById("characterCount").textContent = notes[index].length;
    var points = document.getElementById("keyPoints");
    points.innerHTML = "";
    for (var i = 0; i < lesson.points.length; i++) {
        var li = document.createElement("li");
        li.textContent = lesson.points[i];
        points.appendChild(li);
    }
    document.getElementById("previousButton").disabled = index == 0;
    document.getElementById("nextButton").disabled = index == selectedCourse.lessons.length - 1;
    showTab(activeTab);
    renderProgress();
}

function showTab(tab) {
    activeTab = tab;
    var lesson = selectedCourse.lessons[currentLesson];
    document.getElementById("videoPanel").hidden = tab != "video";
    document.getElementById("pdfPanel").hidden = tab != "pdf";
    document.getElementById("notesPanel").hidden = tab != "notes";
    document.getElementById("videoTab").className = tab == "video" ? "active" : "secondary";
    document.getElementById("pdfTab").className = tab == "pdf" ? "active" : "secondary";
    document.getElementById("notesTab").className = tab == "notes" ? "active" : "secondary";
    // Unload the video when leaving its tab so it cannot keep playing invisibly.
    var frame = document.getElementById("lectureVideo");
    var url = tab == "video" ? "https://www.youtube.com/embed/" + lesson.videoId : "about:blank";
    if (frame.src != url)
        frame.src = url;
    if (tab == "pdf")
        document.getElementById("lecturePDF").src = lesson.pdf;
}

function renderProgress() {
    var count = 0;
    for (var i = 0; i < completed.length; i++) {
        if (completed[i]) count++;
    }
    var percent = Math.round(count / completed.length * 100);
    document.getElementById("progressText").textContent = count + " of " + completed.length + " completed (" + percent + "%)";
    document.getElementById("progressBar").style.width = percent + "%";
    document.getElementById("completeButton").textContent = completed[currentLesson] ? "Undo completion" : "Mark complete";
    renderLessonList();
}

function saveNote() {
    notes[currentLesson] = document.getElementById("personalNotes").value;
    writeStudy(lessonKey(selectedCourse.id, currentLesson, "note"), notes[currentLesson]);
    document.getElementById("characterCount").textContent = notes[currentLesson].length;
}

function initWorkspace() {
    document.getElementById("videoTab").addEventListener("click", function () { showTab("video"); });
    document.getElementById("pdfTab").addEventListener("click", function () { showTab("pdf"); });
    document.getElementById("notesTab").addEventListener("click", function () { showTab("notes"); });
    document.getElementById("previousButton").addEventListener("click", function () { showLesson(currentLesson - 1); });
    document.getElementById("nextButton").addEventListener("click", function () { showLesson(currentLesson + 1); });
    document.getElementById("completeButton").addEventListener("click", function () {
        completed[currentLesson] = !completed[currentLesson];
        writeStudy(lessonKey(selectedCourse.id, currentLesson, "complete"), completed[currentLesson]);
        renderProgress();
    });
    document.getElementById("personalNotes").addEventListener("input", saveNote, false);
    document.addEventListener("keydown", function (event) {
        var tag = event.target.tagName;
        if (tag == "INPUT" || tag == "TEXTAREA" || tag == "SELECT") return;
        if (!event.altKey) return;
        if (event.key == "ArrowRight") { event.preventDefault(); showLesson(currentLesson + 1); }
        else if (event.key == "ArrowLeft") { event.preventDefault(); showLesson(currentLesson - 1); }
    });
    window.addEventListener("hashchange", selectCourse, false);
    selectCourse();
}
window.addEventListener("load", initWorkspace, false);
