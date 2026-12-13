# brand/ — Allysa's personal-brand site (preview)

Self-contained static site (no Jekyll dependencies — plain HTML/CSS, passed through untouched by the site build). Served at **https://jinxefg.github.io/brand/** as a preview for review.

## Structure
- `index.html` — landing page (hero, about, pillars, latest posts, platform links, newsletter capture)
- `blog/index.html` — blog index
- `blog/*.html` — posts (currently 2 starter drafts, clearly flagged as drafts)
- `assets/style.css` — shared styles (pink-forward palette)

## Before going live at the root (jinxefg.github.io/)
1. **Confirm public display name / handle** — using "Allysa" as a placeholder.
2. **Wire the newsletter form** — set the `<form action=...>` to a real provider (Buttondown / ConvertKit / Formspree). Non-functional until then.
3. **Fill platform links** — LinkedIn / TikTok / YouTube / Facebook hrefs are `#` placeholders.
4. **Edit the draft posts** — they're starting points in Allysa's voice to own/approve, not finished public copy.
5. **Root move + SEO** — when approved, promote to the repo root (or decide on `/blog/`), add `sitemap.xml` + `robots.txt` at the root, and set real Open Graph image(s).

Preview is additive and isolated — it does not touch the live root or any existing app path.
