# NCERT EXAM DESIGNER (Classes 1 to 12)

A Google-inspired, zero-build web application for school teachers and examiners to design, calibrate, preview, and print NCERT examination papers across **Classes 1 to 12**.

## Quick Launch
- **Direct Open (No Server Required):** Double-click `index.html` or `Launch NCERT EXAM DESIGNER.bat` to open in Chrome, Edge, or Firefox.
- **Local Web Server:** Open any static server in this directory and visit `index.html`.

## Public Hosting & Monetization Setup
1. **Free Static Hosting:** Upload this folder to **GitHub Pages**, **Netlify** (drag-and-drop), **Cloudflare Pages**, **Vercel**, or **Render** — zero build step required.
2. **SEO & Search Indexing:** Update `https://example.com/` inside `robots.txt` and `sitemap.xml` to your live URL and submit `sitemap.xml` in Google Search Console.
3. **Google AdSense:** Uncomment the AdSense `<script>` tag in `index.html` and insert your `ca-pub-...` Publisher ID. Public visitors never see an earnings dashboard — only the clean sponsored ad units (`leaderboard-top`, `sidebar-partner`, `pre-print-banner`, `pre-print-sponsor`), all hidden automatically when printing via `@media print`.

## Key Features

- **Mandatory Examiner Login:** Requires a valid **10-digit Mobile Number**, **`@gmail.com` email address**, Examiner Name, and School Name (no Teacher ID required).
- **10%–100% Difficulty Cursor:** Interactive slider and clickable stops at `10%, 20%, 30%, 40%, 50%, 60%, 70%, 80%, 90%, 100%` that adjust the cognitive mix and regenerate unlocked questions.
- **All NCERT Books (Class 1–12):** Includes 122 NCERT textbooks across Foundational, Preparatory, Middle, Secondary, and Senior Secondary streams (both New NEP/NCF and Classic editions).
- **Light & Dark Mode:** Toggle cleanly between Google-style Light Mode and Dark Mode in the top-right header.
- **Revenue Ad Units Until Exam Print:** Ad slots display across the designer, library, and pre-print screens (`leaderboard-top`, `sidebar-partner`, `pre-print-banner`, `pre-print-sponsor`) and are automatically excluded from printed exam sheets (`@media print` and `.no-print`).
- **Exports & Printing:** Print / Save as PDF, Word (`.doc`), Markdown (`.md`), and `.json` backup, plus local draft saving.
