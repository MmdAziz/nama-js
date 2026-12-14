function addDashCell(row, text) {
    var cell = document.createElement("td");
    cell.textContent = text;
    row.appendChild(cell);
}
function renderDashboard() {
    var total = 0, finished = 0, attempts = 0, latestSum = 0, attemptedCourses = 0;
    var list = document.getElementById("dashboardCourses");
    var rows = document.getElementById("quizRows");
    list.innerHTML = "";
    rows.innerHTML = "";
    var lastCourse = readStudy("lastCourse", "");
    for (var i = 0; i < courses.length; i++) {
        var course = courses[i];
        var count = 0;
        for (var j = 0; j < course.lessons.length; j++) {
            if (readStudy(lessonKey(course.id, j, "complete"), false)) count++;
        }
        total += course.lessons.length;
        finished += count;
        var percent = Math.round(count / course.lessons.length * 100);
        var card = document.createElement("article");
        card.className = "panel dashboard-course";
        // Course metadata comes from our own trusted static course array.
        card.innerHTML = '<p class="eyebrow">' + course.category + '</p><h3>' + course.title + '</h3>' +
            '<p class="muted">' + count + ' of ' + course.lessons.length + ' lessons complete</p>' +
            '<div class="dash-track"><div style="width:' + percent + '%"></div></div>' +
            '<p class="small">' + percent + '% complete</p><a class="button" href="workspace.html#' + course.id + '">' + (count == course.lessons.length ? 'Review course' : 'Continue learning') + '</a>';
        list.appendChild(card);
        var quiz = readStudy(course.id + ".quiz", null);
        var row = document.createElement("tr");
        addDashCell(row, course.title);
        addDashCell(row, quiz ? quiz.attempts : 0);
        addDashCell(row, quiz ? quiz.latest + "%" : "—");
        addDashCell(row, quiz ? quiz.best + "%" : "—");
        rows.appendChild(row);
        if (quiz) {
            attempts += quiz.attempts;
            latestSum += quiz.latest;
            attemptedCourses++;
        }
        if (course.id == lastCourse) {
            var index = readStudy(course.id + ".lastLesson", 0);
            if (!course.lessons[index]) index = 0;
            document.getElementById("resumeText").textContent = "Continue " + course.title + " · " + course.lessons[index].title;
            document.getElementById("resumeLink").href = "workspace.html#" + course.id;
            document.getElementById("resumeLink").textContent = "Continue learning →";
        }
    }
    var overall = total ? Math.round(finished / total * 100) : 0;
    document.getElementById("lessonStat").textContent = finished + " / " + total;
    document.getElementById("overallBar").style.width = overall + "%";
    document.getElementById("overallText").textContent = overall + "% overall progress";
    document.getElementById("quizStat").textContent = attempts;
    document.getElementById("averageStat").textContent = attemptedCourses ? "Average latest score: " + Math.round(latestSum / attemptedCourses) + "%" : "No scores yet";
    var focus = getFocusStats();
    document.getElementById("focusStat").textContent = focus.sessions;
    document.getElementById("minutesStat").textContent = focus.minutes + " minutes focused";
    if (!storageAvailable()) document.getElementById("storageNotice").textContent = "Browser storage unavailable. Use Live Server with storage enabled for cross-page progress.";
}
window.addEventListener("load", renderDashboard, false);
window.addEventListener("focus", renderDashboard, false);
window.addEventListener("storage", renderDashboard, false);
