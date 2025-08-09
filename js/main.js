document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("main section");
  const navButtons = document.querySelectorAll("nav button");
  const allButtons = document.querySelectorAll("nav button, .quick-links [data-target]");

  function showSection(id) {
    sections.forEach(function (sec) {
      sec.style.display = (sec.id === id) ? "block" : "none";
    });

    navButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.target === id);
    });
  }

  allButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const target = btn.getAttribute("data-target");
      if (target) {
        showSection(target);
        window.scrollTo(0, 0);
      }
    });
  });

  showSection("home");
});

// Theme toggle
(function () {
  const toggleBtn = document.getElementById("themeToggle");
  const THEME_ID = "themeStylesheet";
  const THEME_HREF = "css/waterfowl-dark.css";

  function isThemeOn() {
    return !!document.getElementById(THEME_ID);
  }

  function enableTheme() {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = THEME_HREF;
    link.id = THEME_ID;
    document.head.appendChild(link);
    toggleBtn.textContent = "Disable Dark Theme";
    toggleBtn.setAttribute("aria-pressed", "true");
  }

  function disableTheme() {
    const link = document.getElementById(THEME_ID);
    if (link) link.remove();
    toggleBtn.textContent = "Enable Dark Theme";
    toggleBtn.setAttribute("aria-pressed", "false");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isThemeOn() ? disableTheme() : enableTheme();
    });
  }
})();
