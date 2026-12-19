# Yash Guddeti · Portfolio

Personal portfolio site for Yash Guddeti, Technical Writer bridging documentation, user experience and AI.

Written as a documentation site: sidebar navigation, a working search (Ctrl+K or ⌘K), an "On this page" table of contents, experience as a changelog and skills as an API reference. Plain HTML, CSS and JavaScript with no build step. Motion comes from GSAP ScrollTrigger and Lenis, self-hosted in `assets/vendor/`, and switches off for visitors who prefer reduced motion. Live at **https://guddetiyash.github.io** once GitHub Pages is on.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page, one `<section>` per sidebar entry |
| `style.css` | All styling (Plus Jakarta Sans + JetBrains Mono, lime `#D7EC3F` and near-black) |
| `docs.js` | Tools and talks lists, search, sidebar drawer, table of contents, copy buttons and motion |
| `assets/vendor/` | GSAP, ScrollTrigger and Lenis |
| `assets/img/` | Photo and favicon |
| `assets/logos/` | Tool logos |
| `assets/fonts/` | Self-hosted fonts |
| `assets/cv/` | Downloadable resume PDF |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Edit locally

Open `index.html` in a browser, or preview with a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Update content

- Text lives in `index.html`. A new `<section id="...">` also needs a link in the sidebar `<nav class="side">`, and it then shows up in search and the table of contents automatically.
- Tools and talks are lists at the top of `docs.js`. Add a talk with its event, title and YouTube ID (use `null` for no recording yet).
- Swap the resume by replacing `assets/cv/Yash_Guddeti_Resume.pdf` (keep the file name).
