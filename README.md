# Yash Guddeti · Portfolio

Personal portfolio site for Yash Guddeti, Technical Writer bridging documentation, user experience and AI.

Plain HTML and CSS, no build step. Live at **https://guddetiyash.github.io** once GitHub Pages is on.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, experience, AI workflow, impact, skills and tools, talks, community, contact |
| `styles.css` | All styling (Plus Jakarta Sans, lime `#D7EC3F` and black) |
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
