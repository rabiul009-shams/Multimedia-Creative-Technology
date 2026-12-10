# MCT Final Project – QA & Release Notes (11 December 2026)

## Review scope

Reviewed all 14 HTML pages, 5 JSON datasets, core UI scripts, CSS, internal links, cross-page navigation, faculty cards, course filters, notice filters, demo contact form, keyboard-operated search, and mobile navigation.

## Issues resolved

1. Home page referenced missing `noticeRow` function – restored it.
2. Home page referenced missing `cta()` – replaced with working admissions/contact CTA markup.
3. Courses page assigned to undeclared `allCourses` inside an ES module – declared it.
4. Mobile header overflow at 390px – corrected width/flex rules.
5. Mobile menu clicked but instantly closed when icon fallback replaced its target – stopped event propagation and confirmed the menu stays open.
6. Remote Lucide CDN dependency – added local SVG fallback icons in `ui.js`.
7. Externally hosted images could fail without a useful replacement – added error fallback handler and kept faculty initials.
8. Stat band numbers had poor contrast – corrected white-on-blue text.
9. Faculty directory included two more public listings than the prior nine-person sample – expanded to eleven entries based on the official directory.
10. Older cached JS/CSS could prevent updates appearing – versioned both in all HTML pages.

## QA evidence

- Python static checker: **PASS**, all 14 pages, datasets, local paths.
- JavaScript syntax checks: **PASS**, both `main.js` and `ui.js`.
- Chromium DOM simulation (inline HTML/CSS/JS and mock JSON because `localhost` was blocked): **PASS**, 14/14 pages rendered one H1 and no content-initialization error.
- Home notices, site search: **PASS**.
- Course explorer: 22 records, keyword search returns filtered results.
- Faculty: 11 cards and name search works.
- Showcase: 6 demo cards; category filter works.
- Notices: 7 records; category filter works.
- Contact form: validates locally and displays the stated no-send feedback.
- Mobile: menu stays open on click; no horizontal overflow at 390px.

## Limits and user-facing accuracy

- The remote hosting environment blocked direct headless-browser navigation to the live domain and localhost. Therefore a real live-site visual audit and external photo HTTP checks could **not** be completed here.
- DIU faculty and lab photos are **remote hosted**. If DIU blocks hotlinking or changes URLs, appropriate fallback graphics or initials will appear; the linked photos are not bundled inside the repository.
- A sample-only contact form does not submit a message; a backend would be required for real delivery.
- Course offerings and notices are dated snapshots, not an automatically updated university database.
- Creative showcase titles are concept examples, not DIU student achievements. Representative lab photography is identified as such.
- Official information: https://daffodilvarsity.edu.bd/department/mct and https://faculty.daffodilvarsity.edu.bd/teachers/mct.html.