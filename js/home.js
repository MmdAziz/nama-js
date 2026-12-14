// Generate the featured courses using the same data as the catalog.
function renderHome() {
    var list = document.getElementById("featuredCourses");
    var totalLessons = 0, resources = 0;
    list.innerHTML = "";
    for (var i = 0; i < courses.length; i++) {
        var course = courses[i];
        totalLessons += course.lessons.length;
        for (var j = 0; j < course.lessons.length; j++) {
            if (course.lessons[j].pdf) resources++;
            if (course.lessons[j].videoId) resources++;
        }
        // The content is from our own static data.js, not from user inputs.
        list.innerHTML += '<article class="home-course-card">' +
            '<div class="home-course-art art-' + course.id + '"><span>' + course.symbol + '</span><small>' + course.category + '</small></div>' +
            '<div class="home-course-info"><p class="eyebrow">' + course.category + '</p><h3>' + course.title + '</h3><p class="muted">' + course.description + '</p>' +
            '<div class="home-course-meta"><span>' + course.lessons.length + (course.lessons.length == 1 ? ' lesson' : ' lessons') + '</span><a href="workspace.html#' + course.id + '">Start learning &rarr;</a></div></div></article>';
    }
    document.getElementById("homeCourseCount").textContent = courses.length;
    document.getElementById("homeLessonCount").textContent = totalLessons;
    document.getElementById("homeResourceCount").textContent = resources;
}
window.addEventListener("load", renderHome, false);
