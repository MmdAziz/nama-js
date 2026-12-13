// Build the catalog from the shared array and filter it using form events.
function renderCourses() {
    var search = document.getElementById("search").value.toLowerCase();
    var category = document.getElementById("category").value;
    var list = document.getElementById("courseList");
    var count = 0;
    list.innerHTML = "";
    for (var i = 0; i < courses.length; i++) {
        var course = courses[i];
        if (course.title.toLowerCase().indexOf(search) == -1 &&
            course.description.toLowerCase().indexOf(search) == -1)
            continue;
        if (category != "all" && course.category != category)
            continue;
        // The data comes from our own data.js, not user input.
        list.innerHTML += '<article class="panel course-card">' +
            '<div class="course-symbol">' + course.symbol + '</div>' +
            '<p class="eyebrow">' + course.category + '</p>' +
            '<h2>' + course.title + '</h2>' +
            '<p>' + course.description + '</p>' +
            '<p class="muted">' + course.lessons.length + ' lesson(s)</p>' +
            '<a class="button" href="workspace.html#' + course.id + '">Start learning &rarr;</a></article>';
        count++;
    }
    document.getElementById("resultCount").textContent = count + " course(s) found";
    if (count == 0)
        list.textContent = "No matching courses. Try another search.";
}
function initCatalog() {
    document.getElementById("search").addEventListener("input", renderCourses, false);
    document.getElementById("category").addEventListener("change", renderCourses, false);
    renderCourses();
}
window.addEventListener("load", initCatalog, false);
