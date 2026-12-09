# iMunch Café — official website

Static site for **iMunch Café**, 1233 N 31st St, Brewerytown, Philadelphia.
Built by [Own Your Web](https://ownyourweb.xyz) / Two Keys.

## What's here

```
index.html     the whole page (splash → nav → hero → story → menu → halal → room → catering → contact → visit → footer)
styles.css     all styling, including the mobile breakpoint at 760px
script.js      menu tabs, ticker, review carousel, splash intro, counter
assets/        logo, photos, video (24 files)
```

No build step, no dependencies. Open `index.html` and it runs.

## Local preview

```bash
python3 -m http.server 8000
# → http://127.0.0.1:8000
```

## Deploying with GitHub Pages

Settings → Pages → Source: **Deploy from a branch** → Branch `main`, folder `/ (root)`.

> **Note:** GitHub Pages on a **private** repo requires a paid GitHub plan
> (Pro / Team / Enterprise). On the free plan either make the repo public or
> host the same files on Netlify, Cloudflare Pages or Vercel — all three take
> this folder as-is with no configuration.

### Custom domain (imunchcafe.com)

1. Settings → Pages → Custom domain → `imunchcafe.com`
2. At the domain registrar, point an `ALIAS`/`ANAME` (or four `A` records) at
   GitHub's Pages IPs, and a `CNAME` for `www` at `<user>.github.io`.
3. Tick **Enforce HTTPS** once the certificate is issued.

## ⚠️ Before launch: the contact form

`index.html` has a placeholder endpoint:

```html
<form action="https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID" ...>
```

Until that's replaced the form is deliberately blocked from submitting and
shows a notice instead. To make it live:

1. Create a free form at [formspree.io](https://formspree.io) with the café's
   email address.
2. Replace `REPLACE_WITH_YOUR_FORM_ID` with the ID Formspree gives you.

Any other form handler (Basin, Netlify Forms, Google Forms) works the same way —
swap the `action` URL.

## Editing

- **Menu items, prices, descriptions** → the `MENU` object at the top of `script.js`
- **Reviews** → the `REVIEWS` array in `script.js`
- **Hours, phone, address** → the footer and `#visit` section of `index.html`
- **Order-online link** → `ORDER_URL` in `script.js`
- **Brand colors** → the `:root` custom properties at the top of `styles.css`

## Responsive behaviour

Sections use **intrinsic height** — no fixed pixel heights — so content can wrap
freely without sections overlapping. The single mobile breakpoint is
`@media (max-width: 760px)`; the desktop refinements sit in
`@media (min-width: 761px)`. If you add a section, give it padding rather than a
set height, or the layout will break on resize.
