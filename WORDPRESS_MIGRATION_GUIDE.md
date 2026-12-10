# WordPress migration plan — Multimedia & Creative Technology

The current deliverable is intentionally a static HTML website, **not** an installable WordPress theme. Do not upload this ZIP to Appearance → Themes as-is.

## Suggested conversion

- Move the shared header, main navigation and search overlay markup to `header.php`.
- Move shared footer markup and UI notices to `footer.php`.
- Convert `index.html` homepage content to `front-page.php`.
- Convert standard informational page shells to `page.php` and page-specific templates.
- Split shared sections into `template-parts/` (discipline tiles, cards, faculty profiles, notices, CTAs).
- Enqueue `assets/css/style.css` and JavaScript modules through `wp_enqueue_scripts` in `functions.php`. Use `get_theme_file_uri()` to build correct asset URLs. Enqueue module scripts using WordPress-supported module handling appropriate to the deployed WordPress version.
- Use WordPress menus (`register_nav_menus`) for header/footer links and `the_content()` for editable pages.
- Make department fields editable in theme settings/custom fields rather than hard-coded.
- Migrate faculty, lab, event and student project JSON into separate Custom Post Types or managed content (MCT faculties, facilities, projects, notices). Use custom fields for verified URLs, source dates, qualifications and media permissions.
- For the curriculum, create a course CPT with metadata for course code, credits, term, version, source URL, and **effective curriculum year**. Never merge historical course offers into a claimed current syllabus.
- Use `get_permalink()` instead of `.html` links and set redirects (301) from existing GitHub Pages URLs when migrating domain; preserve SEO and bookmarks.
- Reimplement search, categories, filters and AJAX requests against WordPress endpoints with escaping, nonces and capability checks. Do not assume JSON-based static filters will continue automatically.
- Replace demo contact validation with a privacy-reviewed contact form integration including antispam, consent and delivery configuration.
- Replace original art placeholders with licensed or permission-cleared photographs and accurate alt text.
- Provide content review and access control for faculty information, student work, academic notices and publications. Campus/department administrators should approve data before presenting as official.

## LocalWP / XAMPP

1. Install LocalWP **or** XAMPP and create a local WordPress site with database.
2. Create a **new custom theme** at `wp-content/themes/mct-department/` with required `style.css` theme header, `index.php`, `header.php`, `footer.php`, `functions.php` and templates.
3. Convert markup and metadata as above, load theme assets through WordPress APIs, and make the content editable.
4. Activate theme in Appearance → Themes. In Settings → Permalinks choose Post name and save.
5. Import or enter only verified content, then test all pages, links, menus, role permissions and accessibility.

If using XAMPP: start Apache and MySQL, create a database via phpMyAdmin, install WordPress in `htdocs`, then follow the theme conversion above. Static demo files are best previewed first with `python -m http.server 8000`.