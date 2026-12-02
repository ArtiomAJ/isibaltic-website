# ISI Baltic – website

Static one-page website for **UAB „ISI Baltic“** (heating, ventilation, plumbing and sewage systems in Vilnius). Plain HTML, CSS and a little vanilla JavaScript. There is no build step and no dependencies.

```
index.html   # all content (Lithuanian)
styles.css   # styling, responsive
script.js    # mobile menu, FAQ accordion, services image switcher, year counter, form → mailto
assets/      # images and logos
```

## Deploy on Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** and pick this repository.
2. Build settings:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | **None** |
| Build command | *(leave empty)* |
| Build output directory | `/` (repository root) |
| Root directory | *(leave empty)* |

3. **Save and Deploy.** Add the custom domain (for example `isibaltic.lt`) under the project's **Custom domains** tab.

## Local preview

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Notes

- The quote form has no server on a static host. On submit it opens the visitor's mail client with the request pre-filled to `info@isibaltic.lt`. To get real form submissions, point the `<form>` at a service such as Formspree or Web3Forms, or add a Cloudflare Pages Function, and remove the `mailto` handler in `script.js`.
- Font: [Geist](https://fonts.google.com/specimen/Geist) via Google Fonts.
- "N metų rinkoje" is calculated from the founding year 2008.
