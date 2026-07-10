// theme-init.js
// Applies the saved theme (light/dark) as early as possible to avoid a
// flash of the wrong theme. Include this as the FIRST thing inside <body>,
// before any visible content, on every page.

function applyStoredTheme() {
  const savedTheme = localStorage.getItem("theme");

  // Default theme = Dark

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  } else {
    document.body.classList.remove("light-theme");
  }
}

applyStoredTheme();

// Browsers can restore a page from the back/forward cache (bfcache) when
// navigating via Back/Forward instead of re-running scripts from scratch.
// Without this listener, a page restored from bfcache would keep showing
// whichever theme was active when it was cached, even after the user
// changed the theme on another page in the meantime.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    applyStoredTheme();
  }
});

// Bonus: keeps theme in sync across multiple tabs of the same site open
// at once. Fires in OTHER tabs when localStorage changes in this one.
window.addEventListener("storage", (event) => {
  if (event.key === "theme") {
    applyStoredTheme();
  }
});