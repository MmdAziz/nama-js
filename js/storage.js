// Small browser-storage helper. No account, database or external library.
var namaMemory = {};
function readStudy(key, fallback) {
    try {
        var value = localStorage.getItem("nama." + key);
        if (value !== null) return JSON.parse(value);
    } catch (error) { /* Storage may be unavailable. */ }
    return Object.prototype.hasOwnProperty.call(namaMemory, key) ? namaMemory[key] : fallback;
}
function writeStudy(key, value) {
    namaMemory[key] = value;
    try {
        localStorage.setItem("nama." + key, JSON.stringify(value));
        return true;
    } catch (error) { return false; }
}
function storageAvailable() {
    try {
        localStorage.setItem("nama.test", "1");
        localStorage.removeItem("nama.test");
        return true;
    } catch (error) { return false; }
}
function lessonKey(courseId, index, field) {
    return courseId + ".lesson." + index + "." + field;
}
function getFocusStats() {
    return readStudy("focus", {sessions: 0, minutes: 0});
}
