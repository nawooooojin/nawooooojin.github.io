(() => {
  const storageKey = "portfolio-theme";
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;

  try {
    preference = localStorage.getItem(storageKey);
  } catch {
    // Follow the system setting if storage is blocked.
  }

  function isDark() {
    if (preference === "dark" || preference === "light") {
      return preference === "dark";
    }
    return systemTheme.matches;
  }

  function render(toggle) {
    const dark = isDark();
    root.dataset.theme = dark ? "dark" : "light";
    if (toggle) {
      toggle.textContent = dark ? "Light mode" : "Dark mode";
    }
  }

  render();
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    render(toggle);
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
      preference = isDark() ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the selected theme for this visit.
      }
      render(toggle);
    });

    systemTheme.addEventListener("change", () => render(toggle));
  });
})();
