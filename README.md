# FOSSIL — Forgotten Open-Source Software Implementation Lifecycle

*A new language doesn't automatically make an old project better.*

A small, single-page open letter about the **Rewrite Hype Cycle**. Its layout is modeled on
[nohello.net](https://nohello.net) ([source](https://github.com/nohello-net/site)).

## Structure

```
index.html        all of the letter's content
css/styles.css    styles (Lato, two-column sections, chat cards, hype curve)
js/fossil.js      language typewriter + easter egg
CNAME             custom domain for GitHub Pages (fossil.im)
img/              favicon (SVG + PNG fallbacks), apple-touch-icon, og-image.png (link-preview thumbnail)
```

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```sh
npx serve .        # or: python -m http.server
```

## Deploying

Any static host works. Point it at the repository root:

- **GitHub Pages**: Settings → Pages → deploy from branch, folder `/`. The `CNAME` file sets the
  custom domain to `fossil.im`; at your DNS provider, point the apex domain at GitHub Pages
  (`A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`),
  then tick "Enforce HTTPS" once the certificate is issued.
- **Netlify / Cloudflare Pages / Vercel**: no build command, publish directory `.`.

### Link previews (Discord, Slack, X...)

The Open Graph tags in `index.html` use absolute URLs on **https://fossil.im** (`og:url`,
`og:image`, `twitter:image` and `canonical`). If the domain ever changes, update those four tags,
otherwise previews show text but no thumbnail.

After deploying, check the preview with a tool like <https://www.opengraph.xyz>. Discord caches
embeds for a while, so add `?v=2` to the link if an old preview sticks.

## Easter egg

Type `rewrite` anywhere on the page.
