const menuToggle = document.querySelector(".site-header__toggle");
const primaryNavigation = document.getElementById("primary-navigation");
const mobileLayout = window.matchMedia("(max-width: 720px)");

if (menuToggle && primaryNavigation) {
  const setMenuExpanded = (expanded) => {
    menuToggle.setAttribute("aria-expanded", String(expanded));
    primaryNavigation.hidden = !expanded;
  };

  const syncNavigation = () => {
    if (mobileLayout.matches) {
      menuToggle.hidden = false;
      if (primaryNavigation.contains(document.activeElement)) {
        menuToggle.focus();
      }
      setMenuExpanded(false);
      return;
    }

    primaryNavigation.hidden = false;
    if (document.activeElement === menuToggle) {
      primaryNavigation.focus();
    }
    menuToggle.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    setMenuExpanded(menuToggle.getAttribute("aria-expanded") === "false");
  });

  menuToggle.closest("header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches && !primaryNavigation.hidden) {
      event.preventDefault();
      setMenuExpanded(false);
      menuToggle.focus();
    }
  });

  mobileLayout.addEventListener("change", syncNavigation);
  syncNavigation();
}
