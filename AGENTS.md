# AGENTS.md — Engineering Constitution (Mostafa Eltaweel Portfolio)

This file governs **every** human or AI coding agent editing this repository. Read it first before making any change.

---

## 1. Identity & Brand Single Source of Truth (SSOT)
- **Display Name:** `Mostafa Eltaweel` *(formal CV header: `Mostafa Mohamed Eltaweel`)*
- **Core Headline:** `AI Engineering | Agentic AI & LLMs | Python Automation | RAG`
- **Verified Contacts (NEVER invent or mix older numbers):**
  - Email: `mostafa.eltaweel000@gmail.com` *(3 zeros)*
  - Phone / WhatsApp: `+20 111 261 1898` (`https://wa.me/201112611898`)
  - Portfolio: `https://mostafaeltaweel.github.io/mostafa-eltaweel-portfolio/`
  - GitHub: `https://github.com/mostafaeltaweel`
  - LinkedIn: `https://www.linkedin.com/in/mostafa-eltaweel/`
  - Location: `Giza, Egypt (On-site / Hybrid / Remote)`
- **Unified Experience Timeline:**
  1. `Applied AI Engineer Intern` — **ITechPro-eg** (`Sep 2026 – Dec 2026`)
  2. `Applied AI & Data Analysis Specialist` — **Digilians (MCIT & Military Technical College)** (`Oct 2025 – Aug 2026`, 11 mos)
  3. `ERP Technical Support Specialist` — **DewanSoft** (`Jan 2025 – Sep 2025`, 9 mos)
  4. `Bachelor of Laws (LL.B.)` — **Faculty of Law, Cairo University** (`Sep 2019 – Jul 2022`)
- **Verified Credentials:**
  - Microsoft Certified: Power BI Data Analyst Associate (**PL-300**)
  - Microsoft Certified: Azure Data Fundamentals (**DP-900**)
  - Google Data Analytics Professional Certificate (Coursera)
  - IBM Machine Learning with Python (Coursera)
  - Applied AI & Data Analysis Professional Diploma (Digilians · MCIT & MTC)

---

## 2. Seven Non-Negotiable Engineering Invariants

1. **Single Source of Truth (`src/data/`):**
   - Edit **`src/data/profile.json`** and **`src/data/projects.json`** ONLY.
   - **NEVER** hand-edit root `index.html` or `_site/` — both are generated outputs of `node scripts/build.mjs`.
   - Case Study modals read strictly from `#portfolio-data` compiled from those JSON files, preventing drift.

2. **Zero Fabricated Metrics & Mandatory Scope Limits:**
   - Every quantitative claim (`315 passed tests`, `Recall@5 = 1.0000`, `8.4% CER`, `119,390 bookings`, `1.049M transactions`, `62 tables`, `300 DPI`) must originate from real verified code/docs/evals.
   - Every project case study MUST include an explicit **Scope & Limitations** statement (e.g., HMS is presented as an enterprise architecture case study without proprietary code; synthetic datasets are clearly labeled synthetic).

3. **Production-Only Staging & Executive Card Front Rule:**
   - Unlaunched or in-rebuild projects MUST set `"visible": false` in `src/data/projects.json` (excluded from public HTML and embedded AI KB). All active development/learning happens outside this repo inside `d:\Codex\Portfolio\production-lab\`.
   - Card fronts stay **CEO/HR scannable**: visual + title + 1 plain-English `summary` + 1 `impactBadge` + up to 4 compact tags + 2–3 clean buttons. Deep technical specs & limitations live inside `caseStudy` (opened by `Details`).
   - **Tier 1 (`tier: "core"`, `#projects`):** Core AI & Automation (5 visible: 1 Flagship Full-Width + 2×2 Grid).
   - **Tier 2 (`tier: "enterprise"`, `#enterprise-builds`):** Enterprise SaaS, AI Analytics, Product & BI (4 visible: balanced 2×2 Grid).

4. **Unified Obsidian Studio Visual Standard:**
   - Hero/flagship/key cards use cohesive 16:9 dark studio imagery (`#06090b` obsidian tone, subtle emerald `#10b981` / cyan `#06b6d4` / amber rim lights, zero garbled text).
   - Real authentic dashboard/product screenshots are preserved only where stronger proof is needed (`hotel-booking-diagnostics.jpg`, `electricity-theft.jpg`, `emolens.jpg`, `financial-fraud.png`).
   - All project thumbnails live under `assets/images/projects/`.

5. **Zero Secrets & Strict Git Hygiene:**
   - **NEVER** commit `.env`, API keys, client `.docx` files, raw dataset archives, `node_modules/`, `_site/`, `artifacts/`, or temporary logs.
   - **NEVER** embed API keys in browser code.

6. **Exact Case-Sensitive Asset Paths (Linux / GitHub Pages):**
   - Windows ignores file-name casing; GitHub Pages (Ubuntu) does NOT. Every path referenced in `src/data/*.json`, `src/templates/index.html`, `src/styles/main.css`, and `src/scripts/main.js` must match disk casing verbatim.
   - `tests/verify-site.mjs` enforces this on every build.

7. **Mandatory Verification Gate Before Reporting Done:**
   - Run `node scripts/build.mjs` AND `node tests/verify-site.mjs` (must exit `0`).
   - Visually inspect desktop (`1440px`) and true mobile (`390px`) screenshots after any layout, CSS, or image change.
   - Inspect `git status --short` to ensure zero unintended artifacts or legacy files remain.

---

## 3. Repository Map & Commands

```text
├── AGENTS.md                  # Engineering constitution (read first)
├── docs/ARCHITECTURE.md       # System design & Two-Tier rationale
├── src/
│   ├── data/
│   │   ├── profile.json       # Identity, stack, experience, credentials
│   │   └── projects.json      # Project entries + full case studies
│   ├── templates/index.html   # Mushdaq Minimal HTML template with placeholders
│   ├── styles/main.css        # Obsidian-glass responsive CSS
│   └── scripts/main.js        # Filters, modals, 3D avatar tilt
├── scripts/build.mjs          # Zero-dependency Node 22 SSOT compiler -> index.html & _site/
├── tests/verify-site.mjs      # Schema, count, case-sensitive paths & forbidden files test
├── assets/
│   ├── images/brand/          # portrait.png, logo-calligraphy-white.png
│   ├── images/logos/          # microsoft, google, ibm, digilians logos
│   ├── images/projects/       # 10 project showcase visuals
│   ├── downloads/             # Resume PDF, clean n8n zip, financial .pbix
│   └── videos/                # hotel-booking-diagnostics.mp4
└── .github/workflows/pages.yml # Build -> Verify -> Deploy _site/ only
```

### Commands
```bash
npm run build   # Runs node scripts/build.mjs (compiles root index.html + clean _site/)
npm test        # Runs node tests/verify-site.mjs (full automated gate)
```

---

## 4. Onboarding a New Project (4 Steps)
1. Save a cohesive 16:9 image under `assets/images/projects/<id>.png` (lowercase kebab-case).
2. Add the project object to `src/data/projects.json` with explicit `tier` (`"core"` or `"enterprise"`), `category`, `problem`, `approach`, `outcome`, `limitations`, `tech`, and `links`.
3. Run `npm run build && npm test` (auto-updates HTML, filters, counts, and case studies).
4. Visually verify desktop + mobile screenshots and sync the sibling GitHub Profile (`mostafaeltaweel/README.md`), `project-index.md`, Resume PDF, and LinkedIn Kit.

---

## 5. Cross-Platform Sync Contract
Every update to positioning, headline, contact info, credentials, timeline, or featured metrics MUST stay synchronized across:
1. This repository (`mostafa-eltaweel-portfolio`)
2. GitHub Profile repo (`mostafaeltaweel/README.md` + `projects/project-index.md`)
3. AI Engineering Resume (`assets/downloads/Mostafa-Eltaweel-Resume.pdf` + `mostafaeltaweel/docs/cv-ai-engineering.html`)
4. LinkedIn Brand Guide (`mostafaeltaweel/docs/linkedin-brand-guide.md`)
