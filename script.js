const header = document.querySelector(".site-header");
const headerInner = header.querySelector(".bar");
const menuButton = header.querySelector(".menu-toggle");
const menu = document.querySelector("#primary-navigation");
let previousWidth = 0;

function updateNavigationLayout() {
  const width = headerInner.clientWidth;
  const grew = width > previousWidth;
  previousWidth = width;

  if (!header.classList.contains("is-wide") && !grew) {
    return;
  }

  const wasOpen = menu.matches(":popover-open");
  header.classList.add("is-measuring", "is-wide");
  menu.removeAttribute("popover");

  const fits = headerInner.scrollWidth <= headerInner.clientWidth;
  header.classList.toggle("is-wide", fits);

  if (!fits) {
    menu.setAttribute("popover", "auto");
    if (wasOpen) {
      menu.showPopover();
    }
  }

  requestAnimationFrame(() => header.classList.remove("is-measuring"));
}

menu.addEventListener("toggle", () => {
  menuButton.setAttribute("aria-expanded", String(menu.matches(":popover-open")));
});

if ("ResizeObserver" in window) {
  const resizeObserver = new ResizeObserver(updateNavigationLayout);
  resizeObserver.observe(headerInner);
  resizeObserver.observe(menu);
} else {
  window.addEventListener("resize", updateNavigationLayout);
}

document.fonts.ready.then(updateNavigationLayout);
updateNavigationLayout();
