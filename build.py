#!/usr/bin/env python3
"""Static site generator for Insurance Tutor.
Usage:  pip install markdown   then   python3 build.py
Edit articles in content/articles/*.md and re-run. Commit the generated HTML."""
import glob, html, json, math, os, re, markdown, datetime

DOMAIN = "https://www.insurancetutor.cfd"   # must match the primary domain set in Vercel > Domains
BRAND = "Insurance Tutor"
EMAIL = "hello@insurancetutor.cfd"          # <- must be a REAL mailbox
ADSENSE = "ca-pub-4730355085520988"
BYLINE = "Insurance Tutor Editorial Team"
ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)
os.makedirs("articles", exist_ok=True)
for f in glob.glob("articles/*.html"): os.remove(f)

TOPIC_LABEL = {"budgeting":"Budgeting","saving":"Saving","investing":"Investing","credit":"Credit & debt","insurance":"Insurance","retirement":"Retirement"}
CAT_LABEL = {"insurance":"Insurance","finance":"Personal finance"}
esc = html.escape

def fmt_date(iso):
    d = datetime.date.fromisoformat(iso); return d.strftime("%b %-d, %Y")

# ---------- load articles ----------
arts = []
for f in sorted(glob.glob("content/articles/*.md")):
    raw = open(f, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n(.*)", raw, re.S)
    meta = dict(l.split(": ", 1) for l in m.group(1).splitlines() if ": " in l)
    body_md = m.group(2).strip()
    meta["slug"] = re.sub(r"^\d+-", "", os.path.basename(f)[:-3])
    meta["topics"] = [t.strip() for t in meta.get("topics", meta["category"]).split(",")]
    meta["featured"] = meta.get("featured") == "true"
    words = len(re.sub(r"[#*|\-]", " ", body_md).split())
    meta["minutes"] = max(3, math.ceil(words / 200))
    meta["words"] = words
    meta["html"] = markdown.markdown(body_md, extensions=["tables"])
    arts.append(meta)
arts.sort(key=lambda a: (a["updated"], a["slug"]), reverse=True)
feat = next((a for a in arts if a["featured"]), arts[0])

# ---------- shared layout ----------
def head(title, desc, path, extra="", og_type="website"):
    full = title if title.startswith(BRAND) else f"{title} | {BRAND}"
    url = DOMAIN + path
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{esc(full)}</title>
  <meta name="description" content="{esc(desc)}">
  <link rel="canonical" href="{url}">
  <meta property="og:type" content="{og_type}">
  <meta property="og:site_name" content="{BRAND}">
  <meta property="og:title" content="{esc(full)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{url}">
  <meta name="twitter:card" content="summary">
  <meta name="google-adsense-account" content="{ADSENSE}">
  <link rel="stylesheet" href="/styles.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={ADSENSE}" crossorigin="anonymous"></script>
{extra}</head>
"""

def header(active=""):
    def a(href, label, key): return f'<a{" class=\"active\"" if active==key else ""} href="{href}">{label}</a>'
    return f"""<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">{BRAND}</a>
      <nav class="site-nav" aria-label="Main navigation">
        {a("/", "Home", "home")}
        {a("/#articles", "All guides", "")}
        {a("/#categories", "Topics", "")}
        {a("/about", "About", "about")}
        {a("/contact", "Contact", "contact")}
      </nav>
      <div class="header-actions">
        <button type="button" class="icon-button" data-theme-toggle aria-label="Toggle dark mode">◐</button>
        <a class="icon-button" href="/#articles" data-focus-search aria-label="Search guides">⌕</a>
      </div>
    </div>
  </header>
"""

FOOTER = f"""  <footer class="site-footer">
    <div class="container footer-inner">
      <p>Educational content only. Not insurance, legal, or financial advice.</p>
      <nav class="footer-links" aria-label="Footer navigation">
        <a href="/about">About</a> <a href="/contact">Contact</a> <a href="/privacy-policy">Privacy Policy</a> <a href="/terms">Terms of Use</a> <a href="/disclaimer">Disclaimer</a>
      </nav>
      <p class="copyright">© {datetime.date.today().year} {BRAND}. All rights reserved.</p>
    </div>
  </footer>
  <script src="/site.js" defer></script>
</body>
</html>
"""

def card(a):
    t = a["topics"][0]
    return f"""<article class="card" data-cat="{a['category']}" data-topics="{' '.join(a['topics'])}" data-search="{esc((a['title']+' '+a['summary']).lower())}">
  <p class="kicker">{TOPIC_LABEL.get(t, CAT_LABEL[a['category']])}</p>
  <h3><a href="/articles/{a['slug']}">{esc(a['title'])}</a></h3>
  <p class="card-summary">{esc(a['summary'])}</p>
  <p class="card-meta"><span>{a['minutes']} min read</span><span>Updated {fmt_date(a['updated'])}</span></p>
</article>"""

def write(path, content):
    with open(path, "w", encoding="utf-8") as fh: fh.write(content)

# ---------- article pages ----------
for i, a in enumerate(arts):
    url = f"/articles/{a['slug']}"
    ld = json.dumps({"@context":"https://schema.org","@type":"Article","headline":a["title"],"description":a["summary"],
        "dateModified":a["updated"],"datePublished":a["updated"],"wordCount":a["words"],"inLanguage":"en",
        "author":{"@type":"Organization","name":BYLINE,"url":DOMAIN+"/about"},
        "publisher":{"@type":"Organization","name":BRAND,"url":DOMAIN},
        "mainEntityOfPage":DOMAIN+url})
    bc = json.dumps({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"Home","item":DOMAIN+"/"},
        {"@type":"ListItem","position":2,"name":CAT_LABEL[a["category"]],"item":DOMAIN+"/#articles"},
        {"@type":"ListItem","position":3,"name":a["title"],"item":DOMAIN+url}]})
    extra = f'  <script type="application/ld+json">{ld}</script>\n  <script type="application/ld+json">{bc}</script>\n'
    prev_a = arts[i-1] if i > 0 else None
    next_a = arts[i+1] if i < len(arts)-1 else None
    rel = [x for x in arts if x["slug"] != a["slug"] and set(x["topics"]) & set(a["topics"])]
    rel = (rel + [x for x in arts if x["category"] == a["category"] and x not in rel and x["slug"] != a["slug"]])[:4]
    pager = ""
    if prev_a: pager += f'<a class="pager-link" href="/articles/{prev_a["slug"]}"><span class="pager-label">Newer article</span><span class="pager-title">{esc(prev_a["title"])}</span></a>'
    else: pager += "<span></span>"
    if next_a: pager += f'<a class="pager-link next" href="/articles/{next_a["slug"]}"><span class="pager-label">Older article</span><span class="pager-title">{esc(next_a["title"])}</span></a>'
    page = head(a["title"], a["summary"], url, extra, "article") + header() + f"""
  <main id="main" class="container narrow">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/#articles">All guides</a><span aria-hidden="true">/</span><span>{CAT_LABEL[a['category']]}</span></nav>
    <article class="article">
      <p class="kicker">{TOPIC_LABEL.get(a['topics'][0], CAT_LABEL[a['category']])}</p>
      <h1 class="article-title">{esc(a['title'])}</h1>
      <p class="article-meta"><span>By {BYLINE}</span><span>{a['minutes']} min read</span><span>Updated {fmt_date(a['updated'])}</span></p>
      <p class="lead">{esc(a['summary'])}</p>
      <div class="prose">
{a['html']}
      </div>
      <p class="note">This article is general education, not insurance or financial advice. Check your own policy documents or speak with a licensed professional before you decide. See our <a href="/about#standards">editorial standards</a>.</p>
    </article>
    <nav class="pager" aria-label="Article navigation">{pager}</nav>
    <section class="related"><h2 class="section-title">Related guides</h2><div class="grid">{''.join(card(x) for x in rel)}</div></section>
  </main>
""" + FOOTER
    write(f"articles/{a['slug']}.html", page)

# ---------- home ----------
n = len(arts)
home_ld = json.dumps({"@context":"https://schema.org","@type":"WebSite","name":BRAND,"url":DOMAIN+"/","description":"Plain-English guides to insurance and personal finance."})
tiles = "".join(f'<button class="category-tile{" tile-gold" if k in ("investing","insurance") else ""}" type="button" data-category-filter="{k}"><span class="tile-mark">{v[:2]}</span><span>{esc(v)}</span></button>' for k, v in TOPIC_LABEL.items())
home = head(f"{BRAND}: Plain-English Insurance and Finance Guides", f"{n} practical guides on insurance coverage, claims, budgeting, credit and saving, written in plain English.", "/",
            f'  <script type="application/ld+json">{home_ld}</script>\n') + header("home") + f"""
  <main id="main">
    <div class="container page-shell">
      <div class="content-column">
        <section class="home-intro">
          <p class="eyebrow">Insurance and finance, explained</p>
          <h1>Plain-English guides to insurance and personal finance</h1>
          <p>{n} practical articles on policy wording, claims, deductibles, budgeting, credit and saving. Free to read, no signup needed, and written to help you ask better questions before you buy or file anything.</p>
        </section>
        <section id="featured" class="featured-section" aria-label="Featured guide">
          <div class="featured-card">
            <div class="feature-art" aria-hidden="true">
              <span class="art-kicker">MONEY NOTES</span>
              <span class="art-title">BUILD<br>BETTER<br>HABITS</span>
              <span class="art-chart chart-one"></span><span class="art-chart chart-two"></span><span class="art-axis"></span>
            </div>
            <div class="featured-copy">
              <p class="eyebrow">Featured guide</p>
              <h2 class="featured-title">{esc(feat['title'])}</h2>
              <p class="feature-summary">{esc(feat['summary'])}</p>
              <div class="feature-footer">
                <a class="btn btn-primary" href="/articles/{feat['slug']}">Read full guide</a>
                <span class="byline">By {BYLINE} · {feat['minutes']} min read · Updated {fmt_date(feat['updated'])}</span>
              </div>
            </div>
          </div>
        </section>
        <section id="categories" class="category-section" aria-labelledby="categories-heading">
          <div class="section-heading-row"><h2 id="categories-heading">Browse by topic</h2><span class="section-rule" aria-hidden="true"></span></div>
          <div class="category-grid">{tiles}</div>
        </section>
        <section id="articles" class="articles" aria-labelledby="articles-heading">
          <div class="section-heading-row articles-heading-row"><h2 id="articles-heading">All guides</h2><p id="results-count" class="muted">{n} guides</p></div>
          <div class="toolbar">
            <div class="search-field"><label for="search-input" class="visually-hidden">Search guides</label><input id="search-input" class="search-input" type="search" autocomplete="off" placeholder="Search guides..."></div>
            <div class="chips" role="group" aria-label="Filter by topic">
              <button type="button" class="chip" data-filter="all" aria-pressed="true">All</button>
              <button type="button" class="chip" data-filter="insurance" aria-pressed="false">Insurance</button>
              <button type="button" class="chip" data-filter="finance" aria-pressed="false">Finance</button>
            </div>
          </div>
          <p id="empty-state" class="empty" hidden>No guides match your search.</p>
          <div id="article-grid" class="grid">{''.join(card(a) for a in arts)}</div>
        </section>
      </div>
      <aside class="sidebar" aria-label="Sidebar">
        <section class="side-card"><div class="side-title"><span></span><h2>About this site</h2></div>
          <p>{BRAND} is an independent library of plain-English guides on insurance and personal finance. Every guide is educational and written to help you read policies and make decisions with more confidence.</p>
          <p><a href="/about">How we write and fund the site</a></p></section>
        <section class="side-card"><div class="side-title"><span></span><h2>Start here</h2></div>
          <ul class="side-list">
            <li><a href="/articles/how-to-read-insurance-declarations-page">How to read your declarations page</a></li>
            <li><a href="/articles/annual-insurance-review-checklist">The annual insurance review checklist</a></li>
            <li><a href="/articles/how-to-file-an-insurance-claim">How to file an insurance claim</a></li>
            <li><a href="/articles/how-to-build-an-emergency-fund">How to build an emergency fund</a></li>
          </ul></section>
      </aside>
    </div>
  </main>
""" + FOOTER
write("index.html", home)

# ---------- static pages ----------
L = json.load(open("_archive/en.json", encoding="utf-8"))
def sections(prefixes): return "".join(f"<h2>{esc(L[p+'_heading'])}</h2><p>{esc(L[p+'_body'])}</p>" for p in prefixes)
STANDARDS = f"""<h2 id="standards">Editorial standards</h2>
<p>Every guide is written by the {BYLINE} to explain a single topic clearly and completely. We start from general, publicly available information such as standard policy structures, regulator guidance, and consumer education material, then rewrite it in plain language with concrete examples.</p>
<ul><li>We explain how things generally work and where they differ, rather than recommending a specific product or insurer.</li><li>We show our date of last update on every article and revise articles when rules or common practice change.</li><li>We do not accept payment to feature, rank, or praise any insurer, broker, or financial product.</li><li>If you spot an error, <a href="/contact">tell us</a>. We review corrections and update the article.</li></ul>"""
pages = {
 "about": ("About Insurance Tutor", L["about_intro"], sections(["about_what","about_how"]) + STANDARDS + sections(["about_disclaimer","about_ads"])),
 "privacy-policy": (L["privacy_title"], L["privacy_intro"], sections(["privacy_collect","privacy_storage","privacy_ads","privacy_rights","privacy_changes"])),
 "terms": (L["terms_title"], L["terms_intro"], sections(["terms_use","terms_info","terms_accuracy","terms_links","terms_liability","terms_changes"])),
 "disclaimer": (L["disclaimer_title"], L["disclaimer_intro"], sections(["disclaimer_not_advice","disclaimer_policy","disclaimer_figures","disclaimer_claims"])),
}
for key, (title, intro, body) in pages.items():
    write(f"{key}.html", head(title, intro, f"/{key}") + header(key) + f"""
  <main id="main" class="container narrow"><article class="static-page">
    <h1 class="article-title">{esc(title)}</h1><p class="lead">{esc(intro)}</p>
    <div class="prose">{body}</div>
  </article></main>
""" + FOOTER)

contact = head("Contact us", "Questions, feedback or corrections? Contact the Insurance Tutor team.", "/contact") + header("contact") + f"""
  <main id="main" class="container narrow"><article class="static-page">
    <h1 class="article-title">Contact us</h1>
    <p class="lead">Questions, feedback, or corrections? Send us a message or email us at <a href="mailto:{EMAIL}">{EMAIL}</a>. We read every message and aim to reply within a few business days.</p>
    <section class="contact-section">
      <form id="contact-form" class="contact-form" novalidate data-email="{EMAIL}">
        <div class="field"><label for="contact-name">Name</label><input id="contact-name" type="text" autocomplete="name" placeholder="Your name" required><p class="field-error" hidden></p></div>
        <div class="field"><label for="contact-email">Email</label><input id="contact-email" type="email" autocomplete="email" placeholder="you@example.com" required><p class="field-error" hidden></p></div>
        <div class="field"><label for="contact-message">Message</label><textarea id="contact-message" rows="6" placeholder="How can we help?" required></textarea><p class="field-error" hidden></p></div>
        <button type="submit" class="btn btn-primary">Send message</button>
        <p id="contact-status" class="form-status" role="status"></p>
        <p class="muted">We cannot give personal insurance, legal, or financial advice or help with an individual claim. For that, contact your insurer or a licensed professional.</p>
      </form>
    </section>
  </article></main>
""" + FOOTER
write("contact.html", contact)

# ---------- sitemap / robots / vercel ----------
today = datetime.date.today().isoformat()
urls = [("/",1.0,today),("/about",0.5,today),("/contact",0.4,today),("/privacy-policy",0.3,today),("/terms",0.3,today),("/disclaimer",0.3,today)] + [(f"/articles/{a['slug']}",0.8,a["updated"]) for a in arts]
write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"  <url><loc>{DOMAIN}{u}</loc><lastmod>{d}</lastmod><priority>{p}</priority></url>\n" for u,p,d in urls) + "</urlset>\n")
write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {DOMAIN}/sitemap.xml\n")
old_slugs = [a["slug"] for a in arts]
redirects = [{"source":"/index.html","destination":"/","permanent":True}]  # www/non-www redirect is handled by Vercel > Domains, NOT here
for s in old_slugs:
    redirects.append({"source":"/article.html","has":[{"type":"query","key":"slug","value":s}],"destination":f"/articles/{s}","permanent":True})
redirects.append({"source":"/article.html","destination":"/","permanent":False})
for old,new in {"about":"about","contact":"contact","privacy":"privacy-policy","terms":"terms","disclaimer":"disclaimer"}.items():
    redirects.append({"source":"/page.html","has":[{"type":"query","key":"page","value":old}],"destination":f"/{new}","permanent":True})
write("vercel.json", json.dumps({"cleanUrls":True,"trailingSlash":False,"redirects":redirects,
  "headers":[{"source":"/(.*)","headers":[{"key":"X-Content-Type-Options","value":"nosniff"},{"key":"Referrer-Policy","value":"strict-origin-when-cross-origin"}]}]}, indent=2))
print(f"built {n} articles; words avg {sum(a['words'] for a in arts)//n}")
