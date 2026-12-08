
document.addEventListener("DOMContentLoaded", () => {
  // MOBILE NAVIGATION
  const menuToggle = document.querySelector("#menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navigation.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        navigation.classList.contains("is-open") &&
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

    // ACCESSIBLE TABS + FOOD IMAGE
  document.querySelectorAll("[data-tabs]").forEach((tabContainer) => {
    const tabs = Array.from(
      tabContainer.querySelectorAll('[role="tab"]')
    );

    if (!tabs.length) return;

    const menuImage = document.querySelector("#menu-category-image");

    function activateTab(selectedTab, moveFocus = false) {
      tabs.forEach((tab) => {
        const isSelected = tab === selectedTab;
        const panelId = tab.getAttribute("aria-controls");
        const panel = panelId
          ? document.getElementById(panelId)
          : null;

        tab.setAttribute("aria-selected", String(isSelected));
        tab.setAttribute("tabindex", isSelected ? "0" : "-1");

        if (panel) {
          panel.hidden = !isSelected;
        }
      });

      const newImage = selectedTab.getAttribute("data-image");

      if (menuImage && newImage) {
        menuImage.style.opacity = "0";
        menuImage.style.transform = "scale(1.04)";

        setTimeout(() => {
          menuImage.onload = () => {
            menuImage.style.opacity = "1";
            menuImage.style.transform = "scale(1)";
          };

          menuImage.src = newImage;
        }, 300);
      }

      if (moveFocus) {
        selectedTab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activateTab(tab);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = index;

        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        } else {
          return;
        }

        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });
    });

    const initiallySelected =
      tabs.find((tab) => tab.getAttribute("aria-selected") === "true") ||
      tabs[0];

    activateTab(initiallySelected);
  });

  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".section-heading, .philosophy-layout, .principles-grid, " +
    ".accessibility-layout, .inclusive-layout, .menu-layout, " +
    ".kitchen-layout, .team-layout, .closing-content"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
  threshold: 0.12,
  rootMargin: "0px 0px -40px 0px"
}
);

    revealElements.forEach((element) => {
      element.classList.add("js-reveal");
      revealObserver.observe(element);
    });
  }

  // ACTIVE NAVIGATION LINK
  const pageSections = document.querySelectorAll(
    "#home, #philosophy, #accessibility, #menu, #kitchen, #team, #contact"
  );

  const navigationLinks = document.querySelectorAll(
    ".main-navigation a[href^='#']"
  );

  if ("IntersectionObserver" in window && pageSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          navigationLinks.forEach((link) => {
            const isActive =
              link.getAttribute("href") === `#${entry.target.id}`;

            if (isActive) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );

    pageSections.forEach((section) => {
      sectionObserver.observe(section);
    });
  }
});
