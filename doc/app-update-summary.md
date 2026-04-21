# Project Status: Merit Skills Academy (F&B Excellence)

## Context
Developing a high-fidelity, professional multi-page application for **Merit Skills Academy Sdn Bhd**, a premier Malaysian TVET training provider (Center Code: **L02145**) specializing in:
- **Culinary Arts & Pastry**
- **Food & Beverage Management**
- **Hospitality & Tourism**
- **RPEL/PPT Certification**

## Current State & Accomplishments
1.  **Architecture**: Fully migrated to **Nuxt 4** with a robust `pages/` directory structure and SPA routing.
2.  **Specialization**: Content is now accurately focused on the F&B and Hospitality sector based on the latest corporate profile.
3.  **UI/UX**:
    - Dual-language (ENG/BM) support across all pages.
    - Premium Dark Mode with consistent hover states and glowing accents.
    - Solid-background mobile navigation with slide-in animation.
    - **Navigation redesigned**: Consolidated from 7 to 4 top-level items (About Us, Programs, Services, Contact) with dropdown submenus.
    - **Variant F applied**: Inter font with slide-up background hover effect (75% height, highlighter-style) on desktop nav.
    - **Design Variants page** (`/design-variants`) created for comparing 6 font/hover combinations (A–F).
4.  **Backend Integration**:
    - Consultation form is linked to a Nitro API endpoint (`/api/consultation`).
    - API includes validation and is ready for MySQL database connection.
5.  **SEO & Discovery**:
    - Optimized with OpenGraph, Twitter Cards, and industry-specific keywords.
    - Corrected branding for "Merit Skills Academy" (JPK Center L02145).
6.  **Modular Pages**:
    - `Home`: Service overview and consultation.
    - `Programs`: Full-time (SLaPB) and Short courses.
    - `Infrastructure`: Facilities (Kitchens, Gardens) and Technical Resources (TEM).
    - `Events`: Professional timeline of academy milestones.
- `Accreditation`: JPK and Chefs Association certification showcase.
 - `Accreditation`: JPK and related certification showcase. Accreditation page completed with thumbnails, localized summaries and modal preview.
  
### Recent updates (2026-04-21)
- Accreditation page completed with entries for JPK (SLaPB, PPA-PPT), HRD Corp, PTPK, CompTIA, FeMAC, SME Corp, MSC, and license metadata.
- First-page thumbnails placed under `public/images/accreditation` and watermarked (MERIT.SKILLS.ACADEMY) to discourage reuse.
- Preview modal displays watermarked first-page images (no direct PDF download links exposed to users). Right-click is disabled on images.
- PPA-PPT uses an approval-letter thumbnail; No-Display items (SSM, MBIP, MOF) are labeled as restricted and do not expose previews.
- Translations updated; Vision & Mission updated to TVET-focused copy.
- Cleanup: removed temporary scripts and helper packages used during asset prep to reduce repo size.
7.  **Font Licensing**:
    - Replaced unlicensed `Bernard MT Condensed` with **Playfair Display** (Google Fonts, SIL Open Font License) for `font-brand` class.
    - All browser-rendered fonts are now legally free/open-source.
    - Logo PNG is unaffected (rasterized image).
8.  **Gateway Splash Screen** (`splash/`):
    - 3 original design variants (V1 corporate, V2 OLED glass, V3 Bento Grid).
    - 4 Stitch-based variants (V1 original, V2 fixed contrast, V3 with images, V4 glossy glass).
    - Abstract background images generated for hero and pathway cards.
    - All variants support light/dark mode toggle.
    - Hosting architecture: standalone HTML at `merit.edu.my/`, TVET Nuxt site at `merit.edu.my/tvet/`.
    - **Awaiting**: Regenerated background images (hero + 3 cards) — current PNGs have hard geometric shapes; prompts provided for smoother atmospheric replacements.
9.  **Deployment Infrastructure**:
    - `deploy.sh` — one-command deploy (git pull, npm ci, nuxt build, pm2 restart).
    - `ecosystem.config.cjs` — PM2 config (port 3000, localhost, auto-restart, log files).
    - `app.baseURL: '/v1/'` set in `nuxt.config.ts` for subdirectory hosting.
    - `.env.example` — environment variable template.
    - Nginx reverse-proxy config documented for `merit.edu.my/v1/ -> localhost:3000`.

## Tech Stack
- **Framework**: Nuxt 4 (Vue 3)
- **Styling**: Tailwind CSS
- **Theming**: @nuxtjs/color-mode
- **Server**: Nitro (built-in Nuxt server) + PM2 process manager
- **Data Extraction**: Mammoth (for .docx scraping)

## Next Steps for New Session
- **Database**: Install `mysql2` and configure `.env` to connect the inquiry form to the database.
- **Assets**: Upload actual images to replace placeholders like `[Facility_Kitchen_01]` and `[Certificate_JPK_L02145]`.
- **First deploy**: Clone repo on server, run `deploy.sh`, configure Nginx reverse proxy.
- **Splash screen**: Select final variant and polish for production deployment.

---
*Last Updated: February 13, 2026*
