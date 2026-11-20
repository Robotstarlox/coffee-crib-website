const menuDialog = document.querySelector("[data-menu-dialog]");
const closeMenuButton = document.querySelector(".dialog-close");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = mainNav.querySelectorAll("a");

if (menuDialog && closeMenuButton) {
  document.querySelectorAll("[data-open-menu]").forEach(button => {
    button.addEventListener("click", () => menuDialog.showModal());
  });

  closeMenuButton.addEventListener("click", () => menuDialog.close());

  menuDialog.addEventListener("click", event => {
    if (event.target === menuDialog) {
      const bounds = menuDialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
        menuDialog.close();
      }
    }
  });
}

function setNavigationOpen(isOpen) {
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

function updateCurrentLink() {
  const hash = window.location.hash;

  navLinks.forEach(link => {
    const isCurrentPage = link.pathname === window.location.pathname;
    const isCurrent = isCurrentPage && (hash ? link.hash === hash : !link.hash || link.hash === "#home");

    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

menuToggle.addEventListener("click", () => {
  setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach(link => link.addEventListener("click", () => setNavigationOpen(false)));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    setNavigationOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("hashchange", updateCurrentLink);
updateCurrentLink();

const menuCategories = document.querySelectorAll(".menu-category");
const menuGroups = document.querySelectorAll(".menu-group");
const menuCategoryTitle = document.querySelector("#menu-category-title");

menuCategories.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    menuCategories.forEach(categoryButton => {
      categoryButton.setAttribute("aria-pressed", String(categoryButton === button));
    });

    menuGroups.forEach(group => {
      group.hidden = group.dataset.category !== category;
    });

    if (menuCategoryTitle) {
      menuCategoryTitle.textContent = category;
    }
  });
});
