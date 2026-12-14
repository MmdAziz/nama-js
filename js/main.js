// Shared theme, remembered on this browser.
function initTheme() {
    var button = document.getElementById("themeButton");
    function applyTheme(dark) {
        document.body.className = dark ? "dark" : "";
        button.textContent = dark ? "Light mode" : "Dark mode";
    }
    applyTheme(readStudy("theme", false));
    button.addEventListener("click", function () {
        var dark = document.body.className != "dark";
        applyTheme(dark);
        writeStudy("theme", dark);
    });
}
window.addEventListener("load", initTheme, false);
// Account navigation and personalized greeting. Study data remains browser-wide.
function updateAccountNav() {
    var email = readStudy("activeProfile", ""), profiles = readStudy("profiles", []), profile = null;
    for (var i = 0; i < profiles.length; i++) if (profiles[i].email == email) profile = profiles[i];
    var link = document.getElementById("accountNav"), greeting = document.getElementById("studentGreeting");
    if (link) { link.textContent = profile ? "My account" : "Sign in"; link.href = profile ? "account.html" : "login.html"; }
    if (greeting) greeting.textContent = profile ? "Welcome, " + profile.name + "." : "Keep learning, one lesson at a time.";
}
window.addEventListener("load", updateAccountNav, false);
window.addEventListener("storage", updateAccountNav, false);
window.addEventListener("pageshow", updateAccountNav, false);
