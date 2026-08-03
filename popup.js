// Bump BUILD to test cepm auto-update: changing only this file avoids a
// manifest.json change, so a reload (no Chrome restart) fully applies it.
const BUILD = "v2";

document.getElementById("build").textContent = BUILD;
