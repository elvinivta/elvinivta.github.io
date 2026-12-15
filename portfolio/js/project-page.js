/**
 * Project page module for the portfolio website.
 * Renders an individual project's detail page from JSON data,
 * supporting multiple content section types (text, image, gallery, etc.).
 */

import { getLanguage, translate } from "./i18n.js";
import { getProjects } from "./projects.js";

/**
 * Helper: resolve translated text from a possibly-bilingual value.
 * Accepts a string directly, or an object with {sv, en} keys.
 * Falls back to Swedish if the requested language key is missing.
 * @param {string|object} value - A string or {sv: string, en: string}
 * @param {string} language - The current language code ("sv" or "en")
 * @returns {string} The resolved text
 */
function text(value, language) {
  if (typeof value === "string") return value;
  // Handle bilingual object: { sv: "...", en: "..." }
  return value?.[language] || value?.sv || "";
}

/**
 * Create an <h2> heading for a project section and append it to the mount element.
 * @param {HTMLElement} mount - The parent element to append the heading to
 * @param {string} title - The section title (may be bilingual object)
 * @param {string} language - Current language code
 */
function appendSectionHeading(mount, title, language) {
  const heading = document.createElement("h2");
  heading.textContent = text(title, language) || "";
  mount.append(heading);
}

/**
 * Render a single project section (with heading + content body).
 * Supports all section types: text, image, gallery, video, code, features,
 * quote, callout, links, timeline.
 * @param {object} section - Section config from projects.json
 * @param {string} language - Current language code
 * @returns {HTMLElement} The complete section wrapper (<section class="project-section">)
 */
function renderSection(section, language) {
  const wrapper = document.createElement("section");
  wrapper.className = "project-section";

  // Section title (h2)
  const sectionTitle = text(section.title, language);
  appendSectionHeading(wrapper, sectionTitle, language);

  // Content body div
  const body = document.createElement("div");
  body.className = "project-section__body";
  const content = section.content || {};

  switch (section.type) {
    case "text": {
      const paragraphs = text(content.body, language).split("\n\n");
      paragraphs.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        body.append(p);
      });
      // Show placeholder if no text was provided
      if (!text(content.body, language)) {
        const p = document.createElement("p");
        p.className = "placeholder-label";
        p.textContent = "Placeholder — content to be added";
        body.append(p);
      }
      break;
    }

    case "image": {
      const figure = document.createElement("figure");
      figure.className = "project-image-frame";
      figure.setAttribute("data-image-frame", "");

      const fallback = document.createElement("span");
      fallback.className = "project-image-fallback";
      fallback.setAttribute("aria-hidden", "true");
      fallback.textContent = "01";

      const image = document.createElement("img");
      image.className = content.src ? "project-image" : "project-image-placeholder";
      if (content.src) image.src = content.src;
      image.alt = text(content.alt, language) || translate("project.imagePlaceholder", language);
      figure.append(fallback, image);

      if (content.caption) {
        const caption = document.createElement("figcaption");
        caption.textContent = text(content.caption, language);
        figure.append(caption);
      }

      body.append(figure);
      break;
    }

    case "gallery": {
      const gallery = document.createElement("div");
      gallery.className = "project-gallery";

      (content.items || []).forEach((item, index) => {
        const figure = document.createElement("figure");
        figure.setAttribute("data-image-frame", "");

        const visual = document.createElement("div");
        visual.className = "project-gallery__visual";

        const fallback = document.createElement("span");
        fallback.className = "project-image-fallback";
        fallback.setAttribute("aria-hidden", "true");
        fallback.textContent = String(index + 1).padStart(2, "0");

        const image = document.createElement("img");
        image.className = item.src ? "project-image" : "project-image-placeholder";
        if (item.src) image.src = item.src;
        image.alt = text(item.alt, language) || translate("project.imagePlaceholder", language);
        visual.append(fallback, image);
        figure.append(visual);

        const caption = document.createElement("figcaption");
        caption.textContent = text(item.caption, language);
        figure.append(caption);

        gallery.append(figure);
      });

      // Show placeholder if gallery has no items
      if (!(content.items || []).length) {
        const p = document.createElement("p");
        p.textContent = "Placeholder — images will be added";
        gallery.append(p);
      }

      body.append(gallery);
      break;
    }

    case "video": {
      if (content.src) {
        const video = document.createElement("video");
        video.className = "project-video";
        video.controls = true;
        video.src = content.src;
        body.append(video);
      } else {
        const placeholder = document.createElement("div");
        placeholder.className = "project-image-placeholder";
        placeholder.textContent = "Video placeholder";
        body.append(placeholder);
      }
      break;
    }

    case "code": {
      const pre = document.createElement("pre");
      pre.className = "project-code";
      const code = document.createElement("code");
      code.textContent = content.code || "// Placeholder — code example to be added";
      pre.append(code);
      body.append(pre);
      break;
    }

    case "features": {
      const list = document.createElement("ul");
      list.className = "feature-list";

      (content.items || []).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = text(item, language);
        list.append(li);
      });

      // Show placeholder if no features defined
      if (!(content.items || []).length) {
        const li = document.createElement("li");
        li.textContent = "Placeholder — features to be confirmed";
        list.append(li);
      }

      body.append(list);
      break;
    }

    case "quote": {
      const quote = document.createElement("blockquote");
      quote.className = "project-quote";
      quote.textContent = text(content.text, language) || "Quote placeholder";
      body.append(quote);
      break;
    }

    case "callout": {
      const callout = document.createElement("div");
      callout.className = "project-callout";
      callout.textContent = text(content.text, language) || "Placeholder — important note";
      body.append(callout);
      break;
    }

    case "links": {
      const list = document.createElement("ul");
      list.className = "external-list";

      (content.items || []).forEach((item) => {
        if (!item.url) return;

        // Validate that the URL uses http: or https: protocol
        try {
          const url = new URL(item.url, window.location.href);
          if (!["http:", "https:"].includes(url.protocol)) return;
        } catch {
          return;
        }

        const itemElement = document.createElement("li");
        const link = document.createElement("a");
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const label = document.createElement("span");
        label.textContent = text(item.label, language);

        const arrow = document.createElement("span");
        arrow.textContent = "↗";
        arrow.setAttribute("aria-hidden", "true");

        link.append(label, arrow);
        itemElement.append(link);
        list.append(itemElement);
      });

      // Show placeholder if no valid links found
      if (!list.children.length) {
        const item = document.createElement("li");
        const p = document.createElement("p");
        p.className = "placeholder-label";
        p.textContent = "External links will be added";
        item.append(p);
        list.append(item);
      }

      body.append(list);
      break;
    }

    case "timeline": {
      const timeline = document.createElement("ol");
      timeline.className = "timeline";

      (content.items || []).forEach((item) => {
        const row = document.createElement("li");
        row.className = "timeline-item";

        const dateText = item.date || "TBD";
        const parsedDate = new Date(`${dateText}T00:00:00Z`);
        const isYear = /^\d{4}$/.test(dateText);
        const isFullDate = /^\d{4}-\d{2}-\d{2}$/.test(dateText)
          && !Number.isNaN(parsedDate.getTime())
          && parsedDate.toISOString().slice(0, 10) === dateText;
        const date = document.createElement(isYear || isFullDate ? "time" : "span");
        date.className = "timeline-item__date";
        date.textContent = dateText;
        if (isYear || isFullDate) date.dateTime = dateText;

        const description = document.createElement("p");
        description.textContent = text(item.description, language);

        row.append(date, description);
        timeline.append(row);
      });

      // Show placeholder if no timeline items defined
      if (!(content.items || []).length) {
        const item = document.createElement("li");
        const p = document.createElement("p");
        p.textContent = translate("project.timelinePlaceholder", language);
        item.append(p);
        timeline.append(item);
      }

      body.append(timeline);
      break;
    }
  }

  // Assemble: wrapper > heading + body
  wrapper.append(body);
  return wrapper;
}

/**
 * Initialize the project detail page.
 * Reads the project ID from the URL query parameter (?id=...),
 * finds the matching project in projects.json, and builds the full page.
 *
 * Steps:
 *   1. Get the current language and project ID from the URL
 *   2. Fetch all projects from projects.json
 *   3. If project not found → show 404 message
 *   4. If found → set document title, render hero section,
 *      then render all project sections
 */
export async function initProjectPage() {
  const mount = document.querySelector("#project-content");
  if (!mount) return;

  const language = getLanguage();
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = urlParams.get("id");

  try {
    const projects = await getProjects();
    const project = projects.find((item) => item.id === projectId);

    if (!project) {
      // Show "project not found" state
      document.title = `${translate("project.notFoundTitle", language)} — Elvin`;
      mount.innerHTML = `
        <section class="project-not-found">
          <div class="container">
            <!-- Explain why this page has no project details and link back. -->
            <p class="eyebrow">404</p>
            <h1>${translate("project.notFoundTitle", language)}</h1>
            <p>${translate("project.notFoundBody", language)}</p>
            <a class="text-link" href="./projects.html">${translate("project.back", language)}</a>
          </div>
        </section>
      `;
      return;
    }

    // Set the page title: "Project Name — Elvin"
    document.title = `${text(project.name, language)} — Elvin`;

    // Clear the content area
    mount.innerHTML = "";

    // --- Render Hero section (project name + summary + hero image) ---
    const hero = document.createElement("section");
    hero.className = "project-hero";
    hero.innerHTML = `
      <div class="container">
        <!-- Project name and short description. -->
        <div class="project-hero__top">
          <div>
            <p class="eyebrow project-hero__eyebrow">Project</p>
            <h1></h1>
            <p class="project-hero__meta"></p>
          </div>
          <p class="project-hero__summary"></p>
        </div>

        <!-- Project image or the existing visual placeholder. -->
        <div class="project-hero__visual"></div>
      </div>
    `;

    // Project name as main heading
    hero.querySelector("h1").textContent = text(project.name, language);

    // Project status appears with its title so visitors can see what is in progress.
    hero.querySelector(".project-hero__eyebrow").textContent = translate("project.projectLabel", language);
    hero.querySelector(".project-hero__meta").textContent = project.status?.[language]
      || translate("project.statusPlaceholder", language);

    // Project summary paragraph
    hero.querySelector(".project-hero__summary").textContent = text(project.summary, language);

    // Hero visual: hero image or placeholder
    const visual = hero.querySelector(".project-hero__visual");
    visual.setAttribute("data-image-frame", "");

    const placeholder = document.createElement("span");
    placeholder.className = "project-hero__placeholder";
    placeholder.setAttribute("aria-hidden", "true");
    placeholder.textContent = "01";
    visual.append(placeholder);

    if (project.heroImage) {
      const image = document.createElement("img");
      image.src = project.heroImage;
      image.alt = text(project.name, language);
      visual.append(image);
    }

    mount.append(hero);

    // --- Render all project content sections ---
    const sectionsWrapper = document.createElement("div");
    sectionsWrapper.className = "project-sections";

    const container = document.createElement("div");
    container.className = "container";

    // Render each section from the project's "sections" array
    (project.sections || []).forEach((section) => {
      container.append(renderSection(section, language));
    });

    sectionsWrapper.append(container);
    mount.append(sectionsWrapper);

  } catch (error) {
    // Show error state if something went wrong loading the data
    document.title = `${translate("project.loadError", language)} — Elvin`;
    mount.innerHTML = `
      <section class="project-not-found">
        <div class="container">
          <h1>${translate("project.loadError", language)}</h1>
        </div>
      </section>
    `;
  }
}
