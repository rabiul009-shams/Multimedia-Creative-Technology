# Multimedia & Creative Technology — DIU (student project)

An independent, responsive department website concept about **Daffodil International University (DIU)'s Department of Multimedia & Creative Technology (MCT)**. This is **not** the university's official website, and it is not endorsed or operated by DIU.

**Created:** 10 December 2026 · **Technology:** HTML5, CSS3, vanilla ES modules, local JSON, original SVG artwork, optional Lucide icons and Google Fonts with system fallbacks. No build step.

## Quick start

1. Download the ZIP and extract it.
2. Open a terminal inside `Multimedia-Creative-Technology-DIU`.
3. Run `python -m http.server 8000` (Python 3 required).
4. Visit `http://localhost:8000/index.html`.

**Do not** double-click `index.html` using `file://`—the site's product-style data modules use `fetch()` and require an HTTP server.

### GitHub Pages

Create a new repository, upload **the files inside** this project folder to the branch root, then choose **Settings → Pages → Deploy from a branch → main → /(root) → Save**. The site uses *relative paths*, so it also works from a `username.github.io/repository-name/` project URL. The `.nojekyll` marker is included.

## Pages

- `index.html`: editorial homepage
- `about.html`: department overview and leadership
- `academics.html`: programme details
- `courses.html`: verified examples from Fall 2025 **course offer** with searchable filters
- `faculty.html`: eleven verified faculty names, with DIU-linked portraits and initials fallback
- `labs.html`: seven published facilities with official gallery photographs and graceful fallbacks
- `projects.html`: **fictional concept** student-work showcase, six filterable items
- `research.html`: thematic creative-technology areas, not published DIU research claims
- `news.html`: selected DIU-published events
- `notices.html`: dated **historical snapshot** of official Fall 2026 notices
- `admissions.html`: dated published programme facts and link to real DIU admissions
- `resources.html`: verified external DIU resource links
- `contact.html`: contact info + **demo validation-only** contact form, no delivery
- `sources.html`: research links, caveats and art attribution

## Interactive features

Responsive mobile navigation; keyboard-operated site search with focus trap; persistent light/dark theme (localStorage guarded with error handling); faculty search; project category filters; course search + semester/area filters (URL parameters); notice search/category filter; demo contact form with native HTML form validation. Data is stored as separate JSON files in `assets/data`.

## Source and accuracy policy

Official links and methodology are listed on `sources.html` and `SOURCES.md`.

**Important:** The 22 course entries are examples from the **Fall 2025** DIU MCT course offer (the page is not an up-to-date complete curriculum). They represent course offerings for batches in that term. Do not mistake the semester group labels for a current full degree sequence. For Fall 2026 offers, use the live official course-offer link provided.

The official MCT degree page showed 12 semesters, 147 credits and a published sample cost of ৳744,150 when checked; these may change. The website uses official DIU lab-gallery and faculty portrait links plus CC0-licensed DIU campus photographs. When remote images are unavailable, locally authored SVG fallbacks appear. Showcase concepts are fictional and their representative lab photos are not actual project evidence. We do not imply DIU endorsement, alumni identity, a partnership or an academic guarantee.

## Folder layout

```text
Multimedia-Creative-Technology-DIU/
├── index.html, about.html, ... (14 pages)
├── assets/
│   ├── css/style.css
│   ├── js/main.js, ui.js
│   ├── data/courses.json, faculty.json, labs.json, notices.json, projects.json
│   └── images/ (original SVG illustrations and logo)
├── tests/browser_smoke.py
├── SOURCES.md
├── WORDPRESS_MIGRATION_GUIDE.md
├── README.md
└── .nojekyll
```

## Test and environment note

Run `node --check assets/js/main.js` and `node --check assets/js/ui.js`. JSON and HTML relative links are validated during packaging. Localhost access from the hosted browser was blocked in this execution environment. We additionally ran an **inline browser DOM test** against all 14 pages with bundled mock JSON and local CSS/JS, validating content generation, filters, search, menu, contact-form demo validation, and mobile overflow. This is a functional fallback test and **not an end-to-end test of the live GitHub Pages site or remote image loading**. The network-based browser smoke script remains available for local machines: `python tests/browser_smoke.py`.

## Customizing

Edit wording in `assets/js/main.js`, branding in `assets/css/style.css`, and course/faculty/lab/notice/project entries in `assets/data/*.json`. Do not replace source-verified data with unverified entries. All external source links open in a separate tab; they may change.

## Color refresh (DIU-inspired)
The interface uses a DIU-inspired blue (#034EA2), deep navy (#073A76), green (#159B60), and clean white visual palette. This is an independent student project, not an official DIU property. Original project layout and interactivity are preserved.

## University design refresh (December 2026)

Institutional academic presentation: formal header, programme cards, faculty/lab links and notices, campus photography with a full blue fallback. The illustration-based demo is replaced on the home page; other pages retain their data and interactive filters. CSS overrides are in `assets/css/university.css`. Campus photo should be licensed/attributed and bundled locally when permission permits.


## Final QA revision (11 December 2026)

- Restored a missing notice-row renderer that prevented the homepage from initializing.
- Declared the Course Explorer data array explicitly so ES modules can render the page without a ReferenceError.
- Restored the homepage admission/contact call-to-action without relying on a missing function.
- Fixed mobile header horizontal overflow and a menu click bubbling issue.
- Added local SVG icon fallback for environments where the remote Lucide icon script cannot load.
- Added remote-image failure fallback handlers; portraits fall back to initials.
- Expanded the listed teaching roster to 11 public directory entries (including a lecturer on study leave).
- Increased contrast in the semester/credit/lab stat bar and refreshed cache versions.
- Verified all 14 pages with isolated in-browser DOM simulation; search/filter interactions passed. See `QA_REPORT.md`.