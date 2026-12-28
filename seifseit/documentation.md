# Seifseit Website — Documentation

Descriptive overview of the Hugo static site in this repository: what it consists of, which Hugo features and third-party components it uses, what custom implementations exist, and how the custom code relates to the theme.

---

## 1. Overview

This is the personal website of **Dr. Jan Seifert** (seifseit.de), a UX design lead, organisational and behavioural designer. It is a **bilingual (German/English) static website** built with [Hugo](https://gohugo.io/) and deployed via **FTP** upload to a web server.

The site presents:

- **Projects** (`project`) — software and design projects with details, categories, and a "discontinued" flag
- **Writings** (`writing`) — articles/essays, some as PDF downloads, some linking to Medium, with categories, tags, and language taxonomy
- **Publications** (`pub`) — academic publications rendered from a BibTeX-like JSON data file
- **Static pages** — about, contact, imprint, service, author page
- **Home page** — composed from configurable sections (banner, about, portfolio, service) driven by front matter

---

## 2. Technology Stack

| Component | Technology |
|---|---|
| Static site generator | Hugo (Extended, min. v0.89.0 per config) |
| Theme | `airspace-hugo-1.1.0` (Themefisher, vendored in `themes/`) |
| CSS | SCSS compiled via Hugo Pipes (`toCSS`), Bootstrap 4 + custom overrides |
| JS | jQuery, Bootstrap, Slick, Magnific Popup, Shuffle, Google Maps (all vendored in theme `static/plugins/`) |
| Analytics | counter.dev (privacy-friendly, optional) |
| Deployment | FTP upload of the `public/` directory to a web server (likely Apache, given the `.htaccess` output) |
| CMS tooling | Front Matter for VS Code (`.frontmatter/`, `frontmatter.json`) |
| Local dev | `run.bat` / `build.bat` wrap a local Hugo binary in `..\bin\` |

---

## 3. Directory Structure

```
seifseit/
├── archetypes/               # Content templates (default.md)
├── assets/                   # Site-level assets processed by Hugo Pipes
│   ├── js/custom.js          # Custom JavaScript (currently empty)
│   └── scss/
│       ├── custom.scss       # Custom SCSS overrides (imported after theme style.scss)
│       ├── fontinclude.scss  # Font imports
│       ├── _variables.scss   # Custom variables
│       └── templates/        # Template-specific SCSS partials
├── config/
│   ├── _default/config.toml  # Main site configuration (i18n, params, taxonomies, output formats)
│   └── development/server.toml # Dev-server redirects (404 handling)
├── content/
│   ├── english/              # English content (contentDir for [languages.en])
│   │   ├── writing/          # Articles (type: writing)
│   │   ├── project/          # Projects
│   │   ├── publications/     # Publication index page
│   │   ├── author/           # Author page(s)
│   │   └── ...               # Static pages (about, contact, imprint, ...)
│   └── german/               # German content (contentDir for [languages.de])
├── data/
│   ├── imagerefs.json        # Image reference/credit data for the imageref shortcode
│   └── pubs/papers.json      # Publications dataset (BibTeX-like entries)
├── i18n/
│   ├── de.toml               # German translations
│   └── en.toml               # English translations
├── layouts/                  # Site-level template overrides (take precedence over theme)
│   ├── _default/
│   │   ├── baseof.html       # Base layout (overrides theme, nearly identical)
│   │   ├── about.html        # About page layout
│   │   └── _markup/render-image.html  # Custom image render hook (adds <figure>/<figcaption>)
│   ├── partials/             # Header, footer, head, sidebar, widgets
│   ├── shortcodes/           # Custom shortcodes (see section 6)
│   ├── writing/              # list.html + single.html for articles
│   ├── project/              # list.html + single.html for projects
│   ├── pub/                  # list.html for publications
│   ├── 404.html              # Custom 404 page
│   ├── index.humanstxt.txt   # humans.txt output template
│   └── index.htaccess        # .htaccess output template
├── static/                   # Static files copied verbatim (images, fonts, downloads)
├── themes/airspace-hugo-1.1.0/  # Vendored theme (layouts, assets, static plugins)
├── .frontmatter/             # Front Matter CMS config (templates, database)
├── frontmatter.json          # Front Matter for VS Code workspace config
├── netlify.toml              #Leftover from theme — not used (FTP deployment)
├── build.bat / run.bat       # Local build/server scripts
```

---

## 4. Hugo Features Used

| Feature | Where / How |
|---|---|
| **Multilingual sites** | `[languages.en]` and `[languages.de]` in `config.toml`; separate `content/english` and `content/german` directories; language switcher in `partials/header.html` |
| **Taxonomies** | `categories`, `tags`, `languages` defined in `[taxonomies]`; used for writing filtering and sidebar widgets |
| **Custom output formats** | `humanstxt` and `htaccess` output formats for the home page (`[outputs]` / `[outputFormats]` in `config.toml`) |
| **Hugo Pipes** | SCSS compiled with `toCSS` and concatenated (`resources.Concat`) with custom SCSS; JS concatenated and minified; counter.dev script processed with `resources.ExecuteAsTemplate` |
| **Shortcodes** | Custom shortcodes in `layouts/shortcodes/` (see section 6) |
| **Render hooks** | `layouts/_default/_markup/render-image.html` customises image rendering to wrap images in `<figure>` with captions |
| **Data files** | `data/pubs/papers.json` and `data/imagerefs.json` accessed via `site.Data` |
| **Menus** | Main menu defined per language in `config.toml`; leaf entries defined in content front matter |
| **Pagination** | `.Paginate` in `layouts/writing/list.html` with custom pagination UI |
| **i18n** | `i18n/de.toml` and `i18n/en.toml`; `i18n` template function throughout layouts |
| **Front matter parameters** | Extensive use of custom params (`information`, `abstract`, `download`, `mediumlink`, `discontinued`, `languages`, `bg_image`, home-page sections like `banner`, `about`, `portfolio`) |
| **OpenGraph / Twitter Cards** | Dynamic meta tags in `partials/head.html` using `imageConfig` |
| **Raw HTML in Markdown** | `markup.goldmark.renderer.unsafe = true` |

---

## 5. Theme vs. Custom Code

The site uses the **Airspace Hugo theme** (vendored, not installed via modules) as its base, but overrides large parts of it:

### What comes from the theme

- Base HTML skeleton (`layouts/_default/baseof.html` — the site's version is nearly identical)
- Default layouts for pages the site doesn't customise (`single.html`, `list.html`, `contact.html`, `service.html`, `taxonomy.html`, `author/single.html`, etc.)
- SCSS framework (`assets/scss/style.scss` and all `templates/*.scss` partials)
- JS plugins and CSS plugins (Bootstrap, jQuery, Ionicons, Slick, Magnific Popup, Shuffle) in `static/plugins/`
- Home page layout (`layouts/index.html`) — **not overridden**, driven entirely by front matter in `content/<lang>/_index.md`
- Widget area mechanism (`partials/widgets/widget_area.html`) that iterates over widget names configured in `params.widgets`

### What the site overrides or adds

| Layer | Location | Purpose |
|---|---|---|
| Base layout | `layouts/_default/baseof.html` | Identical to theme; kept as an anchor point |
| Head partial | `layouts/partials/head.html` | Adds counter.dev analytics, concatenates theme + custom SCSS |
| Header partial | `layouts/partials/header.html` | Adds language switcher dropdown |
| Footer partial | `layouts/partials/footer.html` | Concatenates theme + custom JS; cookie consent block |
| Home page sections | driven by `content/<lang>/_index.md` front matter | The theme's `index.html` reads `banner`, `about`, `portfolio`, `service`, `funfacts` params |
| Writing layouts | `layouts/writing/list.html`, `single.html` | Custom list with pagination, sidebar, abstract handling, language hints, download/Medium buttons |
| Project layouts | `layouts/project/list.html`, `single.html` | Filterable portfolio grid (Shuffle.js) with discontinued section |
| Publications layout | `layouts/pub/list.html` | Renders JSON publication data with type filtering and tooltips |
| Sidebar widgets | `layouts/partials/widgets/` | Custom widgets: `taxonomy_category`, `taxonomy_tags`, `taxonomy_languages`, `recent_writings`, `article_button` |
| 404 page | `layouts/404.html` | Fully custom design with client-side language detection |
| SCSS overrides | `assets/scss/custom.scss` | Concatenated after theme `style.scss`; overrides lists, buttons, icons, publication styles, language selector |

**Key mechanism:** Hugo template lookup precedence — files in the site's `layouts/` directory override same-named files in `themes/airspace-hugo-1.1.0/layouts/`. The site keeps the theme's `index.html`, `baseof.html`, `head.html` (partially), and default layouts, while replacing the content-type-specific layouts (`writing`, `project`, `pub`) and partials (`header`, `footer`, widgets) with custom versions.

---

## 6. Custom Implementations

### 6.1 Shortcodes (`layouts/shortcodes/`)

| Shortcode | Purpose |
|---|---|
| `imageref` | Reads `data/imagerefs.json` and renders a list of image credits ("Image title" by Author, linked). Usage: `{{< imageref tag="images" by="von" >}}` |
| `cloakedcontactmail` | Obfuscates the contact email address by splitting it into reversed `data-user` / `data-domain` attributes (spam protection) |
| `param` | Reads a value from `[params]` in the config file by dotted path. Usage: `{{< param "firstyearinux" >}}` |
| `yearsinux` | Computes the number of years since `params.firstyearinux` (site launch year) |

### 6.2 Custom widgets (`layouts/partials/widgets/`)

- **`article_button.html`** — renders download button (`params.download`) and/or Medium link button (`params.mediumlink`) for writing pages
- **`recent_writings.html`** — lists the 4 most recent writing pages
- **`taxonomy_category.html`** — category list sorted by count, with "clear filter" link when on a category term page
- **`taxonomy_tags.html`** — tag list sorted by count, with selection highlight
- **`taxonomy_languages.html`** — language taxonomy list (used for the "available in …" filter on writings)

Widgets are composed into sidebars via the theme's `widget_area` partial, driven by `params.widgets.sidebar` and `params.widgets.writingssidebar` in `config.toml`.

### 6.3 Custom output formats

- **`.htaccess`** (`layouts/index.htaccess`) — generates an Apache `.htaccess` file with charset, gzip, and spam-bot blocking rules
- **`humans.txt`** (`layouts/index.humanstxt.txt`) — generates a `humans.txt` file from site params and author data

### 6.4 Render hook

- **`render-image.html`** — wraps Markdown images in `<figure>` with `<figcaption>` when the image has a title

### 6.5 Data-driven publications

`layouts/pub/list.html` renders the entire publications list from `data/pubs/papers.json`. Each entry has a `bibtextype` (Article, Conference, Book, Misc, MastersThesis, Incollection, InProceedings) that determines the rendered citation format, plus a `howpublished` field used for filtering (Paper, Talk, Poster, Book, Contribution) with custom Ionicons bullet styles per type.

### 6.6 Writing list logic

`layouts/writing/list.html` contains custom logic that:

- Detects whether the current section is a "blog-like" section (writing, writings, blog, languages, categories, tags, news) and renders the full list view with sidebar; otherwise falls back to `.Render "default"`
- Shows the section's intro content only on page 1
- Renders author names with a link to the author page for "Jan Seifert"
- Combines `abstract` + content, truncates to 320 chars for the excerpt
- Shows a language-availability hint when a writing exists in other languages only
- Implements a custom paginated page-number UI

### 6.7 Custom 404 page

`layouts/404.html` replaces the theme's 404 with a custom design: globe logo, German static text, "back" button, home link, LinkedIn follow link, and a client-side script that swaps message/button text based on `navigator.language`.

### 6.8 Front Matter CMS integration

- `frontmatter.json` configures Front Matter for VS Code with content folders
- `.frontmatter/templates/` contains content templates (`article.md`, `writing.md`)
- `.frontmatter/database/` contains media and taxonomy databases for the CMS

---

## 7. Content Types & Front Matter

### Writing (`content/<lang>/writing/*.md`)

| Field | Purpose |
|---|---|
| `title`, `date`, `author`, `description`, `draft` | Standard front matter |
| `type: writing` | Forces the `writing` layout lookup |
| `image`, `bg_image` | Header/list images |
| `categories`, `tags`, `languages` | Taxonomies (languages is a taxonomy, not the content language) |
| `information` | List of `label`/`info` pairs shown in the details sidebar |
| `download` | Path to PDF; triggers download button |
| `mediumlink` | Medium article slug; triggers "read on Medium" button |
| `abstract` | Markdown abstract shown before content and used in excerpts |

### Project (`content/<lang>/project/*.md`)

| Field | Purpose |
|---|---|
| `title`, `description`, `draft` | Standard front matter |
| `discontinued` | If `true`, shown in the "Discontinued Projects" section instead of the main grid |
| `image`, `bg_image` | Images |
| `category` | Filter category for the portfolio grid |
| `information` | Label/info pairs shown in the project details sidebar |

### Home page (`content/<lang>/_index.md`)

Drives the theme's `index.html` through section params: `banner`, `about`, `portfolio`, `service`, `funfacts`, `testimonial_slider`, `cta`. Each section has an `enable` flag.

### Publications

Not content files — the list page (`content/<lang>/publications/_index.md`) uses the `pub/list.html` layout which reads `data/pubs/papers.json`.

---

## 8. Internationalization

- Two languages: German (`de`, default, weight 1) and English (`en`, weight 2)
- Separate content directories: `content/german/` and `content/english/`
- UI strings in `i18n/de.toml` and `i18n/en.toml`
- Language switcher in the header uses `.Page.AllTranslations`
- The `languages` **taxonomy** (distinct from content language) tracks which languages a writing is available in, displayed in the writing details and filterable via `taxonomy_languages` widget

---

## 9. Build & Deployment

- **Local development:** `run.bat` → `..\bin\hugo server`; `build.bat` → `..\bin\hugo` (builds to `public/`)
- **Deployment:** Build with `hugo --minify --gc` (or `build.bat`), then upload the contents of `public/` via FTP to the web server
- **Server configuration:** The generated `.htaccess` file (`layouts/index.htaccess`) provides Apache configuration: charset, gzip compression, and spam-bot blocking. This is uploaded along with the site.
- **Note:** `netlify.toml` is a leftover from the theme and is not used.

---

## 10. Architecture Rationale

1. **Theme as foundation, site as override layer.** The Airspace theme provides the visual design system (SCSS), JS plugins, and generic layouts. The site overrides only what differs: content-type layouts, partials, widgets, and adds custom SCSS concatenated after the theme stylesheet. This keeps the site maintainable while allowing deep customisation.

2. **Front matter-driven home page.** The home page has no custom layout — it reuses the theme's `index.html`, which reads section configuration from the `_index.md` front matter. This lets the site owner enable/disable and configure home page sections without touching templates.

3. **Taxonomy-based organisation.** Instead of custom grouping, the site uses Hugo's built-in taxonomies (`categories`, `tags`, `languages`) for filtering writings, with custom widget partials rendering the filter UIs.

4. **Data files for structured content.** Publications and image credits live in `data/` JSON files rather than content pages, because they are structured datasets rendered by a single layout/shortcode rather than individual pages.

5. **Custom output formats** for `.htaccess` and `humans.txt` demonstrate using Hugo's output format system for non-HTML artifacts from the home page template.

6. **Bilingual with taxonomy-tracked translations.** Content languages are handled by Hugo's multilingual support, while a separate `languages` taxonomy tracks translation availability at the article level (some articles exist only in one language).
