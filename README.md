# AAYURJEEV ANAM MEDICITY PRIVATE LIMITED — Static Next.js Site

This repository contains a static, frontend-only website built with Next.js (App Router) and Tailwind CSS.

Features:

- Static export (`output: "export"`)
- Tailwind CSS styling
- Pages: Home, Services, Packages, About, Contact
- Data stored in JSON files under `/data`
- Images sourced from Unsplash via external URLs (unoptimized image usage for static export)

Quick start:

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build and export static site:

```bash
npm run export
```

The exported static site will be in the `out/` folder and is ready to deploy to Netlify, GitHub Pages, or any static host.
