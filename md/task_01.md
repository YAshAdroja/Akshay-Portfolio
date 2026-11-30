# Akshay Adroja Portfolio — Website Specification & Work Plan (`task_01`)

## 1. Project Overview & Objectives
Build a clean, modern, responsive **Portfolio Website** for **Akshay Adroja** tailored to showcase drafting, design, and project capabilities while making all branding, images, and copy easy to replace or update after review.

### Why This Website Is Being Created (Core Goals)
- **Strengthen Profile:** Build a strong, credible online presence.
- **Market Presence:** Clearly demonstrate active presence and expertise in the market.
- **Local Work:** Attract local clients and on-site/regional opportunities.
- **International Drafting Work:** Capture remote and international drafting projects.
- **Goals & Past Work:** Showcase past achievements alongside future vision and goals.
- **Deliver Value to the Market:** Contribute meaningful, reliable drafting and design services.

---

## 2. Page Structure & Sections

### 2.1 Navigation Header
- Brand / Replaceable Logo (`Akshay Adroja` / Custom Logo)
- Smooth-scroll navigation links to:
  - **Home / Presentation**
  - **Work Library**
  - **Services & Pricing**
  - **About Us**
  - **Contact Support**

---

### 2.2 Presentation & Main Block (Hero Section)
The top landing section designed to create a strong first impression.
- **Primary Visual (Good Image):** Featured portrait of Akshay sourced from `usefulData/Akshay-pic.png` *(centralized & replaceable asset)*.
- **Past Work Highlight (Old Work Image):** Visual preview or collage showcasing previous/featured work *(sourced from `usefulData/` or `assets/`, replaceable)*.
- **Slogan / Good Thought:** A meaningful, inspiring quote, personal philosophy, or slogan line displayed prominently *(easily editable)*.
- **Call-to-Action:** Quick action buttons to *View Work*, *Contact / Email*, or *WhatsApp*.

---

### 2.3 Work Library (Portfolio Gallery)
A structured showcase of completed projects and drafting/design case studies.
- **Source Reference:** [Google Drive Portfolio Folder](https://drive.google.com/drive/folders/1cltjgKU2eoXaCNu6QV52C-cCj590141Q?usp=sharing) *(and Behance portfolio link)*
- Each project card / modal / detail view should include:
  - **Project Name:** Clear title of the work.
  - **Images:** Primary thumbnail and supporting project gallery images *(replaceable assets)*.
  - **Description:** Concise summary of the project scope, drafting/design tools used, and outcome.
  - **Story:** Background narrative explaining the client requirement, process, and final result.

---

### 2.4 Services & Pricing
Overview of offered services (including local & international drafting services) paired with a clear pricing table.
- **Services Provided:** List and brief descriptions of each service category (e.g., Drafting Services, CAD/Technical Drawing, Design Packages, Consultation).
- **Pricing Table:** Structured comparison table or pricing cards containing:
  - Plan / Package Name (e.g., Basic, Standard, Premium)
  - Price & Billing Basis (fixed / hourly / project-based — configurable)
  - Included Features & Deliverables
  - Action button (e.g., *Choose Plan* / *Inquire Now* linking to Contact Support)

---

### 2.5 About Us
Personal or studio introduction establishing trust, expertise, and global readiness.
- **Name:** `Akshay Adroja` *(brand/studio name configurable)*
- **Our Motto:** Core guiding principle or mission statement *(replaceable slogan)*.
- **Our Goals:** Local and international work goals, market contribution, and commitment to quality.

---

### 2.6 Contact Support & Direct Links
A dedicated section allowing local and international visitors/clients to reach out effortlessly.
- **Contact Form Fields:**
  - **Name** *(required)*
  - **Mobile Number** *(required, numeric/phone validation)*
  - **Email ID** *(required, valid email format)*
  - **Message** *(required, multi-line text area)*
- **Form Behavior:**
  - Client-side validation with clear error/success feedback messages.
  - Submit button (e.g., *Send Message*).
- **Direct Contact Details:**
  - **Email (Gmail):** `adrojaakshay@gmail.com`
  - **Phone (Calls Only):** `(+960) 7596367`
  - **WhatsApp:** `(+91) 88668 11778` *(with direct `wa.me` link)*
- **Useful Profile & Portfolio Links:**
  - **LinkedIn:** https://www.linkedin.com/in/akshayadroja/
  - **Behance:** https://www.behance.net/akshayadroja
  - **Himalayas:** https://himalayas.app/@akshayadroja
  - **Portfolio Drive:** https://drive.google.com/drive/folders/1cltjgKU2eoXaCNu6QV52C-cCj590141Q?usp=sharing

---

## 3. Theme & Visual Direction (Minimal Color, Maximum Presentation)
Inspired by architectural portfolio slide templates for a refined, gallery-grade presentation:

- **Design Philosophy:** Minimalist architectural editorial layout — generous whitespace, crisp grid alignment, clean hairline dividers, and focus on visual work without clutter.
- **Centralized Common Theme Tokens (`theme.css` / `:root` CSS Variables):**
  All colors, fonts, spacing, border radii, transitions, and container widths **must** be defined in a single common theme file (never hardcoded inside individual sections/components), so changing any color or visual rule updates the entire site from one place:
  - `--color-bg`: Warm Off-White / Alabaster (`#F8F7F4`)
  - `--color-surface`: Pure White (`#FFFFFF`)
  - `--color-surface-alt`: Soft Stone (`#F0EEE9`)
  - `--color-text`: Deep Charcoal (`#181818`)
  - `--color-text-muted`: Muted Slate Gray (`#666666`)
  - `--color-border`: Subtle Sand (`#E4E1DA`)
  - `--color-accent`: Warm Architectural Bronze / Graphite (`#8A6F4E` or `#2C2C2C`)
  - `--font-heading`, `--font-body`, `--space-*`, `--radius-*`, `--transition-*`
- **Typography & Presentation:**
  - High-contrast pairing (e.g., clean architectural Display Sans/Serif for headings + neutral Sans-Serif for body copy and specs).
  - Large editorial numbers/labels (`01`, `02`, `03`) matching portfolio slide spreads.
  - Subtle, smooth hover states and clean modal/lightbox presentation for project drawings & images.

### Portfolio & Theme Reference Links
- [Architecture Portfolio Reference — Slide #18](https://www.slideshare.net/slideshow/architecture-portfolio-50-professional-templates-3403/275511369#18)
- [Architecture Portfolio Reference — Slide #22](https://www.slideshare.net/slideshow/architecture-portfolio-50-professional-templates-3403/275511369#22)
- [Architecture Portfolio Reference — Slide #26](https://www.slideshare.net/slideshow/architecture-portfolio-50-professional-templates-3403/275511369#26)

---

## 4. Phased Implementation Plan

### Phase 1: Foundation, Common Theme & Reusable Architecture
- [ ] Set up clean project structure referencing `usefulData/` (including `usefulData/Akshay-pic.png` and future client-provided media/data) alongside organized `assets/` (`logo/`, `hero/`, `projects/`), `styles/` (`theme.css`, `common.css`), `components/` (shared reusable UI), and `config/` (centralized data).
- [ ] Define **all theme colors, typography, spacing, borders, and transitions** as common CSS variables in one `theme.css` file for instant site-wide color/style changes.
- [ ] Build **common reusable UI patterns/components** (shared Section Header with editorial index, Button variants, Card frame, Modal/Lightbox, Social/Contact Link pill, and Form Field) so layout and styling stay consistent and easy to maintain.
- [ ] Centralize all editable copy & assets (logo, slogan/thought, hero images, project items, services, pricing tiers, About Us, and contact details) in config/data files so everything can be updated easily after review.

### Phase 2: Header, Presentation Hero & About Us
- [ ] **Navigation Header:** Minimal top bar with replaceable logo and smooth-scroll section links.
- [ ] **Presentation & Main Block:** Editorial split-grid hero featuring primary image, past work visual preview, prominent slogan/good thought, and clean CTAs (*View Work*, *Email*, *WhatsApp*).
- [ ] **About Us:** Clean two-column architectural layout presenting Name (`Akshay Adroja`), Motto, and Local/International Drafting Goals.

### Phase 3: Work Library, Services & Pricing, Contact Support
- [ ] **Work Library:** Minimalist gallery grid where each project card opens a clean detail/story modal (Project Name, image gallery, technical description, project story) plus external links to Google Drive & Behance.
- [ ] **Services & Pricing:** Structured drafting/design service list paired with a clean, scannable pricing table (with inquiry CTA pre-filling or scrolling to contact).
- [ ] **Contact Support:** Validated contact form (`Name`, `Mobile Number`, `Email ID`, `Message`) alongside direct Call (`+960 7596367`), WhatsApp (`+91 88668 11778`), Gmail (`adrojaakshay@gmail.com`), and profile links.

### Phase 4: Review, Asset Replacement & Launch Readiness
- [ ] Review live site layout, spacing, and minimal presentation across desktop, tablet, and mobile.
- [ ] Replace placeholder logo, slogan lines, hero/old-work images, project case studies, and final pricing figures.
- [ ] Verify accessibility (contrast, `alt` text, keyboard navigation), SEO meta tags, and link behavior.

---

## 5. Content Management & Technical Guidelines
- **Single Source of Truth (Make Everything Common):**
  - **Theme & Colors:** Zero hardcoded hex colors in components or section styles — always reference common CSS variables from `theme.css`.
  - **Reusable UI Components:** Keep buttons, section headers, cards, modals, icons, and contact/social links as common shared components/utilities so future design or behavior updates apply everywhere automatically.
  - **Centralized Content & Assets (`usefulData/` + `assets/`):** Use `usefulData/` as the primary drop-in folder for Akshay's photos (e.g., `usefulData/Akshay-pic.png`) and supporting content/assets, linked via centralized `config/` data files alongside `assets/` so any image, logo, or text can be swapped without touching layout code.
- **Responsive Design:** Mobile-first layout working seamlessly across desktop, tablet, and mobile screens.
- **Performance & Accessibility:** Optimized images with `alt` text, semantic HTML landmarks, external links opening safely (`target="_blank" rel="noopener noreferrer"`), and accessible form labels.
