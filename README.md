# Gokul Krishnan — Software Developer Portfolio

Live website: **https://gokulkrishnan-lyart.vercel.app/**

Personal developer portfolio for **Gokul Krishnan**, a B.Tech Computer Science and Engineering graduate from **College of Engineering Perumon** (2022–2026), Kollam, Kerala, whose GitHub username is **`gokulpillai000`**.

## Pages
- **Home:** `index.html` — Identity overview, education, internship, interactive skills, and verified links
- **About:** `about.html` — Background, skill tiers, project evidence, and quick identity summary
- **Projects:** `projects.html` — Filterable showcase with dedicated case studies in `projects/`
  - `projects/munroeyathra.html`
  - `projects/old-mango-tree.html`
  - `projects/lachoos-holidays.html`
  - `projects/keralacure.html`
  - `projects/swab.html`
- **GitHub:** `github.html` — Public repository index (static snapshot + live GitHub REST API sync)
- **SEO & Discovery:** `sitemap.xml`, `robots.txt`, `llms.txt`, `404.html`, `site.config.json`

## Tech Stack
- Semantic HTML5, CSS3 (6 switchable design templates), Vanilla JavaScript
- Zero build step required; optional Python 3 script (`scripts/generate_seo.py`) for SEO regeneration

## Local Preview & SEO Regeneration
```bash
# Regenerate sitemap.xml, robots.txt, and llms.txt from site.config.json
python scripts/generate_seo.py

# Serve locally for testing (from the repository root)
python -m http.server 8080
```

## Official Profiles & Contact
- **Portfolio:** https://gokulkrishnan-lyart.vercel.app/
- **GitHub:** https://github.com/gokulpillai000
- **LinkedIn:** https://www.linkedin.com/in/gokul-krishnan-1ab15a293/
- **Email:** gokulpillai000@gmail.com
