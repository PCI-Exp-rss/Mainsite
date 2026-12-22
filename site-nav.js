document.querySelectorAll(".site-menu-dropdown").forEach(menu => {
    const links = menu.querySelector(".site-menu-links");
    if (!links) {
        return;
    }

    menu.addEventListener("toggle", () => {
        if (
            menu.open &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            links.animate(
                [
                    { opacity: 0, transform: "translateY(-6px)" },
                    { opacity: 1, transform: "translateY(0)" }
                ],
                {
                    duration: 180,
                    easing: "ease-out",
                    fill: "both"
                }
            );
        }
    });
});

const pagePath = window.location.pathname;
const isHomePage = pagePath.endsWith("/") || pagePath.endsWith("/index.html");

if (!isHomePage) {
    const homeHref = /\/(repairs|software)\/[^/]+$/i.test(pagePath)
        ? "../index.html"
        : "index.html";
    const controls = document.createElement("aside");
    controls.className = "page-shortcuts";
    controls.setAttribute("aria-label", "Page shortcuts");

    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.className = "round-button";
    backButton.setAttribute("aria-label", "Go back");
    backButton.title = "Go back";
    backButton.innerHTML = '<span class="material-symbol" aria-hidden="true">arrow_back</span>';
    backButton.addEventListener("click", () => {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = homeHref;
        }
    });

    const homeButton = document.createElement("a");
    homeButton.className = "round-button";
    homeButton.href = homeHref;
    homeButton.setAttribute("aria-label", "Go to home");
    homeButton.title = "Go to home";
    homeButton.innerHTML = '<span class="material-symbol" aria-hidden="true">home</span>';

    controls.append(backButton, homeButton);
    const navigationRow = document.createElement("div");
    navigationRow.className = "site-header";
    const siteMenu = document.querySelector(".site-menu");
    siteMenu.parentElement.insertBefore(navigationRow, siteMenu);
    navigationRow.append(controls, siteMenu);
    document.body.classList.add("has-page-shortcuts");
}
