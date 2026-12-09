# Rights & Rice Foundation: website

The official website of **Rights & Rice Foundation (RRF)**, a Liberian NGO working on land rights, natural resources, and agriculture & food security since 2007. Domain: **rrflib.org**.

See [PLAN.md](PLAN.md) for the full plan: goals, sitemap, design direction and launch checklist.

## Quick start

Requires Node.js 18 or newer. There are no packages to install.

```bash
npm run build   # builds the site into dist/
npm run dev     # builds, then previews at http://localhost:8080
```

Upload the contents of `dist/` to any static host. Netlify reads `netlify.toml` (build settings and security headers). On cPanel, upload `dist/` into `public_html/`; the included `.htaccess` handles the 404 page. Run `npm run og-image` to regenerate the social share image.

## How to update content (for RRF staff)

All text lives in the `content/` folder. Edit a file, then run `npm run build`.

| File | What it controls |
|---|---|
| `site.json` | Name, contacts, vision/mission/values, **Mobile Money numbers**, card/PayPal link, form endpoint |
| `programmes.json` | The six programme and cross-cutting sections |
| `impact.json` | Impact numbers, policies influenced, where we work |
| `stories.json` | News & stories. Each entry becomes a page in `/news/` |
| `events.json` | Events (dates as `YYYY-MM-DD`) |
| `team.json` | Leadership, staff and board. Remove `"placeholder": true` once real details are added |
| `resources.json` | Reports. Put PDFs in `assets/docs/` and set `"file"` |
| `gallery.json` | Photos. Put images in `assets/img/gallery/` and set `"src"` |
| `partners.json`, `faq.json` | Partners list and FAQ |

**Photos:** any photo slot without an image shows an illustrated placeholder. Add an `"image"` to a story or a `"src"` to a gallery item and the real photo replaces it.

**Forms** (contact, volunteer, newsletter): create a free form endpoint (for example Formspree) and paste its URL into `formEndpoint` in `site.json`. Until then, forms open the visitor's email app, addressed to rightsrice@gmail.com.

## Structure

```
content/      editable content (JSON)
src/          templates: layout, components, icons, pages/*
assets/       css, js, images, docs (copied to dist/)
build.mjs     static site generator (no dependencies)
serve.mjs     local preview server
dist/         built website: deploy this folder
```

## AI chat assistant (Grandpa AI)

The "Ask RRF" chat uses the Grandpa AI API through a private Vercel function (`api/chat.js`), so the API key is never in the website files. Its knowledge comes from `content/` (see `src/ai-context.mjs`). If the AI is not configured or unavailable, the built-in assistant answers instead.

Set these in Vercel → Project → Settings → Environment Variables, then redeploy:

| Name | Value |
| --- | --- |
| `GRANDPA_API_KEY` | the secret API key |
| `GRANDPA_API_URL` | the full chat endpoint from Grandpa AI's documentation, e.g. `https://…/v1/chat/completions` |
| `GRANDPA_MODEL` | the model name, if Grandpa AI requires one |
| `ALLOWED_ORIGINS` | optional: extra site addresses allowed to use the chat, e.g. `https://rrflib.org` |

The function sends an OpenAI-style chat request (`Authorization: Bearer <key>`, `messages`, `max_tokens`). If Grandpa AI uses a different format, adjust `api/chat.js`.
