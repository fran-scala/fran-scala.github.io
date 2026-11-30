# Academic website

Static HTML and CSS with a theme selector. No build dependencies.

Preview with `python3 -m http.server 8000` from the repository root. Publish with GitHub Pages, deploying from the chosen branch and root directory.

Pages: home (`index.html`), `research/` (research interests and publications), `experience/`, `collaborators/`, `talks/`, `contact/`. The former `publications/` URL redirects to the combined page. Shared CSS and theme logic are in `styles.css` and `theme.js`. When adding publications, update the full publication list and homepage selection as needed.
