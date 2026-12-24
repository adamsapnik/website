# adamsapnik.com

Adam Sapnik's personal academic website. Plain HTML, CSS and a little JavaScript, with no build step.
Netlify publishes the `site/` folder to https://adamsapnik.com whenever `main` changes.
Explain any GitHub or Netlify steps in plain language.

- `site/index.html`: all the text. Each page is a `<section>`: `home`, `about`, `publications`, `pre-prints`, `news`.
- `site/style.css`, `site/site.js`: the look, page switching and the jump-to-top button.
- `site/images/`, `site/fonts/`: images and the Inter font.
- `site/about/`, `site/publications/`, `site/pre-prints/`, `site/news/`: forward the old WordPress addresses to `/#about` and so on. Leave them in place.

## Adding content

Newest goes first. Copy the most recent `<article>` in that section and change the details.

- Paper: number in `<span class="no">(39)</span>`, title in sentence case ending with a full stop and linked to the DOI. Authors as initials and surname, with `<strong>A. F. Sapnik</strong>`; journal in `<em>`, volume in `<strong>`, then pages and (year). Honours such as "Hot Paper" go in a separate `<p class="note">`.
- When a pre-print is published, remove it from `pre-prints`, renumber the rest, and add it to `publications`.
- News: DD/MM/YY as the visible date, the same date as YYYY-MM-DD in `datetime`, under the right year. The quoted title must match the paper's title.
- Figure: save as WebP, at most 1280px wide, on a white background, and keep the colour profile. Give the real `width` and `height`, a display width of about 400 to 550px, and a short plain description in `alt`.

## Style

White page, near-black text, no accent colours. Links are regular weight and underlined, never bold. Figures are centred. The gap between the menu and the content is 100px. Check changes at phone width (360px) as well as desktop.

Ask Adam before changing the wording of anything already on the site.
