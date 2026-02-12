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
7.  **Font Licensing**:
    - Replaced unlicensed `Bernard MT Condensed` with **Playfair Display** (Google Fonts, SIL Open Font License) for `font-brand` class.
    - All browser-rendered fonts are now legally free/open-source.
    - Logo PNG is unaffected (rasterized image).

## Tech Stack
- **Framework**: Nuxt 4 (Vue 3)
- **Styling**: Tailwind CSS
- **Theming**: @nuxtjs/color-mode
- **Server**: Nitro (built-in Nuxt server)
- **Data Extraction**: Mammoth (for .docx scraping)

## Next Steps for New Session
- **Database**: Install `mysql2` and configure `.env` to connect the inquiry form to the database.
- **Assets**: Upload actual images to replace placeholders like `[Facility_Kitchen_01]` and `[Certificate_JPK_L02145]`.
- **Deployment**: Prepare for hosting at `merit.edu.my`.

---
*Last Updated: February 12, 2026*
