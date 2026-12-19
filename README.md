# Insurance Tutor

Static site. All pages are plain HTML (no JavaScript needed to read content).

- Edit/add articles: `content/articles/NN-slug.md` (front matter: title, summary, category, topics, updated)
- Regenerate: `pip install markdown && python3 build.py`, then commit and push. Vercel serves the files as they are.
- Set your real contact email at the top of `build.py` (EMAIL).
- `_archive/` holds the old JS-rendered version (not deployed).
