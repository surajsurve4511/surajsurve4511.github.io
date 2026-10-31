# ⚡ Suraj Surve — AI & Robotics Engineer Portfolio Website

> Official developer portfolio of Suraj Prakash Surve (AI & Robotics Engineer, GATE 2026 DA Qualified), deployed globally on GitHub Pages. High-performance, zero-framework, self-contained single-file static showcase built with semantic HTML5, modern editorial CSS, and lightweight vanilla JavaScript.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 Client Viewport (GitHub Pages CDN)          │
│  ┌──────────────────┐  ┌────────────────┐  ┌──────────────┐ │
│  │ Warm Editorial   │  │ Light / Dark   │  │ Reduced-     │ │
│  │ Typography       │  │ Theme Switcher │  │ Motion Aware │ │
│  └─────────┬────────┘  └───────┬────────┘  └──────┬───────┘ │
└────────────┼───────────────────┼──────────────────┼─────────┘
             │                   │                  │
             ▼                   ▼                  ▼
┌─────────────────────────────────────────────────────────────┐
│                 Single-File Web Core (`index.html`)          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ • Hero & GATE 2026 DA National Credential Banner      │  │
│  │ • Selected Work: MANAS Humanoid, 6-DOF Arm, GrowBox   │  │
│  │ • Dynamic Project Filter (Robotics, AI, Apps)         │  │
│  │ • Stack & Verified Engineering Capabilities           │  │
│  │ • Career Timeline & Milestones                        │  │
│  │ • Certifications & Academic Credentials               │  │
│  │ • Formspree Asynchronous Contact Form                 │  │
│  └─────────────────────────────┬─────────────────────────┘  │
└────────────────────────────────┼────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                 Deployment & External Services              │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ • GitHub Pages (`surajsurve4511.github.io`)           │  │
│  │ • Formspree API (Asynchronous form dispatch)          │  │
│  │ • Google Fonts CDN (Instrument Serif, Geist, Mono)    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Key Features

- **Editorial Aesthetic**: Calmer, modern editorial design pairing `Instrument Serif` headlines with clean `Geist` and `Geist Mono` typography.
- **Dynamic Theme Engine**: Warm light and dark modes with automatic system detection (`prefers-color-scheme`) and persistent `localStorage` preference caching.
- **Self-Contained & Zero Overhead**: Entire application structure, styling, and logic reside in a single optimized `index.html` file — zero external build steps, bundlers, or heavy JavaScript frameworks.
- **Motion & Accessibility**: Fluid entrance reveals and ease-out animated counters powered by `IntersectionObserver` that gracefully adapt to `prefers-reduced-motion`.
- **Interactive Project Filtering**: Instant client-side filtering across Robotics, AI & GenAI, and Full-Stack Application categories.
- **Asynchronous Contact Pipeline**: Direct Formspree form integration with asynchronous AJAX submission and inline status feedback.
- **Verified Credentials**: Prominently features the GATE 2026 Data Science & Artificial Intelligence national qualification along with professional certifications.

---

## 💻 Tech Stack

| Category | Technology | Description |
|---|---|---|
| **Structure** | Semantic HTML5 | Accessible, SEO-optimized markup with complete OpenGraph metadata |
| **Styling** | Modern CSS3 | Embedded custom CSS variables, CSS grid/flexbox, `color-mix()`, `backdrop-filter` |
| **Typography** | Google Fonts | Instrument Serif, Geist, and Geist Mono |
| **Interactivity** | Vanilla JavaScript | IntersectionObserver scroll reveals, cubic ease-out counters, active nav spy, AJAX contact |
| **Form Service** | Formspree | Serverless contact form handling via Fetch API |
| **Hosting & CDN**| GitHub Pages | High-speed global edge distribution on branch `main` |
| **Live URL** | `https://surajsurve4511.github.io/` | Global production site |

---

## 📋 System Requirements & Local Preview

No build tools, package managers, or local dependencies are required.

```bash
# 1. Open directly in any web browser
# Linux:
xdg-open index.html

# macOS:
open index.html

# Windows:
start index.html

# 2. Or serve locally via Python
python3 -m http.server 8000
# Then visit http://localhost:8000
```

---

## 📂 Directory Structure

```
Portfolio/
├── AGENTS.md                        # Antigravity engineering rules & verification governance
├── README.md                        # Architectural documentation and guide
├── Suraj_Surve_Portfolio_Content.md # Portfolio content blueprint (git-ignored)
├── assets/                          # Media and document assets
│   ├── Resume.pdf                   # Official verified resume
│   ├── Suraj_Surve_Resume_Final.docx# Reference resume source
│   ├── Suraj_Surve_Resume_Final.pdf # Reference resume PDF
│   └── profile.jpeg                 # Editorial profile portrait
└── index.html                       # Self-contained portfolio single-page application
```

---

## 🛡️ Antigravity & Verified Engineering Stack

This project adheres to rigorous software engineering standards:

- **Architectural Integrity**: Strictly maintained single-file layout conforming to [AGENTS.md](AGENTS.md) rules.
- **Performance & Accessibility**: Respects user motion preferences (`prefers-reduced-motion`) and zero-layout-shift asset definitions.
- **Zero Framework Dependency**: Native browser capabilities eliminate CVE vulnerabilities associated with third-party NPM packages.

---

## 👤 Author & Attribution

- **Author**: Suraj Prakash Surve
- **Website**: [surajsurve4511.github.io](https://surajsurve4511.github.io/)
- **Contact**: [surajsurve02022@gmail.com](mailto:surajsurve02022@gmail.com)
