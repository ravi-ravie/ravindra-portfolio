# Ravindra Singh — Portfolio Website: Content, Design and Build Specification

> **Document purpose:** A complete implementation brief for a coding agent. Treat the factual résumé and project details below as the source of truth. Treat the visual system, section order, component architecture and implementation recommendations as the agreed specification. Do not invent credentials, results, clients, testimonials, technologies or project functionality.

---

# 1. Project Overview

## 1.1 Objective

Build a polished, responsive, single-page personal portfolio for **Ravindra Singh**, positioned primarily as a **Frontend Developer**. The site should function as a professional résumé, selected-work showcase and contact point for recruiters and engineering teams.

The site must communicate three things quickly:

1. Ravindra builds real frontend applications, not merely static tutorial pages.
2. He has completed a three-month frontend development internship at Medorax and contributed to a healthcare ERP application.
3. His personal projects demonstrate work across personal finance, e-commerce, movie discovery and productivity interfaces.

The website must be easy to maintain. Project information, résumé copy, skills, education, experience, social links and contact information must be stored centrally in data files rather than scattered across JSX components.

## 1.2 Agreed direction

- **Visual direction:** Editorial minimalism.
- **Layout:** One continuous, vertically scrolling page.
- **Tone:** Restrained, professional, readable, quietly distinctive.
- **Palette:** Warm off-white, charcoal, soft grey and a muted olive/stone accent.
- **Typography:** A restrained sans-serif for body copy, paired with a subtle editorial serif for selected display headings.
- **Motion:** Small, purposeful transitions only. No distracting animation.
- **Primary audience:** Recruiters, hiring managers, founders and frontend engineering teams.
- **Primary role positioning:** Frontend Developer.

## 1.3 What the site is not

Do not turn this into a flashy template or a generic agency landing page. Avoid:

- Neon colours, saturated gradients, glowing borders or excessive shadows.
- Glassmorphism, 3D objects, particle backgrounds, animated blobs or custom cursors.
- Typewriter effects, constantly moving text, counters with invented statistics or autoplay carousels.
- Skill percentage bars, fake proficiency ratings or arbitrary progress scores.
- Fake testimonials, fabricated client logos, invented company metrics or made-up achievements.
- A backend, database, authentication system or dashboard. This is a static portfolio.
- Separate routes for About, Projects, Experience or Contact. Navigation must scroll to sections on the same page.

---

# 2. Source-of-Truth Résumé Content

The following is the approved content basis for the site. Copy may be edited for layout and clarity, but must retain the same factual meaning. Anything marked `[ADD BEFORE LAUNCH]` is missing information and must not be guessed.

## 2.1 Identity and professional headline

**Name:** Ravindra Singh  
**Preferred short name:** Ravi (optional; use only if it suits the design)  
**Professional title:** Frontend Developer  
**Supporting line:** Building responsive web applications with React and JavaScript.  
**Professional focus:** Frontend development, React applications, responsive interfaces, API integration and practical user experiences.

Avoid using “Full Stack Developer” as the primary title. It is acceptable to mention an interest in broader full-stack development in the About copy, but the principal positioning should remain frontend-focused.

## 2.2 Professional summary — résumé-ready version

> Frontend developer focused on building responsive, practical web applications with JavaScript and React. Completed a three-month Frontend Development Internship at Medorax, contributing to the user interface of a healthcare ERP application. Built independent projects covering personal finance, e-commerce, movie discovery and note management, with experience integrating APIs, working with Firebase and implementing browser-based data persistence. Interested in developing clear, reliable user interfaces and continuing to deepen frontend engineering skills.

Do not add claims about years of professional experience, performance improvements, user counts, revenue, production scale or leadership unless Ravindra later provides evidence for them.

## 2.3 About section — website copy

Suggested copy:

> I’m Ravindra, a frontend developer interested in building useful, well-considered web applications. I work primarily with JavaScript and React, and I enjoy turning product requirements into clear, responsive interfaces.
>
> I completed a three-month frontend development internship at Medorax, where I contributed to a healthcare ERP application. Alongside that experience, I have built independent projects in personal finance, e-commerce, movie discovery and productivity.
>
> I value practical problem-solving, readable interfaces and code that remains understandable as a project grows. I’m continuing to strengthen my React fundamentals while exploring broader application development.

Keep the About section compact. Do not turn it into a long personal biography.

## 2.4 Experience

### Frontend Developer Intern — Medorax

**Start date:** 6 July 2026  
**End date:** 6 October 2026  
**Duration:** 3 months  
**Domain:** Healthcare ERP software  
**Application:** Medorax healthcare ERP/admin application  
**Repository reference:** https://github.com/Medorax-Healthcare/medorax-erp-admin  
**Personal working branch previously used:** `ravi/module`  
**Public deployment:** Do not provide a live application link. The ERP is an internal/company application and no public demo URL has been supplied.

### Internship description — approved factual basis

During the internship, Ravindra worked on the frontend of a healthcare ERP application using React, Vite, Tailwind CSS and the existing Redux Toolkit-based application architecture.

Work included contributions to:

- Authentication-related interface work and application navigation.
- Inventory Management screens and related interface work.
- Global Search interface.
- Reports screens.
- Purchase Invoice interface.
- Purchase Order interface.
- Sidebar and navigation structure.
- Import/Export interface work. **This was UI implementation; do not claim that the complete import/export workflow or backend functionality was delivered.**
- Collaboration through Git and GitHub using feature branches in an existing codebase.

### Résumé bullet version

Use three to five bullets on the page, depending on available space:

- Contributed to frontend modules of a healthcare ERP application using React, Vite and Tailwind CSS.
- Worked on interfaces for Inventory Management, Global Search, Reports, Purchase Invoices and Purchase Orders.
- Contributed to authentication-related UI, sidebar navigation and application-wide interface structure.
- Implemented Import/Export UI components; the scope was frontend interface work rather than a complete end-to-end feature.
- Used Git and GitHub feature branches to work within an existing team codebase.

Do not describe Ravindra as the sole architect or owner of the ERP. Do not imply that every module listed was independently built from scratch. Use “contributed to”, “worked on” and “implemented interface components” where appropriate.

## 2.5 Education

**Bachelor of Computer Applications (BCA)**  
**Institution:** Canara College  
**Period:** 2024–2027  
**Status:** Expected completion in 2027

Do not invent a GPA, percentage, academic award, coursework list or graduation date beyond the expected year.

---

# 3. Projects — Verified Links and Descriptions

Show the personal projects in the Selected Work section. Recommended order: PennyDime, Shopio, Cinéma, Notes App. PennyDime should be the primary/featured project because it is the most substantial and demonstrates a broader application architecture.

All external URLs must be stored in the central data file, not hardcoded inside individual cards.

## 3.1 PennyDime — Personal Finance Application

**Live project:** https://pennydime.vercel.app/  
**GitHub repository:** https://github.com/ravi-ravie/pennydime  
**Category:** Personal Finance  
**Priority:** Featured project / first card

### Description

A personal finance application for recording and understanding income and expenses, managing budgets and monitoring savings.

### Features to describe

- Google authentication through Firebase Authentication.
- Cloud Firestore data persistence.
- Double-entry-inspired ledger structure for income and expense records.
- Budget management and budget pools.
- Emergency fund tracking.
- Financial analytics and reporting views.
- CSV and JSON data export.

### Technology associated with the project

- JavaScript
- React
- Vite
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- React Router (where used in the project)

Do not claim banking integrations, payment processing, automated bank synchronisation or financial advice functionality.

### Suggested project-card copy

> A personal finance application for tracking transactions, managing budgets and understanding spending. Built with React and Firebase, with ledger-based records, financial analytics and data export.

### Card actions

- `Live Project` → the deployed project URL.
- `Source Code` → the GitHub repository.

## 3.2 Shopio — E-commerce Application

**Live project:** https://shopio-shop.vercel.app/  
**GitHub repository:** https://github.com/ravi-ravie/Shopio  
**Category:** E-commerce

### Description

A responsive e-commerce frontend that retrieves product data from the Fake Store API and provides product discovery and cart interactions.

### Features to describe

- Product data retrieved from the Fake Store API.
- Live product search.
- Category filtering.
- Cart persistence.
- Dynamic price calculation.
- Responsive sidebar and mobile bottom-sheet interactions.

### Technology associated with the project

- HTML5
- CSS3
- JavaScript
- Fake Store API
- Browser storage for persisted cart state, where implemented

Important: The repository structure is a vanilla HTML/CSS/JavaScript application. Do not label Shopio as a React project unless the project is later rebuilt with React.

### Suggested project-card copy

> A responsive storefront with product search, category filtering and cart interactions, using the Fake Store API to populate the catalogue.

### Card actions

- `Live Project` → the deployed project URL.
- `Source Code` → the GitHub repository.

## 3.3 Cinéma — Movie Discovery Application

**Live project:** https://cinema-discover.netlify.app/  
**GitHub repository:** https://github.com/ravi-ravie/cinema-search  
**Category:** Movie Discovery

### Description

A movie search application that uses the OMDb API to retrieve film information.

### Features to describe

- Search for films using the OMDb API.
- Display movie posters and available film details.
- Dynamic results interface.
- Loading states and error handling.

### Technology associated with the project

- HTML5
- CSS3
- Vanilla JavaScript
- OMDb API
- Fetch/API integration

### Suggested project-card copy

> A movie discovery interface that searches the OMDb API and presents film information through a dynamic results experience, with loading and error states.

### Card actions

- `Live Project` → the deployed project URL.
- `Source Code` → the GitHub repository.

## 3.4 Notes App — Browser-Based Note Manager

**Live project:** https://todaynotesa.netlify.app/  
**GitHub repository:** https://github.com/ravi-ravie/Notes-App  
**Category:** Productivity

### Description

A lightweight notes application for creating, editing, deleting and searching notes, with browser localStorage persistence.

### Features to describe

- Create, edit and delete notes.
- Search notes by title or content.
- Note count display.
- Created and last-updated timestamps.
- Data persistence through browser localStorage.

### Technology associated with the project

- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage

### Suggested project-card copy

> A lightweight note manager with create, edit, delete and search functionality. Notes persist in the browser through localStorage.

### Card actions

- `Live Project` → the deployed project URL.
- `Source Code` → the GitHub repository.

## 3.5 Project accuracy rules

- Never invent a project's launch date, number of users, usage statistics, business impact or performance score.
- Do not describe a project as open source beyond the fact that its repository is publicly accessible.
- Do not imply that a live link is guaranteed to remain available. It is simply the supplied deployment URL.
- If a link becomes invalid, do not silently replace it with a guessed URL. Keep the value centralised and flag it for review.
- If project screenshots are added, they must be genuine screenshots of Ravindra's own applications. Do not use stock imagery or fabricated product screenshots.
- Do not display a Medorax ERP screenshot unless Ravindra has permission to publish it.

---

# 4. Skills and Technology Inventory

Use grouped labels, not percentage bars or proficiency ratings. A recruiter should be able to scan the stack quickly without being presented with an inflated inventory.

## 4.1 Core languages

- JavaScript (ES6+)
- HTML5
- CSS3

## 4.2 Frontend technologies

- React
- Vite
- Tailwind CSS
- Responsive web design
- Component-based UI development
- React Router

## 4.3 State and application patterns

- React hooks and component state
- Redux Toolkit — experience working within the existing Medorax application architecture
- Browser localStorage for client-side persistence

Do not present Redux Toolkit as Ravindra's principal speciality. It is appropriate to list it as practical exposure from the internship.

## 4.4 API, authentication and data

- REST API integration
- Fetch API
- Firebase Authentication
- Google OAuth through Firebase Authentication
- Cloud Firestore
- OMDb API
- Fake Store API
- CSV/JSON export

## 4.5 Tools and deployment

- Git
- GitHub
- Docker
- Vercel
- Netlify
- npm

Only display a tool as a skill if Ravindra can discuss how he has used it. Docker may be listed as a tool he has worked with, but do not imply professional DevOps ownership.

## 4.6 Skills section presentation

Recommended groups:

1. **Languages:** JavaScript, HTML5, CSS3
2. **Frontend:** React, Tailwind CSS, Vite, React Router
3. **Application & Data:** Firebase Authentication, Firestore, REST APIs, localStorage
4. **Tools:** Git, GitHub, Docker, Vercel, Netlify

Redux Toolkit can appear in a small “Additional experience” line or under Application & Data with no proficiency claim.

Do not include TypeScript, Next.js, Node.js, Express, MongoDB, PostgreSQL, Python, Java, or other technologies unless Ravindra explicitly confirms hands-on use later.

---

# 5. Recommended Portfolio Technology Stack

This section describes the **new portfolio website**, not the tools Ravindra has already used in every previous project. The coding agent must not merge these two categories when writing the résumé.

## 5.1 Core stack

| Technology | Role | Decision |
|---|---|---|
| React | Component-based interface | Use |
| Vite | Development server and build tool | Use |
| JavaScript | Application language | Use; do not introduce TypeScript for this build |
| Tailwind CSS | Utility-first styling and responsive layout | Use |
| `@tailwindcss/vite` | Tailwind CSS v4 integration with Vite | Use with Tailwind v4 |
| Motion (`motion`) | Subtle entrance and interaction animation | Use sparingly |
| `lucide-react` | Consistent line icons | Use |
| Native CSS scrolling | Smooth in-page anchor navigation | Use by default |
| Lenis (`lenis`) | Optional enhanced smooth-scroll engine | Do not install initially; add only if native scrolling proves insufficient |
| Vercel | Hosting and deployment | Use |
| Git and GitHub | Version control and source hosting | Use |

## 5.2 Installation direction

Create a React + Vite JavaScript project. Install Tailwind CSS v4 using its Vite plugin. Add Motion and Lucide React for the limited UI interactions and icon set.

Expected core dependencies:

```bash
npm install motion lucide-react
npm install tailwindcss @tailwindcss/vite
```

The exact Vite and React packages should be installed through the current Vite React template. Do not pin arbitrary package versions in this brief; use compatible stable releases at implementation time and commit the lockfile.

For Motion in React, import from:

```js
import { motion, useReducedMotion } from "motion/react";
```

Motion is the current package name and React entry point. Do not add the older `framer-motion` package as a second animation dependency.

## 5.3 Smooth scrolling with Lenis

## 5.3 Smooth scrolling with Lenis

Use Lenis as the primary smooth-scrolling solution for the entire single-page portfolio.

- Integrate Lenis with React using a reusable component or hook.
- Initialise and clean up the Lenis instance correctly.
- Use Lenis for smooth scrolling between section anchors.
- Account for the sticky navbar when calculating section destinations.
- Preserve native keyboard navigation, browser history and touch scrolling.
- Respect `prefers-reduced-motion` by disabling or simplifying smooth scrolling.
- Keep scrolling subtle and natural, without excessive inertia or scroll-jacking.
- Do not combine Lenis with CSS `scroll-behavior: smooth` or another smooth-scrolling library.

```css
html {
  scroll-behavior: smooth;
}

section[id] {
  scroll-margin-top: 6rem;
}
```

Also respect reduced-motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

Use Lenis as the smooth-scrolling engine throughout the portfolio. Integrate it properly with React and ensure it works with anchor navigation, sticky navbar offsets, keyboard navigation, browser history and touch scrolling. Respect `prefers-reduced-motion` by disabling or simplifying smooth scrolling when requested. Avoid excessive inertia, scroll-jacking or combining multiple smooth-scrolling systems. Keep scrolling natural, subtle and responsive.

## 5.4 Libraries not required

Do not add these without a concrete implementation need:

- React Router — the site has one page and uses anchor links.
- AOS — Motion is sufficient for a few reveal animations.
- GSAP — unnecessary for this restrained design.
- Three.js / React Three Fiber — no 3D scene is required.
- Swiper — no carousel is required.
- EmailJS or Formspree — not needed for a simple email link; consider only if a real contact form is requested later.
- Framer Motion separately — use `motion` instead.
- A component library such as MUI or Chakra — build the small design system with Tailwind and reusable components.
- A state-management library — no global application state is required.

---

# 6. Visual Design System

## 6.1 Overall visual language

The website should feel like a considered editorial page: generous whitespace, disciplined typography, a clear grid, quiet borders and restrained interaction. It must look professional without appearing sterile or overly decorative.

Use a light theme only for the initial release. Do not add a theme toggle unless there is a compelling reason later.

## 6.2 Colour palette

Use CSS variables so the palette can be changed centrally.

| Token | Suggested value | Usage |
|---|---|---|
| `--color-bg` | `#F5F4F0` | Main warm off-white background |
| `--color-surface` | `#FBFAF7` | Project cards and subtle surface panels |
| `--color-text` | `#252621` | Main text and headings |
| `--color-muted` | `#77786F` | Secondary text and metadata |
| `--color-border` | `#E2E0D8` | Fine separators and card borders |
| `--color-accent` | `#777F6B` | Muted olive accent for small highlights |
| `--color-accent-soft` | `#E9EAE2` | Very subtle accent surface |
| `--color-inverse` | `#F7F6F1` | Text on a dark footer/contact panel if used |

The palette is a starting point, not permission to introduce bright green, neon or saturated accent colours. Maintain sufficient contrast for readability. Use the accent sparingly: links, tiny markers, focus indicators and a few metadata details.

## 6.3 Typography

Suggested pairing:

- **Body and UI:** DM Sans (or a similarly neutral sans-serif).
- **Display accent:** Instrument Serif, used only for the main name or a small number of editorial headings.

Fallbacks must be defined. Load only the weights actually used. Do not use a decorative font for paragraph copy.

Recommended hierarchy:

- Hero name: 64–76px desktop, 42–50px mobile; tight line height.
- Section heading: 34–44px desktop, 28–34px mobile.
- Project title: 20–24px.
- Body: 15–17px, comfortable line height around 1.6–1.75.
- Eyebrow/metadata: 11–12px, uppercase or small caps with moderate letter spacing.

Avoid making every text element large. The hierarchy should come from spacing, weight and alignment rather than constant visual emphasis.

## 6.4 Layout and spacing

- Main content max width: approximately 1120–1180px.
- Main horizontal padding: 48–64px desktop; 24px tablet; 18–20px mobile.
- Section vertical spacing: approximately 112–144px desktop; 72–96px mobile.
- Project grid: two columns on wide screens; one column on small screens.
- Use a consistent spacing scale rather than arbitrary one-off margins.
- Keep paragraph line length around 60–75 characters where practical.
- Use thin, low-contrast borders rather than heavy shadows.
- Cards may have a restrained radius (roughly 10–14px); avoid excessive pill-shaped containers.

## 6.5 Buttons and links

Primary action:

- Charcoal background with warm off-white text.
- Modest radius, approximately 6–8px.
- Clear hover state with a very small colour shift.

Secondary action:

- Text link or transparent outlined control.
- Underline or subtle icon on hover.

Do not make every link a filled button. Keep project source/live actions visually subordinate to the project title and description.

## 6.6 Imagery

- Prefer real screenshots of PennyDime, Shopio, Cinéma and Notes App.
- Store images in `public/images/projects/`.
- Use compressed WebP or AVIF where possible, with useful alt text.
- Maintain consistent image aspect ratios across project cards.
- If a genuine screenshot is unavailable, use a typographic project panel with the project name and category. Do not substitute unrelated stock photos or fabricate screenshots.
- Do not publish Medorax internal screenshots without explicit permission.

---

# 7. Page Structure — Section-by-Section Specification

The page order must be:

1. Navigation
2. Hero
3. Selected Work
4. About
5. Experience
6. Skills
7. Education
8. Contact
9. Footer

The entire page is a single route. Each navigation link scrolls to an element ID.

## 7.1 Navigation

### Purpose

Provide a compact way to move through the page without competing with the content.

### Desktop layout

- Left: wordmark `RAVINDRA SINGH` or a minimal `RS.` monogram.
- Right: `Work`, `About`, `Experience`, `Skills`, `Contact`.
- Optional final link: `Resume PDF`, only if the actual PDF has been supplied and placed in the public folder.
- Keep the nav height around 64–76px.
- Use a sticky header with a subtle background and very restrained border/backdrop treatment. Avoid a thick shadow.

### Mobile layout

- Keep the wordmark on the left.
- Use an accessible menu toggle on the right.
- The menu must open and close with keyboard and pointer input.
- Close the menu after a section link is selected.
- Prevent the menu from covering the page with an oversized opaque panel.

### Behaviour

- Clicking a nav item scrolls to its section.
- Account for the sticky header using `scroll-margin-top`.
- Active-section highlighting is optional. If implemented, keep it subtle and do not add a complex scroll-tracking library.
- All controls need visible focus states.

## 7.2 Hero section

### Purpose

Communicate identity, role and value in a few seconds.

### Suggested copy

Eyebrow:

`FRONTEND DEVELOPER · JAVASCRIPT · REACT`

Main heading:

`Ravindra Singh.`

Supporting statement:

`I build responsive web applications with a focus on clear interfaces and practical user experiences.`

Secondary supporting line (optional):

`Frontend development · React · JavaScript · API integration`

Primary CTA:

`View selected work` → `#work`

Secondary CTA:

`Get in touch` → `#contact`

Optional availability line:

`Open to frontend opportunities`

Only show the availability line if it remains accurate. Store it as a single boolean/string in the central profile data so it can be removed without editing the component.

### Composition

- Left-aligned content, not centred by default.
- Generous top and bottom whitespace.
- No mandatory profile photo.
- No animated typing effect.
- Keep the hero visually quiet and make the name the strongest element.
- On desktop, the hero may use a two-column composition only if the second column adds useful information, such as a restrained availability/status panel. Do not add decorative filler.

## 7.3 Selected Work section

### Section heading

Eyebrow: `SELECTED WORK`  
Heading: `A few things I’ve built.`  
Intro: `Independent projects exploring finance, commerce, discovery and everyday productivity.`

### Layout

- Two-column card grid on desktop.
- Single-column stack on mobile.
- PennyDime should be visually featured, but do not make the other cards look unfinished.
- Each card contains a project image/preview, index number, category, title, compact description, stack tags and two links.
- Keep the card heights consistent where practical.
- Use a subtle hover border/translation only; no 3D tilt or cursor-following effects.

### Required card details

For each card, render:

1. Number (01, 02, 03, 04).
2. Project category.
3. Project title.
4. A maximum of two or three lines of description at normal desktop width.
5. Three to five relevant technology tags, not every dependency.
6. `Live Project` link.
7. `Source Code` link.

The full project descriptions and complete stacks can remain in the data file for future expanded project-detail work. Do not add a modal or separate project route in version one.

### Project order

1. PennyDime
2. Shopio
3. Cinéma
4. Notes App

### Link behaviour

- External links open in a new tab only if that behaviour is consistent across all external project actions.
- Add `rel="noopener noreferrer"` when using `target="_blank"`.
- Use meaningful accessible labels, not only icons.
- Ensure project links are not mistaken for section navigation.

## 7.4 About section

### Section heading

Eyebrow: `ABOUT`  
Heading: `A little about how I work.`

### Content

Use the approved About copy from Section 2.3. Split it into two or three short paragraphs.

### Supporting facts

A small facts column or horizontal metadata row may include:

- Focus: Frontend Development
- Primary tools: JavaScript and React
- Experience: 3-month Frontend Development Internship
- Current direction: Strengthening React and broader application-development skills

Do not invent years of experience or a numerical project count if the count may become stale. If project count is displayed, derive it from the projects array rather than hardcoding it.

## 7.5 Experience section

### Section heading

Eyebrow: `EXPERIENCE`  
Heading: `Where I’ve contributed.`

### Timeline/card content

**Frontend Developer Intern**  
**Medorax**  
**6 July 2026 — 6 October 2026**  
`3 months · Healthcare ERP`

Display the approved résumé bullets from Section 2.4. Keep the Import/Export limitation explicit in the detailed bullet or tooltip/case description if the UI copy is shortened.

### Visual treatment

- One strong experience entry is preferable to an artificially populated timeline.
- Use a thin vertical rule or simple bordered panel.
- Keep dates visible and aligned consistently.
- Do not add a fictional second employer, freelance client or internship.
- Do not link to an internal Medorax deployment.
- A link to the public company repository may be omitted from the visual card; do not expose the private working branch as a public case-study link unless it is confirmed publicly accessible and authorised for reference.

## 7.6 Skills section

### Section heading

Eyebrow: `TOOLKIT`  
Heading: `Tools I work with.`

### Layout

Use four restrained groups, each with a heading and plain text tags or short comma-separated items:

- Languages
- Frontend
- Application & Data
- Tools

Do not use skill bars, radial gauges, stars or “expert/intermediate/beginner” labels. Do not animate skill levels.

Use the technology inventory in Section 4 as the definitive source. Keep the data centrally editable.

## 7.7 Education section

### Section heading

Eyebrow: `EDUCATION`  
Heading: `Academic background.`

**Bachelor of Computer Applications (BCA)**  
Canara College  
2024–2027 · Expected completion in 2027

Use one compact entry. Do not add grades, awards or coursework that have not been supplied.

## 7.8 Contact section

### Section heading

Eyebrow: `CONTACT`  
Heading: `Have a role or a project in mind?`  
Supporting line: `I’m interested in frontend opportunities and thoughtful product work. You can reach me through the links below.`

### Contact methods

- LinkedIn: https://www.linkedin.com/in/ravindra-singh-index1/
- GitHub: https://github.com/ravi-ravie
- Email: `[ADD BEFORE LAUNCH — verified professional email address]`

Do not invent an email address. Once supplied, place it in the central data file and render it as a `mailto:` link. A copy-email action is optional; if implemented, show a brief accessible confirmation message.

### Contact form decision

Do not add a contact form in version one. A non-functional form is worse than a direct email link. If a working form is requested later, choose a real form service and configure it explicitly rather than pretending a front-end-only form sends messages.

## 7.9 Footer

- Display `© [current year] Ravindra Singh`.
- Derive the year dynamically in the footer.
- Include GitHub and LinkedIn links.
- Add a small `Back to top` anchor.
- Keep it minimal, with a fine top border and no oversized visual block.

---

# 8. Motion and Interaction Specification

Motion should support hierarchy and orientation, not become the subject of the website.

## 8.1 Permitted animations

- Hero content: a very slight fade/vertical reveal on initial load, once.
- Section headings: fade in with a small vertical offset when entering the viewport.
- Project cards: subtle staggered fade-in, once.
- Buttons and text links: small colour/border transition.
- Project cards: at most 2–3px lift on hover; no tilt or perspective.
- Mobile navigation: short opacity/height transition.

## 8.2 Motion constraints

- Prefer opacity and transform; avoid animating layout-heavy properties.
- Keep typical transitions around 180–450ms.
- Do not delay access to content until an animation completes.
- Ensure all important content remains visible if JavaScript animation fails.
- Respect `prefers-reduced-motion` using Motion's reduced-motion facilities and CSS.
- Disable hover-specific effects on touch devices where appropriate.
- Do not use scroll-jacking.
- Do not animate every paragraph, tag and icon independently.

## 8.3 Smooth scrolling

Lenis handles the website's smooth scrolling.

Motion is used separately for visual animations.

Do not use CSS scroll-behavior: smooth alongside Lenis.
Ensure smooth scrolling remains subtle, responsive and accessible.

---

# 9. Maintainable Content Architecture

This is a critical requirement. Future edits should be possible by changing one data file, not by searching through multiple components.

## 9.1 Recommended project structure

```text
ravindra-portfolio/
├── public/
│   ├── images/
│   │   ├── projects/
│   │   │   ├── pennydime.webp
│   │   │   ├── shopio.webp
│   │   │   ├── cinema.webp
│   │   │   └── notes-app.webp
│   ├── favicon.svg
│   ├── og-image.png                 # Add when a final social preview is designed
│   └── resume.pdf                   # Add only after the final PDF is supplied
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ButtonLink.jsx
│   │   ├── Container.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── SkillGroup.jsx
│   │   └── Reveal.jsx                # Small reusable Motion wrapper, if useful
│   ├── data/
│   │   └── portfolioData.js          # Single source of truth for editable content
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── WorkSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── EducationSection.jsx
│   │   └── ContactSection.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
├── package-lock.json
└── README.md
```

The agent may adjust filenames if necessary, but must preserve the separation of content data, reusable components and page sections.

## 9.2 Central data file

Create `src/data/portfolioData.js` with clearly named exports:

- `profile`
- `navigation`
- `socialLinks`
- `projects`
- `experience`
- `skillGroups`
- `education`
- `siteConfig`

Suggested shape:

```js
export const profile = {
  name: "Ravindra Singh",
  shortName: "Ravi",
  role: "Frontend Developer",
  eyebrow: "FRONTEND DEVELOPER · JAVASCRIPT · REACT",
  heroDescription:
    "I build responsive web applications with a focus on clear interfaces and practical user experiences.",
  about: [
    "I’m Ravindra, a frontend developer interested in building useful, well-considered web applications. I work primarily with JavaScript and React, and I enjoy turning product requirements into clear, responsive interfaces.",
    "I completed a three-month frontend development internship at Medorax, where I contributed to a healthcare ERP application. Alongside that experience, I have built independent projects in personal finance, e-commerce, movie discovery and productivity.",
    "I value practical problem-solving, readable interfaces and code that remains understandable as a project grows. I’m continuing to strengthen my React fundamentals while exploring broader application development."
  ],
};

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ravi-ravie",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ravindra-singh-index1/",
    icon: "linkedin",
  },
  // Add verified email only after Ravindra supplies it.
];

export const projects = [
  {
    id: "pennydime",
    number: "01",
    title: "PennyDime",
    category: "Personal Finance",
    description:
      "A personal finance application for tracking transactions, managing budgets and understanding spending.",
    highlights: [
      "Firebase Authentication and Firestore",
      "Ledger-based income and expense records",
      "Budgets, emergency fund and analytics",
      "CSV and JSON export",
    ],
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "Firebase"],
    liveUrl: "https://pennydime.vercel.app/",
    sourceUrl: "https://github.com/ravi-ravie/pennydime",
    image: "/images/projects/pennydime.webp",
    imageAlt: "PennyDime personal finance application interface",
    featured: true,
  },
  {
    id: "shopio",
    number: "02",
    title: "Shopio",
    category: "E-commerce",
    description:
      "A responsive storefront with product search, category filtering and cart interactions, using the Fake Store API.",
    highlights: [
      "Fake Store API product data",
      "Live search and category filtering",
      "Persistent cart interactions",
      "Responsive sidebar and mobile bottom sheet",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Fake Store API"],
    liveUrl: "https://shopio-shop.vercel.app/",
    sourceUrl: "https://github.com/ravi-ravie/Shopio",
    image: "/images/projects/shopio.webp",
    imageAlt: "Shopio e-commerce application interface",
    featured: false,
  },
  {
    id: "cinema",
    number: "03",
    title: "Cinéma",
    category: "Movie Discovery",
    description:
      "A movie discovery interface that searches the OMDb API and presents film information with loading and error states.",
    highlights: [
      "OMDb API search",
      "Movie poster and detail presentation",
      "Dynamic result rendering",
      "Loading and error handling",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "OMDb API"],
    liveUrl: "https://cinema-discover.netlify.app/",
    sourceUrl: "https://github.com/ravi-ravie/cinema-search",
    image: "/images/projects/cinema.webp",
    imageAlt: "Cinéma movie discovery application interface",
    featured: false,
  },
  {
    id: "notes-app",
    number: "04",
    title: "Notes App",
    category: "Productivity",
    description:
      "A lightweight note manager with create, edit, delete and search functionality. Notes persist in the browser through localStorage.",
    highlights: [
      "Create, edit and delete notes",
      "Search by title or content",
      "Created and updated timestamps",
      "localStorage persistence",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
    liveUrl: "https://todaynotesa.netlify.app/",
    sourceUrl: "https://github.com/ravi-ravie/Notes-App",
    image: "/images/projects/notes-app.webp",
    imageAlt: "Notes App interface",
    featured: false,
  },
];
```

The above is a starting data structure. The coding agent must complete the remaining exports using the factual content in this document. It must not duplicate the same content in JSX.

## 9.3 Future project workflow

When Ravindra wants to add a project:

1. Add one object to the `projects` array in `portfolioData.js`.
2. Provide a unique `id`.
3. Set the next display `number` or derive numbering from array position.
4. Add title, category and a concise description.
5. Add three to five truthful highlights.
6. Add the technologies actually used in that project.
7. Add a verified live URL and repository URL.
8. Add an image under `public/images/projects/` and set its path and alt text. If no real screenshot is ready, set `image: null` and let the card render its typographic fallback.
9. The project should appear automatically through the existing `.map()` rendering. No new project-specific JSX component should be necessary.

## 9.4 Future experience workflow

When Ravindra adds a job or internship:

1. Add an object to the `experience` array.
2. Include role, organisation, start date, end date, duration, domain, concise summary and bullet points.
3. Include a public company/project URL only when it is genuinely public and appropriate to share.
4. Add tools used in that role only when Ravindra confirms hands-on use.
5. Let the Experience section render the new entry from the array.

## 9.5 Future skills workflow

Add the new skill to the appropriate array within `skillGroups`. Do not change the SkillGroup component or create a separate hardcoded badge.

## 9.6 Future résumé and contact updates

- Update the email once in `profile` or `socialLinks`; all contact links should derive from that value.
- Update the résumé PDF by replacing `public/resume.pdf` with the approved current file.
- Show the Resume download link only when the file exists and has been supplied.
- Keep the LinkedIn and GitHub URLs in one place.
- Keep availability status in `siteConfig` so it can be turned off without altering JSX.

---

# 10. Component Responsibilities

## `Navbar.jsx`

- Read nav items from the navigation data.
- Render desktop and mobile variants accessibly.
- Manage only the small local state required for the mobile menu.
- Close the mobile menu after navigation.
- Use anchor links and section IDs.

## `HeroSection.jsx`

- Render profile eyebrow, name, role statement and calls to action.
- Read content from `profile` and `siteConfig`.
- Do not contain project or skill data.

## `WorkSection.jsx`

- Read the `projects` array.
- Render the section heading and project grid.
- Do not hardcode a project card in the section component.

## `ProjectCard.jsx`

- Accept a single project object as props.
- Render image or typographic fallback.
- Render category, number, name, description, technology tags and links.
- Handle missing image gracefully.
- Do not assume every project uses React.

## `AboutSection.jsx`

- Render approved profile/about paragraphs.
- Render concise facts only when present in data.

## `ExperienceSection.jsx`

- Render the `experience` array.
- Ensure date formatting is consistent.
- Render bullets as data-driven content.
- Avoid claiming that all work was completed independently.

## `SkillsSection.jsx` and `SkillGroup.jsx`

- Render the `skillGroups` array.
- Use plain labels or understated tags.
- Do not render progress bars or ratings.

## `EducationSection.jsx`

- Render the `education` array.
- Remain compatible with multiple future entries.

## `ContactSection.jsx`

- Render verified social links and email only when present.
- Do not render an empty mail link.
- Do not render a fake contact form.

## `Footer.jsx`

- Derive the current year dynamically.
- Render the same verified social links.
- Include a back-to-top link.

## `Reveal.jsx`

- Optional wrapper for repeated reveal behaviour.
- Keep the implementation small.
- Do not wrap every single element in an animation component.
- Respect reduced-motion preferences.

---

# 11. Responsive Behaviour

Design mobile intentionally; do not merely shrink the desktop layout.

## Large desktop: 1200px and above

- Content max width around 1120–1180px.
- Two-column project grid.
- Full horizontal navigation.
- Hero heading may reach 76px.
- Experience and About may use a two-column text/metadata layout.

## Tablet: approximately 768–1199px

- Reduce outer margins and section spacing.
- Keep two project columns only if cards remain readable; otherwise use one column.
- Preserve heading hierarchy.
- Keep navigation usable without wrapping awkwardly.

## Mobile: below approximately 768px

- Single-column project list.
- Mobile navigation menu.
- Hero heading around 42–50px.
- Buttons may wrap or stack.
- Stack About/experience metadata vertically.
- Ensure the page has no horizontal overflow.
- Keep comfortable touch targets (roughly 44px minimum where applicable).
- Use concise descriptions and readable tag wrapping.

Test at minimum widths of 360px, 390px, 768px, 1024px and 1440px.

---

# 12. Accessibility Requirements

- Use semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer` as appropriate.
- Exactly one primary `h1` for the page.
- Maintain a logical heading hierarchy.
- All interactive elements must be keyboard accessible.
- Provide visible `:focus-visible` states.
- Use descriptive link text and accessible names for icon-only controls.
- Add meaningful alt text to project screenshots. Decorative images should use empty alt text.
- Maintain sufficient text/background contrast.
- Do not rely on colour alone to communicate state.
- Respect `prefers-reduced-motion`.
- Ensure the mobile menu exposes its expanded/collapsed state to assistive technology.
- Ensure external links and buttons have adequate touch targets.

---

# 13. SEO, Metadata and Sharing

In `index.html`, configure:

- Page title: `Ravindra Singh — Frontend Developer`
- Meta description: `Portfolio of Ravindra Singh, a frontend developer building responsive web applications with JavaScript and React.`
- Theme colour matching the warm off-white page background.
- Favicon using a restrained `RS` mark or simple monogram.
- Open Graph title, description and preview image when `og-image.png` has been created.
- A canonical URL only after the final portfolio domain is known.

Do not invent a domain. The deployed Vercel URL can be used until a custom domain exists. Ensure the page title and description are not duplicated or left as the default Vite template.

---

# 14. Performance and Code Quality

- Use Vite production build and verify it completes without errors.
- Optimise project screenshots and avoid shipping unnecessarily large image files.
- Use lazy loading for project images below the fold.
- Avoid excessive animation libraries and unnecessary dependencies.
- Use reusable components, not one giant `App.jsx` file.
- Keep content in `portfolioData.js`.
- Keep design tokens in one global stylesheet or Tailwind theme configuration.
- Avoid duplicated data in multiple components.
- Remove unused starter files and default Vite branding.
- Ensure there are no broken external links or missing image assets.
- Keep the console free of avoidable warnings and errors.
- Do not introduce a backend or environment variables unless a later feature genuinely requires them.

---

# 15. Testing and Acceptance Checklist

The project is complete only when the following are verified.

## Content accuracy

- [ ] Name displayed as Ravindra Singh.
- [ ] Primary title is Frontend Developer.
- [ ] Medorax internship dates are exactly 6 July 2026 to 6 October 2026.
- [ ] Duration is shown as three months.
- [ ] Medorax work descriptions are accurate and do not overstate ownership.
- [ ] Import/Export is described as UI work only, not a completed end-to-end workflow.
- [ ] BCA at Canara College is shown as 2024–2027, expected 2027.
- [ ] All four personal project names and descriptions are accurate.
- [ ] Live project URLs match the exact supplied URLs.
- [ ] GitHub repository URLs match the exact supplied URLs.
- [ ] PennyDime is described as a personal finance application.
- [ ] Shopio and Cinéma are not incorrectly labelled as React projects.
- [ ] No fake statistics, testimonials, awards, client names or performance claims appear.
- [ ] No unverified email address is displayed.

## Design

- [ ] Editorial minimal design is consistent across all sections.
- [ ] Colours remain muted and easy on the eyes.
- [ ] No neon, saturated gradients, glassmorphism or excessive shadows.
- [ ] Typography hierarchy is clear.
- [ ] Whitespace and section rhythm are consistent.
- [ ] Project cards share consistent spacing and image ratios.
- [ ] No carousel or unnecessary decorative interaction exists.

## Functionality

- [ ] Every navigation link scrolls to the correct section.
- [ ] Sticky navigation does not obscure section headings.
- [ ] Mobile menu opens, closes and closes after selecting a section.
- [ ] All project live links work.
- [ ] All project repository links work.
- [ ] LinkedIn and GitHub links work.
- [ ] Email action appears only after a verified email is added.
- [ ] Resume download appears only after `resume.pdf` exists.
- [ ] Back-to-top link works.
- [ ] No non-functional contact form is shown.

## Responsive and accessibility

- [ ] No horizontal overflow at 360px, 390px, 768px, 1024px and 1440px.
- [ ] Text is readable at mobile sizes.
- [ ] All interactive elements are keyboard accessible.
- [ ] Focus states are visible.
- [ ] Reduced-motion setting is respected.
- [ ] Project images have correct alt text.
- [ ] Mobile navigation is accessible.

## Engineering

- [ ] `npm run build` succeeds.
- [ ] No avoidable console errors or React key warnings.
- [ ] Data is centralised in `src/data/portfolioData.js`.
- [ ] Adding a project requires only adding an object and optional image.
- [ ] Adding experience or skills does not require rewriting the section component.
- [ ] No unused dependency has been added without a reason.
- [ ] README includes install, development and deployment instructions.

---

# 16. Deployment and Repository Setup

## Repository

Suggested repository name: `ravindra-portfolio` or `portfolio`.

GitHub account: https://github.com/ravi-ravie

Create a dedicated public repository for the portfolio. Do not overwrite an existing project repository.

## Local commands

The final README should document the equivalent of:

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deployment

- Deploy the Vite app to Vercel.
- Connect the portfolio GitHub repository to Vercel.
- Configure automatic deployment from the production branch.
- Verify the deployed site over HTTPS.
- Add the custom domain later only if Ravindra purchases/configures one.
- Re-test all links after deployment.

---

# 17. Outstanding Information Before Public Launch

The coding agent should build around these omissions without fabricating values.

| Missing item | Required action |
|---|---|
| Professional email address | Ravindra must provide the exact address; then add it to the central data file. |
| Final résumé PDF | Add the approved PDF as `public/resume.pdf`; only then expose the download link. |
| Project screenshots | Capture genuine screenshots from the four deployed projects and place them in `public/images/projects/`. |
| Final portfolio URL | Use the Vercel deployment URL initially; add a canonical URL/custom domain only when confirmed. |
| Profile photograph | Optional. Do not block the build on a photo. The design works without one. |
| Medorax screenshots | Use only if Ravindra confirms he has permission to publish them. Otherwise use a text-based experience entry. |

Do not stop the build because these optional assets are absent. Render clean fallbacks and leave clear TODO comments in the data/configuration layer.

---

# 18. Implementation Sequence for the Coding Agent

Follow this order. Do not begin by adding animations or decorative effects.

1. **Project setup:** Create React + Vite with JavaScript and configure Tailwind CSS v4.
2. **Design tokens:** Establish colour, typography, width, spacing, border and radius tokens.
3. **Content model:** Create `portfolioData.js` and populate profile, projects, experience, skills, education and social links from this brief.
4. **Semantic skeleton:** Build the page sections in the specified order with correct IDs and heading hierarchy.
5. **Core components:** Create Navbar, SectionHeading, ProjectCard, SkillGroup, ButtonLink and Footer.
6. **Desktop layout:** Implement the editorial grid, hero spacing, project cards and experience layout.
7. **Responsive layout:** Adapt all sections for tablet and mobile; verify overflow and navigation.
8. **Real content and assets:** Add project links, copy and genuine screenshots when available.
9. **Interactions:** Add anchor scrolling, mobile menu behaviour and subtle Motion reveals.
10. **Accessibility:** Add focus states, semantic labels, alt text and reduced-motion handling.
11. **SEO:** Replace Vite defaults with the approved metadata and favicon.
12. **QA:** Complete the acceptance checklist and run a production build.
13. **Deployment:** Push to GitHub, connect Vercel and verify the production URL.
14. **Documentation:** Finish README with setup, content-update workflow and deployment notes.

---

# 19. Final Instructions to the Coding Agent

Build the site to this specification rather than substituting a generic portfolio template. Prioritise factual accuracy, typography, spacing, responsive behaviour and maintainability. Keep the visual design deliberately quiet. The website should look finished because its hierarchy and details are controlled, not because it contains many effects.

The most important maintainability requirement is that future edits to projects, skills, experience, education, links and profile copy can be made in `src/data/portfolioData.js` without modifying the layout components. Keep project cards data-driven and make missing images, email and résumé files degrade gracefully.

Before considering the task complete, inspect every section at desktop and mobile widths, verify all supplied links and check the final production build.

---

# 20. Reference Links

## Public profiles

- GitHub: https://github.com/ravi-ravie
- LinkedIn: https://www.linkedin.com/in/ravindra-singh-index1/

## Projects

- PennyDime — Live: https://pennydime.vercel.app/
- PennyDime — GitHub: https://github.com/ravi-ravie/pennydime
- Shopio — Live: https://shopio-shop.vercel.app/
- Shopio — GitHub: https://github.com/ravi-ravie/Shopio
- Cinéma — Live: https://cinema-discover.netlify.app/
- Cinéma — GitHub: https://github.com/ravi-ravie/cinema-search
- Notes App — Live: https://todaynotesa.netlify.app/
- Notes App — GitHub: https://github.com/ravi-ravie/Notes-App

## Internship reference

- Medorax ERP repository: https://github.com/Medorax-Healthcare/medorax-erp-admin

## Portfolio implementation references

- Motion for React installation: https://motion.dev/docs/react-installation
- Motion for React: https://motion.dev/docs/react
- Motion + Lenis integration reference (only if Lenis is added later): https://motion.dev/docs/lenis

