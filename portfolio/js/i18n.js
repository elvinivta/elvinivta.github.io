/**
 * Internationalization (i18n) module for the portfolio website.
 * Stores the selected language and translates shared and dynamic UI text.
 * Language preference is persisted in localStorage.
 */

// Shared navigation and dynamic messages still need JavaScript translations.
export const translations = {
  sv: {
    "nav.home": "Hem",
    "nav.menu": "Meny",
    "nav.primaryLabel": "Huvudnavigation",
    "nav.footerLabel": "Sidfotsnavigation",
    "language.label": "Språk",
    "nav.projects": "Projekt",
    "nav.about": "Om mig",
    "nav.contact": "Kontakt",
    "footer.role": "15-åring med intresse för entreprenörskap och teknik",
    "project.notFoundTitle": "Projektet hittades inte",
    "project.loadError": "Projektet kunde inte laddas",
    "project.notFoundBody": "Länken kan vara felaktig eller så har projektet flyttats.",
    "project.back": "Till alla projekt",
    "project.projectLabel": "Projekt",
    "project.imagePlaceholder": "Bild kommer att läggas till",
    "project.timelinePlaceholder": "Tidslinjen uppdateras när utvecklingen är dokumenterad.",
    "project.statusPlaceholder": "Status ej fastställd",
  },
  en: {
    "nav.home": "Home",
    "nav.menu": "Menu",
    "nav.primaryLabel": "Primary navigation",
    "nav.footerLabel": "Footer navigation",
    "language.label": "Language",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",
    "footer.role": "15-year-old interested in entrepreneurship and technology",
    "project.notFoundTitle": "Project not found",
    "project.loadError": "Could not load project",
    "project.notFoundBody": "The link may be incorrect, or the project may have moved.",
    "project.back": "Back to all projects",
    "project.projectLabel": "Project",
    "project.imagePlaceholder": "Image to be added",
    "project.timelinePlaceholder": "The timeline will be updated as development is documented.",
    "project.statusPlaceholder": "Status not confirmed",
  }
};

/**
 * Get the current language from localStorage, defaulting to Swedish.
 * Returns "en" if stored language is English, otherwise "sv".
 */
export const getLanguage = () => {
  const stored = localStorage.getItem("portfolio-language");
  return stored === "en" ? "en" : "sv";
};

/**
 * Save the selected language to localStorage and update the document's lang attribute.
 * Also re-applies translations to the page.
 * @param {string} language - Either "sv" or "en"
 */
export const setLanguage = (language) => {
  localStorage.setItem("portfolio-language", language);
  document.documentElement.lang = language;
  applyTranslations(language);
};

/**
 * Look up a translation key and return the localized string.
 * Falls back to the key itself if no translation is found.
 * @param {string} key - The translation key (e.g., "nav.home")
 * @param {string} [language] - Optional language code; defaults to current language
 * @returns {string} The translated text
 */
export function translate(key, language = getLanguage()) {
  return translations[language]?.[key] || key;
}

/**
 * Apply translations to the page by updating all elements with data-i18n attributes.
 * Also toggles the "is-active" class on language buttons to reflect the current language.
 * @param {string} [language] - Optional language code; defaults to current language
 */
export function applyTranslations(language = getLanguage()) {
  document.documentElement.lang = language;

  const pageTitle = document.querySelector("title[data-title-sv][data-title-en]");
  if (pageTitle) {
    document.title = language === "en" ? pageTitle.dataset.titleEn : pageTitle.dataset.titleSv;
  }

  // Update shared elements that have data-i18n attributes.
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n, language);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel, language));
  });

  // Highlight the active language button and set aria-pressed
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}
