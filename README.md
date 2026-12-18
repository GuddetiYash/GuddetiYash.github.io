# Yash Guddeti · Portfolio

Personal portfolio site for Yash Guddeti, Technical Writer bridging documentation, user experience and AI.

Plain HTML, CSS and a little JavaScript, no build step. Brutalist lime and black layout with retro OS windows; motion from GSAP ScrollTrigger and Lenis, and a Vanta NET hero background on desktop (all self-hosted in `assets/vendor/`). Motion switches off for visitors who prefer reduced motion. Live at **https://guddetiyash.github.io** once GitHub Pages is on.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, experience, AI workflow, impact, skills and tools, talks, community, contact |
| `styles.css` | All styling (Plus Jakarta Sans + JetBrains Mono, lime `#D7EC3F` and black) |
| `main.js` | Smooth scroll, scroll reveals, the moving strip and the hero background |
| `assets/vendor/` | GSAP, ScrollTrigger, Lenis, three.js and Vanta NET |
| `assets/img/` | Photo and favicon |
| `assets/logos/` | Tool logos |
| `assets/fonts/` | Self-hosted Plus Jakarta Sans |
| `assets/cv/` | Downloadable resume PDF |
| `.nojekyll` | Tells GitHub Pages to serve files as they are |

## Edit locally

Open `index.html` in a browser. To preview with a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Update content

- Text lives in `index.html`, one `<section>` per block.
- Swap the resume by replacing `assets/cv/Yash_Guddeti_Resume.pdf` (keep the file name).
- Add a talk by copying one `<a class="talk card">` block and changing the YouTube ID in both the link and the thumbnail URL.
