// Local demo profile flows: no password storage or server authentication.
function validEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function findProfile(email) {
    var profiles = readStudy("profiles", []);
    for (var i = 0; i < profiles.length; i++) if (profiles[i].email == email) return profiles[i];
    return null;
}
function fieldHelp(id, helpId, text) {
    var field = document.getElementById(id), help = document.getElementById(helpId);
    field.addEventListener("focus", function () { help.textContent = text; });
    field.addEventListener("blur", function () { help.textContent = ""; });
}
function signIn(email) {
    if (!writeStudy("activeProfile", email)) return false;
    window.location.href = "dashboard.html"; return true;
}
function initAccount() {
    var login = document.getElementById("loginForm"), register = document.getElementById("registerForm"), edit = document.getElementById("profileForm");
    if (login) {
        fieldHelp("loginEmail", "loginHelp", "Enter the email you registered on this browser.");
        login.addEventListener("submit", function (event) {
            event.preventDefault();
            var email = document.getElementById("loginEmail").value.trim().toLowerCase(), status = document.getElementById("loginStatus");
            if (!validEmail(email)) status.textContent = "Enter a valid email.";
            else if (!findProfile(email)) status.textContent = "No local profile found. Create a profile first.";
            else if (!signIn(email)) status.textContent = "Browser storage unavailable. Use Live Server with storage enabled.";
        });
        login.addEventListener("reset", function () { document.getElementById("loginStatus").textContent = ""; document.getElementById("loginHelp").textContent = ""; });
    }
    if (register) {
        fieldHelp("registerName", "registerHelp", "Choose the display name shown on your dashboard.");
        fieldHelp("registerEmail", "registerHelp", "Use an example email such as student@example.com.");
        register.addEventListener("submit", function (event) {
            event.preventDefault();
            var name = document.getElementById("registerName").value.trim(), email = document.getElementById("registerEmail").value.trim().toLowerCase(), status = document.getElementById("registerStatus");
            if (!name || !validEmail(email)) { status.textContent = "Enter a name and valid email."; return; }
            if (findProfile(email)) { status.textContent = "This profile already exists. Sign in instead."; return; }
            var profiles = readStudy("profiles", []); profiles.push({name: name, email: email});
            if (!writeStudy("profiles", profiles) || !signIn(email)) status.textContent = "Browser storage unavailable. Use Live Server with storage enabled.";
        });
        register.addEventListener("reset", function () { document.getElementById("registerStatus").textContent = ""; document.getElementById("registerHelp").textContent = ""; });
    }
    if (edit) {
        var email = readStudy("activeProfile", ""), profile = findProfile(email);
        document.getElementById("accountGuest").hidden = !!profile; document.getElementById("accountProfile").hidden = !profile;
        if (!profile) return;
        function showProfile() {
            document.getElementById("profileName").textContent = profile.name;
            document.getElementById("profileEmail").textContent = profile.email;
            document.getElementById("profileAvatar").textContent = profile.name.charAt(0).toUpperCase();
            document.getElementById("profileEditName").value = profile.name;
        }
        showProfile();
        edit.addEventListener("submit", function (event) {
            event.preventDefault(); var name = document.getElementById("profileEditName").value.trim();
            if (!name) { document.getElementById("profileStatus").textContent = "Enter a display name."; return; }
            var profiles = readStudy("profiles", []);
            for (var i = 0; i < profiles.length; i++) if (profiles[i].email == email) profiles[i].name = name;
            if (!writeStudy("profiles", profiles)) { document.getElementById("profileStatus").textContent = "Could not save profile."; return; }
            profile.name = name; showProfile(); updateAccountNav(); document.getElementById("profileStatus").textContent = "Profile updated.";
        });
        document.getElementById("signOut").addEventListener("click", function () { writeStudy("activeProfile", ""); window.location.href = "login.html"; });
    }
}
window.addEventListener("load", initAccount, false);
