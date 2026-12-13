// Shared UI: a simple theme toggle. No storage is required.
function initTheme() {
    var button = document.getElementById("themeButton");
    button.addEventListener("click", function () {
        if (document.body.className == "dark") {
            document.body.className = "";
            button.textContent = "Dark mode";
        } else {
            document.body.className = "dark";
            button.textContent = "Light mode";
        }
    });
}
window.addEventListener("load", initTheme, false);
