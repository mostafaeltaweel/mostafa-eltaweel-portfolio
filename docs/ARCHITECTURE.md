# Architecture — Data-Driven SSOT Portfolio

## 1. Why Data-Driven SSOT (Zero Dependencies)
Editing raw HTML and JS case-study objects separately caused content drift between cards, modals, counts, and SEO metadata. By centralizing every fact into `src/data/profile.json` and `src/data/projects.json`, a single Node 22 script (`scripts/build.mjs`):
1. Validates all required fields, URL safety, unique project IDs, and tier constraints.
2. Generates root `index.html` (for instant local inspection via `file:///`).
3. Assembles `_site/` containing only production assets (`index.html`, `src/styles/`, `src/scripts/`, `assets/`, `.nojekyll`, `robots.txt`).
4. Serializes a clean, XSS-escaped `#portfolio-data` JSON payload directly from the validated JSON to power the Case Study modals.

## 2. Two-Tier Anti-Dilution Showcase Strategy
```mermaid
flowchart TD
  DATA["src/data/\n(profile.json + projects.json)"] --> BUILD["scripts/build.mjs\n(Validate + Compile)"]
  BUILD --> SITE["index.html & _site/"]
  SITE --> T1["Tier 1: Live AI Products & Automation\n(5 Visible Projects)"]
  SITE --> T2["Tier 2: Enterprise SaaS, Analytics & Product\n(4 Visible Projects)"]
```

- **Tier 1 (`#projects`)** keeps AI recruiters focused strictly on **Agentic AI, RAG, LLM Automation, and Deep Learning/CV**.
- **Tier 2 (`#enterprise-builds`)** showcases **HMS (.NET 10 Multi-Tenant SaaS Pricing Engine)**, **Hotel Diagnostics & LangChain AI Agent**, **CardStudio 90×50 (300 DPI Canvas + Offline QR Engine)**, and **Data Professional Global Survey Analytics (PL-300)** as differentiating production engineering depth without diluting the headline.

## 3. CI/CD Pipeline (`.github/workflows/pages.yml`)
On every push to `main`:
1. `node scripts/build.mjs`
2. `node tests/verify-site.mjs`
3. Upload `_site/` artifact → Deploy to GitHub Pages.
