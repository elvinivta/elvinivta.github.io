# Elvin's Portfolio Website

A simple, bilingual (Swedish/English) personal portfolio website for Elvin, a 15-year-old aspiring entrepreneur interested in technology and product development. Built with plain HTML, CSS and vanilla JavaScript — no frameworks, no build tools.

---

## Project structure

Here is the complete folder layout:

```
portfolio/
├─ index.html           ← Homepage
├─ projects.html        ← Projects overview page
├─ project.html         ← Individual project detail page (shared template)
├─ about.html           ← About page
├─ contact.html         ← Contact page
├─ css/
│  ├─ base.css          ← Colors, fonts, and basic layout rules
│  ├─ components.css    ← Reusable UI parts: header, nav, buttons, project cards
│  └─ pages.css         ← Page-specific styling: hero, about, contact, project pages
├─ js/
│  ├─ main.js           ← Entry point: starts the site, injects header/footer, runs other modules
│  ├─ i18n.js           ← Language system: Swedish and English translations
│  ├─ projects.js       ← Loads project data and builds project cards/menus
│  └─ project-page.js   ← Renders a single project's detail page from JSON data
├─ data/
│  └─ projects.json     ← Project information (2 projects so far: AI Chat Assistant, Purchase Manager)
└─ assets/
   ├─ images/           ← Project photos, hero images, placeholders
   └─ icons/            ← Navigation icons, language flags
```

---

## File guide — what each file does

| File | What it does (in plain language) |
|------|----------------------------------|
| `index.html` | The homepage — introduces Elvin, has a hero section and a grid of project cards |
| `projects.html` | A page that lists all projects as cards with images, titles and summaries |
| `project.html` | The template for an individual project page — shows one project's full details |
| `about.html` | Elvin's "About" page — who he is, what he's interested in |
| `contact.html` | Contact page — shows an email link |
| `css/base.css` | Defines the design "look": colors (off-white background, dark green accent, almost-black text), fonts (serif headings + sans-serif body), and default spacing |
| `css/components.css` | Reusable UI pieces: the navigation bar, project cards, the footer, the language switcher |
| `css/pages.css` | Styling for specific pages: the homepage hero, the about section layout, the contact grid, project detail pages |
| `js/main.js` | The startup script: fills the shared header and footer landmarks with navigation and footer content, starts translations, and calls the other JavaScript modules |
| `js/i18n.js` | Remembers the selected language and translates shared navigation and dynamic interface messages. The main copy for each page is written in that page's HTML. |
| `js/projects.js` | Fetches the project data from `projects.json`, and builds the project cards you see on the homepage and projects page |
| `js/project-page.js` | When you click a project card, this script reads the project ID, finds the right project in the data, and builds the full project detail page |
| `data/projects.json` | A simple data file that stores each project's name, summary, status, and the different content sections (text, images, features, etc.) |
| `assets/images/` | Folder for project photos and hero images |
| `assets/icons/` | Folder for small graphics like the menu icon, language flags |

---

## Where to make changes

| What you want to change | File(s) to edit |
|------------------------|-----------------|
| **Homepage text** | Edit the Swedish (`lang="sv"`) and English (`lang="en"`) text directly in `index.html` |
| **Projects, About, or Contact page text** | Edit the matching page's HTML file and update both language versions |
| **Homepage design** | Edit `css/base.css` (colors, fonts, variables) or `css/pages.css` (hero section layout) |
| **Colors and typography** | Edit the CSS variables at the top of `css/base.css` (e.g., `--paper`, `--forest`, `--ink`, `--serif`, `--sans`) |
| **Navigation** | Edit `css/components.css` (nav bar styling) or `js/main.js` (header layout) |
| **Add or edit page translations** | Edit the Swedish and English text side by side in that page's HTML |
| **Shared navigation/footer labels and dynamic messages** | Edit the `sv` and `en` objects inside `js/i18n.js` |
| **Add a new project** | Add a new object to the array in `data/projects.json` (see "How to add a project" below) |
| **Change project page layouts** | Edit `css/pages.css` — the project section styles are defined there |
| **Add images and videos** | Save Elvin's portrait as `assets/images/elvin-portrait.webp` for the home and About pages. For project screenshots, add files to `assets/images/` and use a relative path such as `./assets/images/image-name.jpg` in the section's `src` value in `data/projects.json`. |
| **Change mobile layout** | The CSS already has responsive rules in `css/components.css` and `css/pages.css` for screens narrower than 760px. You can adjust the grid columns, font sizes, or spacing there |
| **Footer text** | Change the `footer.role` entry in `js/i18n.js` (the shared footer is inserted by `main.js`) |

---

## How everything connects — startup sequence

1. The browser loads `index.html` (or any other page).
2. `js/main.js` runs immediately.
3. `main.js` reads `document.body.dataset.page` to know which page is active.
4. Each HTML page contains its own main copy in Swedish and English. CSS shows the version matching the document language.
5. `main.js` fills the shared header and footer. `i18n.js` restores the saved language, updates the document language, and translates shared labels.
6. `main.js` then runs the page-specific module:
   - On **homepage**: `initProjectCards()` loads the project data and builds the project grid.
   - On **projects page**: same thing — builds the grid of all projects.
   - On **project detail page**: `initProjectPage()` reads the `?id=` query parameter from the URL, finds the matching project in `projects.json`, and builds that project's full detail page.
7. If the user clicks a language button, `i18n.js` saves the selection to `localStorage` and updates the document language; CSS reveals the matching HTML copy without reloading.

---

## How to run locally

1. Make sure you are in the `D:\portfolio` folder.
2. Open a PowerShell window in that folder (or open Command Prompt).
3. Start a simple local web server. The easiest way is with Python:

   ```powershell
   python -m http.server
   ```

   This will start a server at `http://127.0.0.1:8000`.

4. Open your web browser and go to `http://127.0.0.1:8000` (or click the link in the terminal).
5. You should see the portfolio homepage. Click around — the language switcher works, project cards load, and project detail pages open.

*Why use a local server?* Modern browsers block `fetch()` (which the JavaScript uses to load the project data) if you just open an HTML file directly (`file:///`). A local server like Python's built-in one avoids that problem.

---

## How to add a project — step by step (no programming knowledge needed)

You can add a new project without touching any code — just edit a data file.

1. Open `D:\portfolio\data\projects.json` in a text editor (Notepad, VS Code, etc.).
2. Scroll to the bottom of the file. You'll see a list of projects enclosed in square brackets `[ ... ]`.
3. Copy one of the existing project blocks (it doesn't matter which), and paste it **after** the last comma, before the closing bracket `]`.
4. Edit the copied block:

   - Change the `"id"` to something unique (e.g., `"my-new-project"`). This is how the site will find your project later.
   - Change `"name"` — this is the project title. You'll see two language versions: `"sv"` and `"en"`.
   - Change `"summary"` — a short description, also with `"sv"` and `"en"`.
   - (Optional) Change `"status"` — e.g., `"Pågående utforskning"` (SV) or `"In exploration"` (EN).
   - (Optional) Add a `"cardImage"` — just the filename of an image placed in `assets/images/`.
   - (Optional) Add a `"heroImage"` — a larger image for the top of the project detail page.

5. Now add the project's content sections. Each section has a `"type"` and a `"content"`. The types you can use are:

   - `"text"` — a block of written text.
   - `"image"` — a single image.
   - `"gallery"` — multiple images in a grid.
   - `"video"` — a single video.
   - `"code"` — a code example.
   - `"features"` — a list of bullet points.
   - `"quote"` — a quoted text block.
   - `"callout"` — a highlighted box.
   - `"links"` — links to external websites.
   - `"timeline"` — a chronological list.

   For each type, the fields you need to fill in are shown in the example blocks below. You can copy the structure and just change the text/names.

6. **Save** the file. The next time you refresh the browser (or go to the projects page), the new project will appear automatically.

### Example: Adding a text-only project

Find the closing `]` of the array and paste a new block before it, like this:

```json
{
  "id": "my-first-project",
  "name": { "sv": "Mitt första projekt", "en": "My First Project" },
  "summary": {
    "sv": "En kort beskrivning av vad projektet handlar om.",
    "en": "A short description of what this project is about."
  },
  "status": { "sv": "Slutfört", "en": "Completed" },
  "year": "2024",
  "cardImage": "",
  "heroImage": "",
  "sections": [
    {
      "type": "text",
      "title": { "sv": "Projektöversikt", "en": "Project overview" },
      "content": {
        "body": {
          "sv": "Här står den text som ska visas på projektets sida. Du kan skriva vad du vill.",
          "en": "Here is the text that will appear on the project page. You can write whatever you like."
        }
      }
    }
  ]
}
```

### Example: Adding a project with an image gallery

```json
{
  "id": "gallery-project",
  "name": { "sv": "Projekt med bildgalleri", "en": "Gallery Project" },
  "summary": {
    "sv": "Ett projekt som visar flera bilder.",
    "en": "A project that shows multiple images."
  },
  "status": { "sv": "Pågående", "en": "In progress" },
  "year": "",
  "cardImage": "gallery-thumb.jpg",   ← filename of a image in assets/images/
  "heroImage": "hero-gallery.jpg",   ← filename of a larger image in assets/images/
  "sections": [
    {
      "type": "gallery",
      "title": { "sv": "Bilder", "en": "Images" },
      "content": {
        "items": [
          {
            "src": "image1.jpg",     ← filename in assets/images/
            "alt": { "sv": "Bild 1", "en": "Image 1" },
            "caption": { "sv": "Första bilden", "en": "First image" }
          },
          {
            "src": "image2.jpg",
            "alt": { "sv": "Bild 2", "en": "Image 2" },
            "caption": { "sv": "Andra bilden", "en": "Second image" }
          }
        ]
      }
    }
  ]
}
```

After saving `projects.json`, refresh the browser. The new project will show up on the **Projects** page, and clicking it will open the detail page built from this data.

---

## Need help?

- If the page looks broken, check the browser's developer console (F12 → Console) for any red error messages.
- If a project doesn't appear, double-check that `projects.json` is valid JSON (no trailing commas, matching brackets).
- If translations don't change, make sure the `data-lang` button you clicked has `data-lang="sv"` or `data-lang="en"`.