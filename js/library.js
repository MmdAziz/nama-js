// Build a resource catalog directly from the same course data as the workspace.
var resources = [];
function buildResources() {
    for (var i = 0; i < courses.length; i++) {
        var course = courses[i], option = document.createElement("option");
        option.value = course.id; option.textContent = course.title; document.getElementById("resourceCourse").appendChild(option);
        for (var j = 0; j < course.lessons.length; j++) {
            var lesson = course.lessons[j];
            if (lesson.pdf) resources.push({id: course.id + "-" + j + "-pdf", course: course.id, courseName: course.title, title: lesson.title, type: "pdf", creator: "Nama study notes", url: lesson.pdf});
            if (lesson.videoId) resources.push({id: course.id + "-" + j + "-video", course: course.id, courseName: course.title, title: lesson.title, type: "video", creator: lesson.creator, url: "https://www.youtube.com/watch?v=" + lesson.videoId, embed: "https://www.youtube.com/embed/" + lesson.videoId});
        }
    }
}
function closeResource() {
    document.getElementById("resourcePreview").hidden = true;
    document.getElementById("resourceVideo").src = "about:blank";
    document.getElementById("resourcePDF").removeAttribute("src");
}
function showResource(resource) {
    var panel = document.getElementById("resourcePreview"), pdf = document.getElementById("resourcePDF"), video = document.getElementById("resourceVideo");
    closeResource(); panel.hidden = false;
    document.getElementById("previewTitle").textContent = resource.title + (resource.type == "pdf" ? " — PDF notes" : " — Video");
    document.getElementById("resourceOpen").href = resource.url;
    pdf.hidden = resource.type != "pdf"; video.hidden = resource.type != "video";
    if (resource.type == "pdf") pdf.src = resource.url; else video.src = resource.embed;
    panel.scrollIntoView({behavior: "smooth", block: "start"});
}
function registerResourceButtons(preview, save, resource) {
    preview.addEventListener("click", function () { showResource(resource); });
    save.addEventListener("click", function () {
        var saved = readStudy("savedResources", []), index = saved.indexOf(resource.id);
        if (index == -1) saved.push(resource.id); else saved.splice(index, 1);
        writeStudy("savedResources", saved); renderResources();
    });
}
function renderResources() {
    var query = document.getElementById("resourceSearch").value.trim().toLowerCase(), course = document.getElementById("resourceCourse").value, type = document.getElementById("resourceType").value, savedOnly = document.getElementById("savedOnly").checked;
    var saved = readStudy("savedResources", []), list = document.getElementById("resourceList"), count = 0;
    list.innerHTML = "";
    for (var i = 0; i < resources.length; i++) {
        var r = resources[i], isSaved = saved.indexOf(r.id) != -1;
        var text = (r.title + " " + r.courseName + " " + r.creator).toLowerCase();
        if ((course != "all" && r.course != course) || (type != "all" && r.type != type) || (savedOnly && !isSaved) || text.indexOf(query) == -1) continue;
        var card = document.createElement("article"); card.className = "panel resource-card";
        var tag = document.createElement("span"); tag.className = "resource-tag"; tag.textContent = r.type == "pdf" ? "PDF NOTES" : "YOUTUBE VIDEO"; card.appendChild(tag);
        var title = document.createElement("h2"); title.textContent = r.title; card.appendChild(title);
        var desc = document.createElement("p"); desc.className = "muted small"; desc.textContent = r.courseName + " · " + r.creator; card.appendChild(desc);
        var actions = document.createElement("div"); actions.className = "resource-actions";
        var preview = document.createElement("button"); preview.type = "button"; preview.textContent = "Preview"; actions.appendChild(preview);
        var open = document.createElement("a"); open.className = "button secondary"; open.href = r.url; open.target = "_blank"; open.rel = "noopener"; open.textContent = "Open"; actions.appendChild(open);
        var save = document.createElement("button"); save.type = "button"; save.className = "secondary"; save.textContent = isSaved ? "Saved ✓" : "Save"; save.setAttribute("aria-pressed", String(isSaved)); actions.appendChild(save);
        registerResourceButtons(preview, save, r); card.appendChild(actions); list.appendChild(card); count++;
    }
    document.getElementById("resourceCount").textContent = count ? count + " resource" + (count == 1 ? "" : "s") + " found" : "No matching resources. Try different filters.";
}
function initLibrary() {
    buildResources(); renderResources();
    document.getElementById("resourceSearch").addEventListener("input", renderResources);
    document.getElementById("resourceCourse").addEventListener("change", renderResources);
    document.getElementById("resourceType").addEventListener("change", renderResources);
    document.getElementById("savedOnly").addEventListener("change", renderResources);
    document.getElementById("closePreview").addEventListener("click", closeResource);
}
window.addEventListener("load", initLibrary, false);
