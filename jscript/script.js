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

const orderOptions = document.querySelector("#order-options");

if (orderOptions) {
  let orderTrigger;

  function positionOrderOptions() {
    if (!orderTrigger || !orderOptions.matches(":popover-open")) return;

    const gap = 8;
    const margin = 12;
    const anchor = orderTrigger.getBoundingClientRect();
    const { offsetWidth, offsetHeight } = orderOptions;
    const { clientWidth, clientHeight } = document.documentElement;
    const left = Math.max(margin, Math.min(anchor.left, clientWidth - offsetWidth - margin));
    const below = anchor.bottom + gap;
    const above = anchor.top - gap - offsetHeight;
    const top = below + offsetHeight <= clientHeight - margin ? below : above;

    orderOptions.style.left = `${left}px`;
    orderOptions.style.top = `${Math.max(margin, Math.min(top, clientHeight - offsetHeight - margin))}px`;
  }

  document.querySelectorAll('[popovertarget="order-options"]').forEach(button => {
    button.addEventListener("click", () => {
      if (orderTrigger !== button && orderOptions.matches(":popover-open")) {
        orderOptions.hidePopover();
      }
      orderTrigger = button;
    });
  });

  orderOptions.addEventListener("toggle", positionOrderOptions);
  window.addEventListener("resize", positionOrderOptions);
  window.addEventListener("scroll", positionOrderOptions, { passive: true });
}

const homepageReveals = document.querySelectorAll(".home-page [data-reveal]");

if (homepageReveals.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  homepageReveals.forEach(element => revealObserver.observe(element));
}

const menuCategories = document.querySelectorAll(".menu-category");
const menuGroups = document.querySelectorAll(".menu-group");
const menuCategoryTitle = document.querySelector("#menu-category-title");

menuCategories.forEach((button, index) => {
  button.style.setProperty("--menu-category-index", index);
});

function animateMenuCategory(category) {
  menuGroups.forEach(group => {
    group.classList.remove("is-entering");

    if (group.dataset.category !== category) return;

    const items = group.querySelectorAll(".menu-item");
    items.forEach((item, index) => {
      item.style.setProperty("--menu-item-index", index);
    });

    void group.offsetWidth;
    group.classList.add("is-entering");
  });
}

menuCategories.forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;

    menuCategories.forEach(categoryButton => {
      categoryButton.setAttribute("aria-pressed", String(categoryButton === button));
    });

    menuGroups.forEach(group => {
      group.hidden = group.dataset.category !== category;
    });

    animateMenuCategory(category);

    if (menuCategoryTitle) {
      menuCategoryTitle.textContent = category;
    }
  });
});

const initialCategory = Array.from(menuCategories).find(button =>
  button.getAttribute("aria-pressed") === "true"
)?.dataset.category;

if (initialCategory) {
  animateMenuCategory(initialCategory);
}

const oatMilkSpecials = document.getElementById("oat-milk-specials");

if (oatMilkSpecials) {
  const showLinkedMenuGroup = () => {
    if (window.location.hash === "#oat-milk-specials") {
      document.querySelector('.menu-category[data-category="Drinks"]').click();
      oatMilkSpecials.scrollIntoView();
    }
  };

  showLinkedMenuGroup();
  window.addEventListener("hashchange", showLinkedMenuGroup);
}

const menuItemImages = document.querySelectorAll(".menu-item-image");
const canTiltMenuImages = window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canTiltMenuImages) {
  menuItemImages.forEach(image => {
    image.addEventListener("pointerenter", () => image.classList.add("is-hovered"));
    image.addEventListener("pointermove", event => {
      const bounds = image.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;

      image.style.setProperty("--menu-image-tilt-x", `${(x - 0.5) * 6}deg`);
      image.style.setProperty("--menu-image-tilt-y", `${(0.5 - y) * 6}deg`);
      image.style.setProperty("--menu-image-pointer-x", `${x * 100}%`);
      image.style.setProperty("--menu-image-pointer-y", `${y * 100}%`);
    });
    image.addEventListener("pointerleave", () => {
      image.classList.remove("is-hovered");
      image.style.removeProperty("--menu-image-tilt-x");
      image.style.removeProperty("--menu-image-tilt-y");
      image.style.removeProperty("--menu-image-pointer-x");
      image.style.removeProperty("--menu-image-pointer-y");
    });
  });
}
