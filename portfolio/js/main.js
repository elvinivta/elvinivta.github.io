/**
 * Main entry point for the portfolio website.
 * Responsible for:
 *   - Rendering the header and footer
 *   - Initializing the language system
 *   - Starting project card and menu initialization
 *   - Launching project-page logic when on the project detail page
 */

import { applyTranslations, getLanguage, setLanguage, translate } from "./i18n.js";
import { initProjectCards, initProjectMenu } from "./projects.js";
import { initProjectPage } from "./project-page.js";

/**
 * Render the site header based on the current page.
 * Adds appropriate ARIA labels and active link state.
 */
function renderHeader() {
  const headerMount = document.querySelector("[data-site-header]");
  if (!headerMount) return;

  const currentPage = document.body.dataset.page;

  headerMount.innerHTML = `
    <nav class="nav container" aria-label="Huvudnavigation" data-i18n-aria-label="nav.primaryLabel">
      <a class="brand" href="./index.html" aria-label="Elvin Ivarsson Täljedal">Elvin Ivarsson Täljedal</a>
      <button class="nav__toggle" type="button"
              aria-expanded="false"
              aria-controls="primary-links"
              data-i18n="nav.menu"></button>
      <div class="nav__right" id="primary-links">
        <!-- Main page links, including the project dropdown. -->
        <ul class="nav__links">
          <li>
            <a class="nav__link" href="./index.html"
               ${currentPage === "home" ? 'aria-current="page"' : ""}
               data-i18n="nav.home"></a>
          </li>
          <li class="projects-menu">
            <button class="nav__link projects-menu__button"
                    type="button"
                    aria-expanded="false"
                    aria-controls="project-links"
                    data-i18n="nav.projects"></button>
            <ul class="projects-menu__panel" id="project-links" data-project-menu></ul>
          </li>
          <li>
            <a class="nav__link" href="./about.html"
               ${currentPage === "about" ? 'aria-current="page"' : ""}
               data-i18n="nav.about"></a>
          </li>
          <li>
            <a class="nav__link" href="./contact.html"
               ${currentPage === "contact" ? 'aria-current="page"' : ""}
               data-i18n="nav.contact"></a>
          </li>
        </ul>

        <!-- Language buttons switch all translated page content. -->
        <div class="language-switcher" role="group" aria-label="Språk" data-i18n-aria-label="language.label">
          <button type="button" lang="sv" aria-label="Svenska" data-lang="sv">SV</button>
          <span aria-hidden="true">/</span>
          <button type="button" lang="en" aria-label="English" data-lang="en">EN</button>
        </div>
      </div>
    </nav>
  `;

  // Mobile menu toggle
  const toggle = headerMount.querySelector(".nav__toggle");
  const navPanel = headerMount.querySelector(".nav__right");

  if (toggle && navPanel) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      navPanel.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });
  }

  headerMount.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const openProjectsMenu = headerMount.querySelector(".projects-menu.is-open");
    if (openProjectsMenu) {
      openProjectsMenu.classList.remove("is-open");
      openProjectsMenu.querySelector(".projects-menu__button")?.setAttribute("aria-expanded", "false");
      openProjectsMenu.querySelector(".projects-menu__button")?.focus();
    }

    if (navPanel?.classList.contains("is-open")) {
      navPanel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      toggle.focus();
    }
  });

  // Language button click handlers
  const langButtons = headerMount.querySelectorAll("[data-lang]");
  langButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;
      setLanguage(language);
      navPanel?.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
      initProjectCards();
      initProjectMenu();
      if (currentPage === "project") {
        initProjectPage();
      }
    });
  });
}

/**
 * Render the site footer.
 * Contains the brand, role description, and navigation links.
 */
function renderFooter() {
  const footerMount = document.querySelector("[data-site-footer]");
  if (!footerMount) return;

  footerMount.innerHTML = `
    <div class="container footer-inner">
      <!-- Portfolio name and short description. -->
      <div>
        <a class="brand" href="./index.html">Elvin Ivarsson Täljedal</a>
        <p data-i18n="footer.role"></p>
      </div>

      <!-- Links to other main pages. -->
      <nav class="footer-links" aria-label="Sidfotsnavigation" data-i18n-aria-label="nav.footerLabel">
        <a href="./projects.html" data-i18n="nav.projects"></a>
        <a href="./contact.html" data-i18n="nav.contact"></a>
      </nav>
    </div>
  `;
}

/**
 * Reveal local images only after they load, leaving their designed fallback visible otherwise.
 */
function initImageFrames() {
  const markImageLoaded = (image) => {
    if (image instanceof HTMLImageElement && image.naturalWidth > 0) {
      image.closest("[data-image-frame]")?.classList.add("has-image");
    }
  };

  document.addEventListener("load", (event) => markImageLoaded(event.target), true);
  document.querySelectorAll("[data-image-frame] img").forEach(markImageLoaded);
}

/**
 * Bootstrap the application:
 *   1. Render header and footer
 *   2. Apply translations for the user's saved language
 *   3. Initialize project cards (on homepage and projects page)
 *   4. Initialize the projects dropdown menu
 *   5. Keep image fallbacks visible until their photos load
 *   6. On project detail page, load the specific project
 */

initImageFrames();
renderHeader();
renderFooter();
applyTranslations(getLanguage());

// Initialize project cards only if the page has a project grid element
const projectGridElements = document.querySelectorAll("[data-project-grid]");
if (projectGridElements.length > 0) {
  initProjectCards();
}
initProjectMenu();

// On the project detail page, initialize the project content
if (document.body.dataset.page === "project") {
  initProjectPage();
}
