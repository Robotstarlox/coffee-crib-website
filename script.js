const menuDialog = document.querySelector("[data-menu-dialog]");
const closeMenuButton = document.querySelector(".dialog-close");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = mainNav.querySelectorAll("a");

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

function setNavigationOpen(isOpen) {
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
}

function updateCurrentLink() {
  const hash = window.location.hash || "#home";

  navLinks.forEach(link => {
    if (link.hash === hash) {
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
