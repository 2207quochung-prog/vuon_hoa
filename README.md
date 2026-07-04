# A Little Garden For You 🌷

A small, romantic, single-page static site: a starry night opening screen
that transitions into a little flower garden.

## Structure

```
index.html
css/style.css
js/script.js
images/          ← put your photos here
```

## Adding photos

Drop your photos into the `images/` folder using these exact filenames:

- `images/em1.jpg` — center of the large flower
- `images/em2.jpg` … `images/em7.jpg` — centers of the six small flowers

If a file is missing, that flower simply shows a soft heart/blossom icon
instead of a broken image — nothing looks broken while you're adding photos.

## Running it

No build step needed. Just open `index.html` in a browser, or serve the
folder with any static server, e.g.:

```
npx serve .
```

## Notes

- Pure HTML/CSS/vanilla JS, no dependencies besides two Google Fonts
  (Mali + Quicksand, both loaded from a CDN link in `index.html`).
- Respects `prefers-reduced-motion` (stars stop twinkling/shooting,
  flowers stop swaying).
- No audio yet, as requested — easy to add a toggled `<audio>` element later.
