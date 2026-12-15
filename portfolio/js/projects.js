/**
 * Projects module for the portfolio website.
 * Handles loading project data from projects.json and rendering
 * project cards (on homepage/projects page) and the projects dropdown menu.
 */

import { getLanguage, translate } from "./i18n.js";

// Cache for fetched project data – prevents repeated HTTP requests
let projectsCache = null;

/**
 * Fetch the project data from data/projects.json.
 * Results are cached after the first request.
 * @returns {Promise<Array>} Array of project objects
 * @throws {Error} If the JSON file cannot be loaded
 */
export async function getProjects() {
  if (projectsCache) return projectsCache;

  const response = await fetch("./data/projects.json");
  if (!response.ok) throw new Error("Could not load project data");

  projectsCache = await response.json();
  return projectsCache;
}

/**
 * Render project cards inside a grid element.
 * Called on the homepage and projects page.
 * Clears the grid first, then populates it with one card per project.
 * @param {HTMLElement} mount - The element with data-project-grid attribute
 */
export async function initProjectCards() {
  const mount = document.querySelector("[data-project-grid]");
  if (!mount) return;

  try {
    const projects = await getProjects();
    const language = getLanguage();

    // Clear existing content before rendering
    mount.innerHTML = "";

    projects.forEach((project, index) => {
      // Each article is linked to its project detail page.
      const card = document.createElement("article");
      card.className = "project-card";
      const link = document.createElement("a");
      link.className = "project-card__link";
      link.href = `./project.html?id=${encodeURIComponent(project.id)}`;

      // Visual area: either an image or a number placeholder
      const visual = document.createElement("div");
      visual.className = "project-card__visual";

      if (project.cardImage) {
        const image = document.createElement("img");
        image.src = project.cardImage;
        // Use the translated project name as alt text, fall back to Swedish
        image.alt = project.name[language] || project.name.sv;
        visual.append(image);
      } else {
        const number = document.createElement("span");
        number.className = "project-card__number";
        number.setAttribute("aria-hidden", "true");
        // Pad single-digit numbers with leading zero (e.g., "01", "02")
        number.textContent = String(index + 1).padStart(2, "0");
        visual.append(number);
      }

      // Metadata: status and year
      const meta = document.createElement("div");
      meta.className = "project-card__meta";

      const status = document.createElement("span");
      // Translate status, fall back to placeholder key if missing
      status.textContent = project.status?.[language] || translate("project.statusPlaceholder", language);

      meta.append(status);
      if (/^\d{4}$/.test(project.year || "")) {
        const year = document.createElement("time");
        year.textContent = project.year;
        year.dateTime = project.year;
        meta.append(year);
      }

      // Use h3 beneath the homepage section heading and h2 on the projects page.
      const title = document.createElement(document.body.dataset.page === "projects" ? "h2" : "h3");
      title.textContent = project.name[language] || project.name.sv;

      // Project summary paragraph
      const summary = document.createElement("p");
      summary.className = "project-card__summary";
      summary.textContent = project.summary[language] || project.summary.sv;

      // Assemble the card: visual → metadata → title → summary
      link.append(visual, meta, title, summary);
      card.append(link);
      mount.append(card);
    });
  } catch (error) {
    // Show error message if project data cannot be loaded
    mount.textContent = "Could not load projects.";
  }
}

/**
 * Render the projects dropdown menu inside the header.
 * Lists all projects as clickable links.
 * Called on every page that has a projects menu element.
 * @param {HTMLElement} mount - The element with data-project-menu attribute
 */
export async function initProjectMenu() {
  const mount = document.querySelector("[data-project-menu]");
  if (!mount) return;

  try {
    const projects = await getProjects();
    const language = getLanguage();

    // Clear existing menu items
    mount.innerHTML = "";

    projects.forEach((project) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `./project.html?id=${encodeURIComponent(project.id)}`;
      // Use translated project name, fall back to Swedish
      link.textContent = project.name[language] || project.name.sv;
      item.append(link);
      mount.append(item);
    });

    // Toggle the dropdown menu open/close on button click
    const button = document.querySelector(".projects-menu__button");
    const menu = document.querySelector(".projects-menu");

    if (button && menu) {
      button.onclick = () => {
        const isOpen = menu.classList.toggle("is-open");
        button.setAttribute("aria-expanded", String(isOpen));
      };
    }
  } catch (error) {
    // Show an em-dash if data cannot be loaded
    const item = document.createElement("li");
    item.textContent = "—";
    mount.replaceChildren(item);
  }
}
