# Product Requirements Document (PRD): nandaarjuna.me

Personal portfolio web application for **Muhammad Nandaarjuna F.** (Full-Stack Software Engineer & Data Science practitioner), deployed on GitHub Pages at `/nandaarjuna.me/`.

---

## 1. Product Overview & Objectives

- **Purpose:** Present verified professional work experience, enterprise fullstack web builds, machine learning / MLOps case studies, peer-reviewed academic research, and PDF certifications in one responsive, accessible single-page experience.
- **Target Audience:** Engineering recruiters, hiring managers, and technical collaborators.
- **Key Experience Goals:**
  - Dual **Light Neumorphism** and **Dark Neumorphism** themes with full WCAG AA/AAA text contrast.
  - Tactile, interactive media inspection via accessible pop-up modals (no unnecessary page hops).
  - Lightweight MVC-inspired code organization (`models` -> `controllers` -> `components`) with zero external UI or animation library bloat.

---

## 2. Tech Stack & Tooling

| Layer | Technology | Version / Notes |
|---|---|---|
| **UI Library** | React (`react`, `react-dom`) | `^19.2.0` (Functional Components + Hooks) |
| **Language** | TypeScript | `~5.9.3` (`strict`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) |
| **Bundler** | Vite (`rolldown-vite`) | `7.2.5` (`base: "/nandaarjuna.me/"`) |
| **Styling** | Tailwind CSS + `@tailwindcss/postcss` | `^4.1.18` (CSS-first `@theme inline` + `@layer utilities`) |
| **Typography** | Google Fonts (`Outfit` + `Work Sans`) | Loaded with `preconnect` and `display=swap` |
| **Linting** | ESLint + `typescript-eslint` + `eslint-plugin-react-hooks` | ESLint `^9.39.1`, React Hooks `^7.0.1` |
| **CI/CD & Hosting** | GitHub Actions -> GitHub Pages | Node.js 24 actions (`checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v4`, `deploy-pages@v5`) |

Zero runtime third-party UI kits, icon packages, or animation libraries are installed; all icons (`src/components/Icons.tsx`) and transitions are implemented natively in SVG and CSS.

---

## 3. Software Architecture

```mermaid
graph LR
    M["Models (src/models/*): profile, experience, project, certificate"] --> C["Controllers (src/controllers/*): useThemeController, usePortfolioController, useModalDialog"]
    C --> V["Views (src/components/*): Navbar, Hero, WorkExperience, ExpandableMorphingRows, ProjectGallery, FannedCardStack, CertificationSection, Footer"]
    C --> MOD["Modals: WorkExperienceModal, ProjectModal, CertificateModal, ProfileModal"]
```

- **Models (`src/models/`):** Pure TypeScript interfaces, static domain datasets, and slug helpers (`profile.ts`, `experience.ts`, `project.ts`, `certificate.ts`).
- **Controllers (`src/controllers/`):**
  - `useThemeController.ts`: Manages `'light' | 'dark'` theme state, `localStorage` persistence (`nanda-theme`), `prefers-color-scheme` fallback, and `<html data-theme>` + `colorScheme` sync (paired with an inline FOUC-prevention script in `index.html`).
  - `usePortfolioController.ts`: Centralizes active project tab state, modal state (`selectedExperience`, `selectedProject`, `selectedCertificate`, `previewImage`, `hasOpenModal`), mutual-exclusion modal opening, focus restoration via `lastTriggerRef`, and mobile drawer state.
  - `useModalDialog.ts`: Shared modal lifecycle hook managing body scroll lock, `Escape` close, and `Tab`/`Shift+Tab` focus trapping across all 4 modal dialogs.
- **Views (`src/components/`):** Presentational components receiving data and callbacks via props.

---

## 4. Design System & Theming (`DESIGN.md`)

- **Light Neumorphism:** Base `#E6EBF2`, Highlight `#FAFCFF`, Shadow `#BFC9D7`, Ink `#0F1B2D` (14.43:1), Accent `#A83600` (5.49:1 on base; `#FFFFFF` on accent 6.58:1).
- **Dark Neumorphism:** Base `#0F0F0F`, Highlight `#222222`, Shadow `#040404`, Ink `#F4F4F5` (16.55:1), Monochrome Light Accent `#E6EBF2` (15.11:1 on elevated surface; `#0F0F0F` on accent 16.00:1).
- **Hover & Press Physics:** Pure borderless tactile depth (`border: 0` on neumorphic surfaces). Cards pop outward on hover (`translateY(-2px)`) and press inward (`inset`) on active; buttons recess gently inward on hover/press.
- **Modal Pop-Up Animation:** GPU-composited `180ms` backdrop fade + `240ms` spring scale/translate entrance (`prefers-reduced-motion` compliant).

---

## 5. Functional Requirements by Section

### 5.1 Header & Navigation (`Navbar.tsx`)
- Sticky neumorphic navigation bar with zoomed circular brand logo (`public/logo/logo_profile.jpeg`, `MN` fallback), 5 real section anchors (`#about`, `#experience`, `#projects`, `#certifications`, `#contact`), Light/Dark theme switch (`aria-pressed`), labeled mobile `Menu` drawer (`Escape` closable), and a keyboard `Skip to main content` link.

### 5.2 Hero & Portrait Preview (`Hero.tsx`, `ProfileModal.tsx`)
- Asymmetric 12-column introduction with role kicker, display name, project-aligned bio, primary CTA (`Resume` PDF download from `public/cv.pdf`), and secondary CTA (`Send an Email` -> `mailto:`).
- Softened studio portrait frame (`fetchPriority="high"`, explicit dimensions, tonal vignette) clickable to open a full uncropped pop-up preview modal.

### 5.3 Work Experience Overview & Detail Modal (`WorkExperience.tsx`, `WorkExperienceModal.tsx`, `ExpandableMorphingRows.tsx`)
- **Front View:** High-level clickable preview card displaying the company logo (`public/logo/mk.png`), role (**Staff Software Engineer** at **PT. Menumbar Kaltim**, `March 2026 - Present`), business-impact summary, 5 operational system pills (`GA-MS`, `HSE-MK`, `eFile`, `AXWEB2-MK`, `Telegram Bot`), and workflow inspection cue.
- **Detail Modal:** Opens with full summary, borderless Neumorphism vertical accordion (`ExpandableMorphingRows`) detailing **business process workflows** for all 5 enterprise systems (`GA-MS`, `HSE-MK`, `eFile`, `AXWEB2-MK`, `Automated Notification System`) with uniform rounded system icons and `Visit Website` links, Core Stack chips, and an interactive 3-photo gallery (`work_section1..3.jpeg`). Technical architecture details live in Projects & Case Studies.

### 5.4 Projects & Academic Milestone (`ProjectGallery.tsx`, `FannedCardStack.tsx`, `ProjectModal.tsx`)
- Accessible ARIA `tablist` (`ArrowLeft`/`ArrowRight`/`Home`/`End`) switching across 3 tabs:
  1. **Web Development (7 projects):** `GA-MS (Management System)`, `HSE-MK (K3LH Digital Portal)`, `E-File (Workforce Management)`, `Automated Notification System`, `Overtime Management System (SPL)`, `Agrolens`, `Badminton Court Rental System`.
  2. **Data Science & ML (5 projects):** `Agrolens`, `HR Analytics Project`, `Academic Analytics`, `Instagram Review`, `Loan Approval & Risk Assessment System`.
  3. **Academic Milestone (1 entry):** **Universitas Mulawarman** (`December 2025`, `GPA 3.76`, `unmul.webp`), SINTA 2 publication in **Journal of Soft Computing Exploration** (`YOLOv8` Precision `0.907`, mAP50 `0.924`, DOI `https://doi.org/10.52465/joscex.v7i1.19`), and clickable publication screenshot (`journal1.png`).
- **Fanned Card Stack (Arc / Depth Carousel):** Renders Web & Data projects directly on the active Light/Dark Neumorphism page surface with circular 5-card depth offsets (`|offset| <= 2` on desktop, `|offset| <= 1` and `170px x 170px` cards on `< 640px`), mouse wheel and pointer drag scrolling, keyboard Left/Right support, Previous/Next controls, click-to-center side cards, and click center card to open `ProjectModal`.
- **Project Modal:** Full detail screenshot, overview, key capabilities, tech stack icons, and conditional `Visit Website` / `View Source on GitHub` links.

### 5.5 Certifications Infinite-Loop Carousel (`CertificationSection.tsx`, `CertificateModal.tsx`)
- Seamless horizontal infinite-loop carousel displaying all 16 certificates using `deltaTime`-normalized `requestAnimationFrame` scroll wrapping (`firstSetRef.offsetWidth`) with cloned loop cards hidden from screen readers and `Tab` order.
- Includes `Prev`, `Pause/Play`, and `Next` controls, automatic pause on hover/focus/touch/modal-open, and default pause under `prefers-reduced-motion: reduce`.
- Clicking any card opens `CertificateModal` with an inline full-page PDF preview (`#page=1&view=Fit&navpanes=0&toolbar=0` via `encodeURI`), plus `Download PDF` and `Open PDF in New Tab` fallbacks.

### 5.6 Contact Footer (`Footer.tsx`)
- Grounded 2-column neumorphic card with direct email CTA (`mailto:muhammadnandaaf@gmail.com`), 4 external social tiles (`GitHub`, `LinkedIn`, `Instagram`, `WhatsApp`), copyright notice, and `Back to top` anchor.

---

## 6. Directory & Asset Structure

```text
nandaarjuna.me/
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD (Node 24)
├── DESIGN.md                      # Visual tokens & verified contrast matrix
├── index.html                     # Fonts, circular favicon script, and anti-FOUC theme script
├── public/
│   ├── certificate/               # 16 certification PDFs
│   ├── cv.pdf                     # Downloadable personal resume
│   ├── logo/                      # logo_profile.jpeg, mk.png, unmul.webp, issuer logos
│   ├── project_section/           # Project screenshots grouped by domain
│   ├── work_section/              # Work experience photos & system icons
│   └── pp.jpg                     # Hero profile portrait
└── src/
    ├── models/                    # profile.ts, experience.ts, project.ts, certificate.ts
    ├── controllers/               # useThemeController.ts, usePortfolioController.ts, useModalDialog.ts
    ├── components/                # UI views, ExpandableMorphingRows, FannedCardStack, Icons, and modals
    ├── App.tsx                    # Root composition wiring controllers to views
    ├── main.tsx                   # React root bootstrap
    └── index.css                  # Light/Dark Neumorphism CSS variables & utilities
```

---

## 7. Non-Functional Requirements

- **Accessibility (WCAG 2.2 AA):** Semantic landmarks (`header`, `nav`, `main`, `footer`), sequential headings (`h1 -> h2 -> h3 -> h4`), >= 44px touch targets, 3px `:focus-visible` outlines, modal focus traps + `Escape` + focus restoration, `aria-hidden="true"` on decorative icons, and `prefers-reduced-motion` support.
- **Resilience:** Empty states for every collection and error fallbacks for all portraits, logos, and screenshots.
- **Performance:** Intrinsic `width`/`height` dimensions on media, `fetchPriority="high"` on the Hero portrait, `loading="lazy"` on below-the-fold assets, and zero render-blocking third-party scripts.

---

## 8. Development & Deployment

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build production bundle into ./dist
npm run build

# Run ESLint
npm run lint
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which installs dependencies via `npm ci`, builds `./dist`, uploads the Pages artifact, and publishes to GitHub Pages (requires **Settings > Pages > Source: GitHub Actions**).
