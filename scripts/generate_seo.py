#!/usr/bin/env python3
"""Generates sitemap.xml, robots.txt, and llms.txt from site.config.json,
and supports atomic domain / clean-URL migration across all HTML and JS files.

Features:
- Content-hash tracking (.seo-hashes.json) so lastmod ONLY updates when a page's
  substantive content actually changes (never resets dates on every run).
- --root <dir>      Target website directory (defaults to parent of scripts/)
- --site-url <url>  Switch canonical production HTTPS origin
- --url-style       'html' (GitHub Pages / local file://) or 'clean' (Vercel cleanUrls)
- --apply-html      Rewrite canonicals, OG/Twitter URLs, JSON-LD, internal links,
                    404.html asset prefix, and projects.js detail links consistently.

Usage:
    python website/scripts/generate_seo.py
    python website/scripts/generate_seo.py --site-url https://YOUR-DOMAIN --url-style clean --apply-html
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse

DEFAULT_ROOT = Path(__file__).resolve().parent.parent


def page_url(site_url: str, page: dict, url_style: str) -> str:
    base = site_url.rstrip("/")
    rel = page["cleanPath"] if url_style == "clean" else page["path"]
    if rel == "/":
        return f"{base}/"
    return f"{base}{rel}"


def sha256_text(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()[:16]


def update_lastmod_if_changed(root: Path, cfg: dict) -> bool:
    hash_file = root / ".seo-hashes.json"
    hashes: dict[str, str] = {}
    if hash_file.exists():
        hashes = json.loads(hash_file.read_text(encoding="utf-8"))

    changed_cfg = False
    new_hashes: dict[str, str] = {}
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")

    for page in cfg["pages"]:
        html_path = root / page["file"]
        if not html_path.exists():
            raise FileNotFoundError(f"Configured page file missing: {html_path}")
        digest = sha256_text(html_path.read_text(encoding="utf-8"))
        new_hashes[page["file"]] = digest
        prev = hashes.get(page["file"])
        if prev is not None and prev != digest:
            if page.get("lastmod") != today:
                page["lastmod"] = today
                changed_cfg = True

    hash_file.write_text(json.dumps(new_hashes, indent=2) + "\n", encoding="utf-8")
    return changed_cfg


def apply_html_migration(root: Path, old_url: str, new_url: str, old_style: str, new_style: str, pages: list[dict]) -> int:
    old_base = old_url.rstrip("/")
    new_base = new_url.rstrip("/")
    old_path_prefix = urlparse(old_base).path.rstrip("/")  # e.g. '/portfolio' or ''
    new_path_prefix = urlparse(new_base).path.rstrip("/")  # e.g. '' for custom Vercel root

    # Map every absolute URL variant (both html and clean forms) to target format
    abs_map: list[tuple[str, str]] = []
    for p in pages:
        for st in ("html", "clean"):
            src = page_url(old_base, p, st)
            dst = page_url(new_base, p, new_style)
            if src != dst:
                abs_map.append((src, dst))
    abs_map.sort(key=lambda pair: len(pair[0]), reverse=True)

    # Map relative HTML link patterns when switching to clean extensionless URLs
    rel_map_clean = [
        ('href="./index.html"', 'href="/"'),
        ('href="../index.html"', 'href="/"'),
        ('href="./index.html#', 'href="/#'),
        ('href="../index.html#', 'href="/#'),
        ('href="./about.html"', 'href="/about"'),
        ('href="../about.html"', 'href="/about"'),
        ('href="./projects.html"', 'href="/projects"'),
        ('href="../projects.html"', 'href="/projects"'),
        ('href="./github.html"', 'href="/github"'),
        ('href="../github.html"', 'href="/github"'),
        ('href="./projects/munroeyathra.html"', 'href="/projects/munroeyathra"'),
        ('href="./projects/old-mango-tree.html"', 'href="/projects/old-mango-tree"'),
        ('href="./projects/lachoos-holidays.html"', 'href="/projects/lachoos-holidays"'),
        ('href="./projects/keralacure.html"', 'href="/projects/keralacure"'),
        ('href="./projects/swab.html"', 'href="/projects/swab"'),
        ('href="./munroeyathra.html"', 'href="/projects/munroeyathra"'),
        ('href="./old-mango-tree.html"', 'href="/projects/old-mango-tree"'),
        ('href="./lachoos-holidays.html"', 'href="/projects/lachoos-holidays"'),
        ('href="./keralacure.html"', 'href="/projects/keralacure"'),
        ('href="./swab.html"', 'href="/projects/swab"'),
    ]

    touched = 0
    for html_file in sorted(root.rglob("*.html")):
        txt = html_file.read_text(encoding="utf-8")
        orig = txt

        # 1. Exact page URL replacements (canonical, og:url, JSON-LD)
        for src, dst in abs_map:
            txt = txt.replace(src, dst)

        # 2. Remaining base URL references (assets, #person, #website, and bare display hostname!)
        if old_base != new_base:
            txt = txt.replace(f"{old_base}/", f"{new_base}/")
            txt = txt.replace(old_base, new_base)
            old_display = urlparse(old_base).netloc + old_path_prefix
            new_display = urlparse(new_base).netloc + new_path_prefix
            txt = txt.replace(old_display, new_display)

        # 3. Rewrite 404.html asset & nav links if subpath changed
        if html_file.name == "404.html" and old_path_prefix != new_path_prefix:
            txt = txt.replace(f"{old_path_prefix}/styles.css", f"{new_path_prefix}/styles.css")
            txt = txt.replace(f"{old_path_prefix}/theme-init.js", f"{new_path_prefix}/theme-init.js")
            txt = txt.replace(f'href="{old_path_prefix}/"', f'href="{new_path_prefix}/"')
            txt = txt.replace(f'href="{old_path_prefix}/about.html"', f'href="{new_path_prefix}/about.html"')
            txt = txt.replace(f'href="{old_path_prefix}/projects.html"', f'href="{new_path_prefix}/projects.html"')
            txt = txt.replace(f'href="{old_path_prefix}/github.html"', f'href="{new_path_prefix}/github.html"')

        # 4. Clean URL internal navigation & links
        if new_style == "clean":
            for src, dst in rel_map_clean:
                txt = txt.replace(src, dst)
            if html_file.name == "404.html":
                txt = txt.replace(f'href="{new_path_prefix}/about.html"', f'href="{new_path_prefix}/about"')
                txt = txt.replace(f'href="{new_path_prefix}/projects.html"', f'href="{new_path_prefix}/projects"')
                txt = txt.replace(f'href="{new_path_prefix}/github.html"', f'href="{new_path_prefix}/github"')
            if html_file.parent.name == "projects":
                txt = txt.replace('href="../styles.css"', 'href="/styles.css"')
                txt = txt.replace('src="../theme-init.js"', 'src="/theme-init.js"')
                txt = txt.replace('src="../shared.js"', 'src="/shared.js"')
                txt = txt.replace('src="../assets/', 'src="/assets/')

        if txt != orig:
            html_file.write_text(txt, encoding="utf-8")
            touched += 1

    # 4. Update projects.js detail links when switching to clean URLs
    pjs = root / "projects.js"
    if pjs.exists() and new_style == "clean":
        pt = pjs.read_text(encoding="utf-8")
        new_pt = re.sub(r'detail:\s*"\./projects/([a-z0-9-]+)\.html"', r'detail: "/projects/\1"', pt)
        if new_pt != pt:
            pjs.write_text(new_pt, encoding="utf-8")
            touched += 1

    return touched


def generate_sitemap(root: Path, cfg: dict) -> str:
    site_url = cfg["siteUrl"].rstrip("/")
    url_style = cfg.get("urlStyle", "html")
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    seen: set[str] = set()
    for page in cfg["pages"]:
        loc = page_url(site_url, page, url_style)
        if loc in seen:
            raise ValueError(f"Duplicate URL in site.config.json: {loc}")
        if not loc.startswith("https://"):
            raise ValueError(f"Sitemap URL must be HTTPS: {loc}")
        if "localhost" in loc or "127.0.0.1" in loc or "?" in loc:
            raise ValueError(f"Invalid URL for production sitemap: {loc}")
        if "REPLACE_WITH" in loc:
            raise ValueError(f"Unconfirmed placeholder URL in sitemap: {loc}")
        html_file = root / page["file"]
        if not html_file.exists():
            raise FileNotFoundError(f"Configured page file missing: {html_file}")
        seen.add(loc)
        lastmod = page.get("lastmod") or datetime.fromtimestamp(
            html_file.stat().st_mtime, tz=timezone.utc
        ).strftime("%Y-%m-%d")
        lines.extend([
            "  <url>",
            f"    <loc>{loc}</loc>",
            f"    <lastmod>{lastmod}</lastmod>",
            "  </url>",
        ])
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def generate_robots(cfg: dict) -> str:
    site_url = cfg["siteUrl"].rstrip("/")
    crawlers = cfg.get("crawlers", {})
    allow_search = crawlers.get("allowSearch", ["Googlebot", "Bingbot", "OAI-SearchBot", "PerplexityBot"])
    disallow_training = crawlers.get("disallowTraining", ["GPTBot", "Google-Extended"])

    lines = [
        "# Search & AI discovery crawler policy for Gokul Krishnan's portfolio",
        "# Search indexing and AI training are configured separately.",
        "# Note: On Vercel root domains this file controls the origin root as expected.",
        "",
        "User-agent: *",
        "Allow: /",
        "",
    ]
    for bot in allow_search:
        lines.extend([f"User-agent: {bot}", "Allow: /", ""])

    if disallow_training:
        lines.append("# Foundation-model training crawlers (separate from Search, AI Overviews, AI Mode & ChatGPT Search)")
        for bot in disallow_training:
            lines.extend([f"User-agent: {bot}", "Disallow: /", ""])

    lines.append(f"Sitemap: {site_url}/sitemap.xml")
    return "\n".join(lines) + "\n"


def generate_llms(cfg: dict) -> str:
    base = cfg["siteUrl"].rstrip("/")
    url_style = cfg.get("urlStyle", "html")
    owner = cfg["owner"]

    def link(file_name: str) -> str:
        for p in cfg["pages"]:
            if p["file"] == file_name:
                return page_url(base, p, url_style)
        return f"{base}/"

    lines = [
        f"# {owner['name']} — Software Developer Portfolio",
        "",
        f"> {owner['name']} is a Software Developer and B.Tech Computer Science and Engineering graduate ({owner['college']}, 2022–2026, 80%) based in {owner['location']}. He builds and deploys websites using React, JavaScript, HTML, and CSS, and shares public repositories on GitHub under the username `{owner['githubUsername']}`.",
        "",
        "> Note: This file is optional supplementary documentation and is not required by Google Search or guaranteed to affect AI retrieval or rankings.",
        "",
        "## Identity & Key Facts",
        f"- **Name:** {owner['name']}",
        f"- **GitHub username:** `{owner['githubUsername']}`",
        f"- **Education:** {owner['degree']}, {owner['college']}",
        f"- **Current internship:** {owner['internship']}",
        f"- **Location:** {owner['location']}",
        "",
        "## Core Pages",
        f"- [Home / Portfolio]({link('index.html')}): Overview of identity, education, internship, skill tiers, and links.",
        f"- [About {owner['name']}]({link('about.html')}): Detailed biography, disambiguation details, technical experience tiers, and FAQ.",
        f"- [Featured Work]({link('projects.html')}): Filterable index of verified web and AI/IoT projects.",
        f"- [Live GitHub Showcase]({link('github.html')}): Public repository index and activity for `{owner['githubUsername']}`.",
        "",
        "## Verified Projects & Attribution",
        f"- [KeralaCure]({link('projects/keralacure.html')}): Recently developed and deployed bilingual (English & Malayalam) health insurance website covering SBI General plans and a searchable Kerala network hospital directory across all 14 districts. Live: https://www.keralacure.com (private client repository).",
        f"- [MunroeYathra]({link('projects/munroeyathra.html')}): Developed and deployed Munroe Island & Lakshadweep tourism website (React 19, Vite 6, React Router 7, Framer Motion). Collaborative public repo: https://github.com/gokulpillai000/MunroeYathra · Live: https://www.munroeyathra.com",
        f"- [Old Mango Tree]({link('projects/old-mango-tree.html')}): Developed and deployed bilingual (Malayalam & English) digital magazine and podcast platform built with Next.js 14, TypeScript, Tailwind CSS, and Supabase (founded by Akhil U Krishnan & Amala Thomas). Repo: https://github.com/gokulpillai000/oldmangotree · Live: https://www.oldmangotree.com",
        f"- [Lachoos Holidays]({link('projects/lachoos-holidays.html')}): Developed and deployed travel, Sabarimala pilgrimage, and fleet booking website live at https://lachoosholidays.com/.",
        f"- [SWaB — Smart Waste Bin]({link('projects/swab.html')}): Academic project exploring automated waste segregation using Python, YOLOv8, and ESP32 (not a commercial product).",
        "",
        "## Official Profiles & Contact",
        f"- Portfolio: {base}/",
        f"- GitHub: {owner['githubUrl']}",
        f"- LinkedIn: {owner['linkedinUrl']}",
        f"- Email: {owner['email']}",
        "",
    ]
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate SEO artifacts and optionally migrate canonical domain / clean URLs.")
    parser.add_argument("--root", type=Path, default=DEFAULT_ROOT)
    parser.add_argument("--site-url", help="New canonical HTTPS base URL (e.g. https://example.com)")
    parser.add_argument("--url-style", choices=("html", "clean"), help="URL format ('html' or 'clean')")
    parser.add_argument("--apply-html", action="store_true", help="Rewrite HTML files and projects.js to match site-url and url-style")
    args = parser.parse_args()

    root: Path = args.root.resolve()
    cfg_path = root / "site.config.json"
    cfg = json.loads(cfg_path.read_text(encoding="utf-8"))

    old_url = cfg["siteUrl"]
    old_style = cfg.get("urlStyle", "html")
    new_url = (args.site_url or old_url).rstrip("/")
    new_style = args.url_style or old_style

    if not new_url.startswith("https://"):
        raise ValueError("--site-url must start with https://")

    touched_html = 0
    if args.apply_html and (new_url != old_url.rstrip("/") or new_style != old_style):
        touched_html = apply_html_migration(root, old_url, new_url, old_style, new_style, cfg["pages"])

    cfg["siteUrl"] = new_url
    cfg["urlStyle"] = new_style
    if args.site_url and "deployment" in cfg:
        cfg["deployment"]["pendingVercelUrl"] = new_url
        cfg["deployment"]["status"] = "migrated_locally_pending_deploy"

    cfg_changed = update_lastmod_if_changed(root, cfg)
    if cfg_changed or args.site_url or args.url_style:
        cfg_path.write_text(json.dumps(cfg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    sitemap = generate_sitemap(root, cfg)
    ET.fromstring(sitemap)
    robots = generate_robots(cfg)
    llms = generate_llms(cfg)

    (root / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    (root / "robots.txt").write_text(robots, encoding="utf-8")
    (root / "llms.txt").write_text(llms, encoding="utf-8")

    print(f"Generated sitemap.xml ({len(cfg['pages'])} URLs, style={new_style}), robots.txt, and llms.txt cleanly. HTML/JS files rewritten: {touched_html}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
