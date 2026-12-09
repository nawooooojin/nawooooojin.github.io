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

  function render(label) {
    const dark = isDark();
    root.dataset.theme = dark ? "dark" : "light";
    if (label) {
      label.textContent = dark ? "Light mode" : "Dark mode";
    }
  }

  render();
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    const label = toggle?.querySelector(".theme-label");
    if (!label) return;

    render(label);
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
      preference = isDark() ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the selected theme for this visit.
      }
      render(label);
    });

    systemTheme.addEventListener("change", () => render(label));
  });
})();
