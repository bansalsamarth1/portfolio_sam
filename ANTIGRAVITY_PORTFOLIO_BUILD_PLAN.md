# Samarth Bansal — Interactive Engineering Portfolio

## Antigravity Master Build Plan

> **Purpose:** This file is the single source of truth for designing, engineering, testing, and deploying Samarth Bansal's portfolio website.
>
> **Execution rule:** Read the complete file once, then execute **one phase at a time**. Do not skip phases. Do not continue to the next phase while the current phase has failing acceptance criteria.
>
> **Core concept:** Build an interactive engineering lab where every important project visually behaves like the system that was built.

---

# 0. Agent Operating Contract

## 0.1 Mandatory behavior

Antigravity must:

1. Inspect the current repository before changing anything.
2. Read this entire plan before implementation.
3. Create and maintain a progress checklist in `docs/BUILD_STATUS.md`.
4. Execute only the currently requested phase.
5. Run the application after every meaningful implementation step.
6. Inspect the rendered result in the browser at desktop and mobile widths.
7. Capture screenshots after each completed phase.
8. Run type-checking, linting, and production build before marking a phase complete.
9. Fix failures before proceeding.
10. Prefer simple, maintainable implementation over visual tricks.
11. Preserve semantic HTML and accessible content even when JavaScript, WebGL, or animation is unavailable.
12. Report exactly what was created, what was verified, and what remains unresolved.

## 0.2 Anti-hallucination rules

Antigravity must **never invent**:

- Employment dates
- CGPA
- Department rank
- Application-selection statistics
- Project performance numbers
- Revenue or business-impact numbers
- Recruiter testimonials
- Client names
- Company logos
- Awards
- GitHub URLs
- Demo URLs
- LinkedIn URLs
- LeetCode URLs
- Email addresses beyond the supplied verified email
- Phone numbers for public display unless explicitly approved
- Screenshots of projects that do not exist
- Technologies not actually used in a project
- Fake terminal logs represented as real production logs
- Fake live activity, live users, live transactions, or live system status

When information is missing, use an explicit typed placeholder such as:

```ts
value: null,
status: "needs-verification",
```

In visible UI, either omit the item or label it clearly as a demonstration. Never expose raw placeholder text like `TODO` to production visitors.

## 0.3 Failure policy

If a command, dependency, browser test, animation, or production build fails:

1. Stop the current phase.
2. Identify the root cause.
3. Fix it without introducing a second library that duplicates the failed library's purpose.
4. Re-run the full phase verification.
5. Document the issue and resolution in `docs/BUILD_STATUS.md`.

Do not silence TypeScript, ESLint, hydration, accessibility, or runtime errors merely to make the build pass.

Forbidden shortcuts include:

- `any` used to bypass type design
- `@ts-ignore` without a written justification
- disabling ESLint rules globally
- hiding console errors
- wrapping large sections in `try/catch` without handling errors
- disabling SSR because of an avoidable client-component mistake
- replacing failed animations with unreviewed copied components

---

# 1. Product Definition

## 1.1 Product goal

Create a premium, memorable, production-ready portfolio that positions Samarth as:

> **A software engineer building distributed systems, AI-powered workflows, backend infrastructure, and data platforms.**

The website must help a recruiter, engineer, founder, or hiring manager understand within 20 seconds:

- Who Samarth is
- What kind of engineering work he does
- Which projects best prove his skills
- Why his work is technically difficult
- How to inspect the code or contact him

## 1.2 Experience goal

The portfolio should feel like a controlled engineering interface—not a generic résumé page and not a game.

The visitor should experience:

- Immediate clarity
- Strong typography
- Restrained futuristic aesthetics
- Small but satisfying interactions
- Project-specific demonstrations
- Fast navigation
- Excellent mobile behavior
- Respect for accessibility and reduced motion

## 1.3 Core brand concept

**Internal design name:** `SYSTEM/01`

**Primary name:** Samarth Bansal

**Primary role:** Software Engineer

**Primary headline:**

> Engineering systems that think, scale, and survive failure.

**Supporting line:**

> I build distributed platforms, AI automation workflows, backend infrastructure, and data products.

## 1.4 Design principles

1. **Proof over claims** — show architecture and behavior instead of unsupported adjectives.
2. **Interaction with meaning** — every major interaction should represent an engineering concept.
3. **Clarity before spectacle** — content must work before animation is added.
4. **One visual language** — do not combine unrelated template styles.
5. **Progressive enhancement** — static HTML first, enhanced behavior second.
6. **Performance is part of design** — visual ambition cannot destroy usability.
7. **Mobile is a first-class experience** — not a collapsed desktop afterthought.
8. **Reduced motion is a complete mode** — not merely shorter durations.

---

# 2. Verified Content and Unresolved Facts

## 2.1 Verified identity

```yaml
name: Samarth Bansal
public_role: Software Engineer
location: Delhi, India
email: bansalsamarth98@gmail.com
education:
  institution: Delhi Technological University
  degree: Bachelor of Technology in Engineering Physics
  period: 2023–2027
```

## 2.2 Facts requiring confirmation before production

Create `src/content/unresolved.ts` and keep these values out of public UI until confirmed:

```ts
export const unresolvedFacts = {
  cgpa: {
    candidates: ["9.13/10", "9.06/10"],
    status: "needs-verification",
  },
  devConsultancyDates: {
    candidates: ["May 2026 – Jul 2026", "Jun 2026 – Present"],
    status: "needs-verification",
  },
  devConsultancyWorkMode: {
    candidates: ["Onsite", "Remote"],
    status: "needs-verification",
  },
  linkedinUrl: null,
  githubProfileUrl: null,
  leetcodeUrl: null,
  finalResumeFile: null,
  personalDomain: null,
  publicPhoneApproved: false,
} as const;
```

## 2.3 Verified experience content

### Dev Consultancy

Use as the central professional experience, with dates hidden until confirmed.

Verified themes:

- Forward-deployed engineering
- Direct founder and client collaboration
- AI-assisted OCR and policy-document processing
- Structured policy-field extraction
- Field validation
- Standardized report generation
- Data extraction and workflow automation
- Responsive company website design and deployment
- Technical-design ownership
- Debugging, testing, edge cases, and delivery

Do not claim a specific percentage improvement unless evidence is supplied.

### Outlier AI

Safe wording:

> Selected through a technical coding assessment for generative-AI training work involving code evaluation, programming problem-solving, response validation, and software-engineering reasoning.

Do not imply completed paid work unless confirmed.

### AlgoUniversity

Verified themes:

- Software Developer Extern
- Online coding judge platform
- Backend execution
- Test-case evaluation
- Container security
- Debugging
- AWS deployment
- Iterative engineering feedback

## 2.4 Verified achievement content

Use only these claims:

- Selected in the top 1.4% of 40,000 applicants for AlgoUniversity's Accelerator Programming Camp
- Recognized in the AlgoUniversity Hall of Fame
- Solved 250+ DSA problems
- Solved 17+ advanced graph algorithms
- Perfect 10.0 SGPA in the fifth semester
- Department Rank 7

Do not display CGPA until the conflicting value is confirmed.

## 2.5 Project inventory

### Flagship projects

1. **MuleGraph** — Real-Time Fraud Detection and Transaction Monitoring
2. **AlgoJudge** — Multi-Language Online Coding Judge
3. **NexusPay** — Digital Payments and Ledger Platform
4. **Graphico** — Multi-Agent AI Data Analysis and Visualization
5. **AI Policy OCR** — Client Document Processing and Report Automation

### Supporting data projects

6. **Customer Behavior Analytics Pipeline**
7. **SQL Data Warehouse — Medallion Architecture**

---

# 3. Technology Baseline

## 3.1 Runtime and package manager

Use:

- **Node.js 24 LTS**
- **pnpm** through Corepack
- A committed `pnpm-lock.yaml`

Do not use Node.js Current for production.

Before installation:

```bash
node --version
corepack enable
pnpm --version
```

If pnpm is unavailable after Corepack, follow the official pnpm installation method. Do not use multiple package managers in the same repository.

Create:

```text
.node-version
```

with:

```text
24
```

Set the package manager field after installation using the exact installed pnpm version:

```json
{
  "packageManager": "pnpm@<ACTUAL_INSTALLED_VERSION>"
}
```

Do not guess the pnpm version. Read it from `pnpm --version`.

## 3.2 Framework

Use:

- **Next.js App Router**
- **React**
- **TypeScript in strict mode**
- **Tailwind CSS**
- **ESLint**
- `src/` directory
- `@/*` import alias

Initialize using the current official `create-next-app` command. First inspect available CLI flags:

```bash
pnpm create next-app@latest --help
```

Then create or configure the project with:

- TypeScript
- ESLint
- Tailwind CSS
- App Router
- `src/` directory
- Turbopack for local development
- import alias `@/*`

Do not use the Pages Router.

## 3.3 Dependency verification rule

Before adding any dependency:

1. Verify that the package is still maintained.
2. Confirm its current package name from official documentation or the package registry.
3. Use the latest stable release once during setup.
4. Commit the lockfile so the exact resolved version becomes deterministic.
5. Record the installed version in `docs/DEPENDENCIES.md`.

Never write a version number from memory.

## 3.4 Required runtime dependencies

Install only when the relevant phase begins.

### Foundation

```bash
pnpm add clsx tailwind-merge class-variance-authority lucide-react
```

Purpose:

- `clsx` — conditional class composition
- `tailwind-merge` — resolve Tailwind utility conflicts
- `class-variance-authority` — typed component variants
- `lucide-react` — consistent icon system

### Motion

```bash
pnpm add motion gsap
```

Purpose boundaries:

- `motion` — component transitions, presence, gestures, layout transitions, small scroll effects
- `gsap` + `ScrollTrigger` — only complex, pinned, coordinated storytelling sequences

Do not implement the same animation with both libraries.

### 3D

```bash
pnpm add three @react-three/fiber @react-three/drei
pnpm add -D @types/three
```

Use only for the hero network and MuleGraph visualization.

### Accessible interaction primitives

Prefer the shadcn CLI for a small, inspected set of components. Initialize only after the base visual tokens exist:

```bash
pnpm dlx shadcn@latest init
```

Add only the components actually used, likely:

```bash
pnpm dlx shadcn@latest add dialog sheet tooltip button separator
```

For the command palette:

```bash
pnpm add cmdk
```

Do not adopt a full default shadcn visual theme. Use its accessible behavior and restyle through project tokens.

### Theme

```bash
pnpm add next-themes
```

Modes:

- `system-dark` — primary experience
- `paper` — light technical-document mode

Use a stable HTML attribute such as `data-theme`, and prevent hydration mismatch.

### Validation and optional contact form

```bash
pnpm add zod
```

Add `resend` only if a working contact form is explicitly configured with a verified domain and environment variable:

```bash
pnpm add resend
```

Until then, use an email CTA and do not ship a fake form.

### Analytics

Add only at deployment:

```bash
pnpm add @vercel/analytics
```

Analytics must not be required for rendering.

## 3.5 Required development dependencies

```bash
pnpm add -D prettier prettier-plugin-tailwindcss
pnpm add -D @playwright/test @axe-core/playwright
pnpm add -D vitest jsdom @testing-library/react @testing-library/jest-dom
```

Optional, only when configured and used:

```bash
pnpm add -D @lhci/cli
```

## 3.6 Libraries not permitted by default

Do not add these unless a documented blocker proves they are necessary:

- Lenis or any smooth-scroll hijacking library
- React Spring
- Anime.js
- A second 3D renderer
- Spline runtime
- Large particle libraries
- Swiper for simple carousels
- Multiple icon libraries
- Multiple component systems
- A CMS
- Redux, Zustand, or another global state library
- A database
- Authentication
- A backend API solely for static portfolio content
- Aceternity UI, Magic UI, React Bits, or Hover.dev components copied without redesign

For local component state, use React state. For URL state, use the URL. For static content, use typed TypeScript files.

---

# 4. Architecture Rules

## 4.1 Rendering model

Use Server Components by default.

Use Client Components only for:

- Motion components
- Command palette
- Theme controls
- Project simulations
- WebGL canvases
- Browser-dependent capability checks
- Interactive filters or toggles

Do not add `"use client"` to pages or large layout trees merely because one child is interactive.

## 4.2 Progressive enhancement

Every page must expose meaningful content without:

- WebGL
- Motion
- GSAP
- JavaScript-triggered reveals
- Custom cursor

Rules:

- Text must be visible by default.
- Animation can enhance entry but must not be required to reveal content.
- Project links must remain normal anchors.
- Project case studies must be indexable HTML.
- Canvas scenes require an accessible text alternative.
- Reduced-motion users receive the complete information, not a reduced feature set.

## 4.3 Content model

All content must live outside visual components.

Create:

```text
src/content/site.ts
src/content/navigation.ts
src/content/experience.ts
src/content/projects.ts
src/content/achievements.ts
src/content/skills.ts
src/content/unresolved.ts
```

Use typed data structures and render them through components.

## 4.4 Project type

Create a strict project schema similar to:

```ts
export type ProjectCategory =
  | "distributed-systems"
  | "backend"
  | "ai"
  | "data"
  | "client-engineering";

export type ProjectLink = {
  label: "Source" | "Demo" | "Case Study";
  href: string;
  external: boolean;
};

export type ProjectMetric = {
  label: string;
  value: string;
  verified: boolean;
};

export type Project = {
  slug: string;
  order: number;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  problem: string;
  engineeringChallenge: string;
  architecture: string[];
  decisions: Array<{
    title: string;
    rationale: string;
  }>;
  failureModes: Array<{
    risk: string;
    mitigation: string;
  }>;
  technologies: string[];
  categories: ProjectCategory[];
  links: ProjectLink[];
  metrics: ProjectMetric[];
  featured: boolean;
  interaction:
    | "fraud-graph"
    | "code-runner"
    | "ledger"
    | "agent-loop"
    | "ocr"
    | "pipeline";
};
```

Runtime-validate content in development using Zod or compile-time `satisfies`, but do not add redundant runtime complexity if TypeScript is sufficient.

## 4.5 Route structure

Use:

```text
/
/work
/work/[slug]
/resume
```

Optional later:

```text
/lab
```

Do not create empty routes.

Use `generateStaticParams` for project routes and `notFound()` for unknown slugs.

## 4.6 Recommended repository structure

```text
.
├── docs/
│   ├── BUILD_STATUS.md
│   ├── CONTENT_VERIFICATION.md
│   ├── DEPENDENCIES.md
│   ├── DESIGN_SYSTEM.md
│   ├── MOTION_SYSTEM.md
│   ├── PERFORMANCE_BUDGET.md
│   └── TEST_PLAN.md
├── e2e/
│   ├── accessibility.spec.ts
│   ├── navigation.spec.ts
│   ├── projects.spec.ts
│   ├── responsive.spec.ts
│   └── reduced-motion.spec.ts
├── public/
│   ├── resume/
│   │   └── samarth-bansal-resume.pdf
│   ├── images/
│   │   ├── projects/
│   │   └── social/
│   ├── favicon.ico
│   └── site.webmanifest
├── src/
│   ├── app/
│   │   ├── work/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       ├── page.tsx
│   │   │       └── not-found.tsx
│   │   ├── resume/
│   │   │   └── page.tsx
│   │   ├── error.tsx
│   │   ├── global-error.tsx
│   │   ├── globals.css
│   │   ├── icon.tsx
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── analytics/
│   │   ├── command/
│   │   ├── cursor/
│   │   ├── layout/
│   │   ├── motion/
│   │   ├── projects/
│   │   ├── sections/
│   │   ├── simulations/
│   │   ├── three/
│   │   └── ui/
│   ├── content/
│   ├── hooks/
│   ├── lib/
│   │   ├── accessibility.ts
│   │   ├── constants.ts
│   │   ├── metadata.ts
│   │   ├── motion.ts
│   │   ├── projects.ts
│   │   └── utils.ts
│   ├── styles/
│   └── types/
├── tests/
│   ├── content.test.ts
│   └── utils.test.ts
├── .env.example
├── .gitignore
├── .node-version
├── components.json
├── next.config.ts
├── package.json
├── playwright.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── vitest.config.ts
```

Do not create every empty directory in advance. Create a directory when its first real file is added.

---

# 5. Visual Design System

## 5.1 Visual mood

The website should feel like:

- A premium engineering control surface
- A clean product-launch website
- A technical research document
- A personal software laboratory

It must not feel like:

- A gaming website
- A cyberpunk wallpaper
- A generic “purple developer portfolio”
- A dashboard template
- A component-library showcase
- A résumé pasted into cards

## 5.2 Theme tokens

Define semantic CSS variables in `globals.css`.

### System Dark

```css
:root,
[data-theme="system-dark"] {
  --background: #08090b;
  --surface-1: #0d0f13;
  --surface-2: #12151b;
  --surface-3: #191d24;
  --foreground: #f2f3f5;
  --muted-foreground: #9299a5;
  --subtle-foreground: #69717e;
  --border: rgba(255, 255, 255, 0.11);
  --border-strong: rgba(255, 255, 255, 0.2);
  --accent: #b7ff3c;
  --accent-foreground: #101704;
  --signal: #56d9ff;
  --danger: #ff676f;
  --warning: #f4c95d;
  --selection: rgba(183, 255, 60, 0.24);
}
```

### Paper

```css
[data-theme="paper"] {
  --background: #f3f1ea;
  --surface-1: #faf9f5;
  --surface-2: #ebe8df;
  --surface-3: #dfdbd0;
  --foreground: #111317;
  --muted-foreground: #626873;
  --subtle-foreground: #838995;
  --border: rgba(17, 19, 23, 0.14);
  --border-strong: rgba(17, 19, 23, 0.28);
  --accent: #506c00;
  --accent-foreground: #ffffff;
  --signal: #006d87;
  --danger: #a22d35;
  --warning: #805f00;
  --selection: rgba(80, 108, 0, 0.18);
}
```

Verify contrast rather than trusting these values blindly. Adjust only when measurement proves a failure.

## 5.3 Typography

Use:

- Display and body: **Space Grotesk**
- Technical labels and metadata: **JetBrains Mono**

Load using `next/font`.

Fallbacks:

```css
--font-sans: "Space Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;
--font-mono: "JetBrains Mono", "SFMono-Regular", Consolas, monospace;
```

Typography rules:

- Use large, controlled headings with strong line breaks.
- Keep body widths readable: approximately 60–72 characters.
- Use monospace for labels, not entire paragraphs.
- Do not use all caps for long content.
- Avoid excessive font-weight changes.
- Never animate every character of body text.

## 5.4 Spacing and layout

Use a consistent spacing rhythm based on 4px increments.

Recommended page container:

```text
max-width: 1440px
content padding desktop: 48–72px
content padding tablet: 28–40px
content padding mobile: 18–24px
```

Recommended section spacing:

```text
desktop: 128–176px
mobile: 80–112px
```

Use CSS Grid for structural layout. Use Flexbox for one-dimensional alignment.

## 5.5 Surfaces

Use surfaces sparingly.

Allowed:

- Thin borders
- Very subtle background separation
- One controlled glow near the hero visualization
- Fine grid or noise
- Small status lights

Avoid:

- Glass cards everywhere
- Heavy box shadows
- Gradient borders on every card
- Constant neon glow
- Rounded containers around every paragraph

## 5.6 Technical background

Implement the background with lightweight CSS:

- Fine grid using linear gradients
- Optional subtle radial highlight
- Low-opacity noise texture generated as a tiny local image or CSS pattern

Do not use a full-screen animated particle library.

## 5.7 Iconography

Use Lucide only.

Rules:

- Keep stroke widths consistent.
- Use text labels with unfamiliar icons.
- Do not use icons as decoration in every heading.
- GitHub, LinkedIn, and external links may use recognizable icons.

---

# 6. Information Architecture and Page Content

## 6.1 Global navigation

Desktop:

```text
SAMARTH / SYSTEM 01
Work
Experience
Capabilities
About
Contact
[Resume]
```

Mobile:

- Compact top bar
- Accessible sheet menu
- Resume CTA
- Theme control

Behavior:

- Sticky after the hero begins scrolling
- Uses backdrop only when content is behind it
- Active section indicator
- Keyboard accessible
- No horizontal overflow

## 6.2 Home page order

1. Intro gate, only for first visit and only if motion is permitted
2. Hero
3. Proof strip
4. Selected Systems
5. Client Engineering
6. Data Engineering Lab
7. Experience Log
8. Capability Constellation
9. About / Engineering Philosophy
10. Contact
11. Footer

## 6.3 Hero content

### Eyebrow

```text
SAMARTH BANSAL / SOFTWARE ENGINEER
```

### Headline

```text
Engineering systems that
think, scale, and survive failure.
```

### Supporting copy

```text
I build distributed platforms, AI automation workflows,
backend infrastructure, and data products.
```

### Primary actions

- Explore Systems → `#selected-systems`
- View Résumé → `/resume`
- GitHub → show only after URL is verified

### Status panel

Safe visible values:

- Delhi, India
- Open to software engineering opportunities — include only if approved
- 250+ DSA problems
- Department Rank 7

Do not claim “available now” unless current status is confirmed.

## 6.4 Proof strip

Use a responsive strip or wrapping grid containing:

- DTU
- Department Rank 7
- 10.0 SGPA
- Top 1.4% of 40,000 applicants
- AlgoUniversity Hall of Fame
- 250+ DSA Problems

Do not make the strip auto-scroll continuously on mobile. A slow marquee may be used on desktop only, with pause-on-hover and reduced-motion fallback.

## 6.5 Selected Systems

Order:

1. MuleGraph
2. AlgoJudge
3. NexusPay
4. Graphico

Each project must have:

- Number
- Title
- One-sentence problem statement
- One-sentence engineering distinction
- Technology group
- Source/demo links only when verified
- Meaningful project-specific preview
- Link to full case study

Do not use four identical cards. Use a consistent outer system but different internal visualization.

## 6.6 Client Engineering

Feature AI Policy OCR separately.

Content structure:

- Client problem
- Upload-to-report workflow
- Structured fields extracted
- Validation step
- Standardized report generation
- Delivery responsibilities

The visible demo must be labeled:

```text
INTERACTIVE PRODUCT SIMULATION
```

It must not expose or imitate real client data.

## 6.7 Data Engineering Lab

Show two compact case studies:

### Customer Behavior Analytics Pipeline

Pipeline:

```text
CSV → Pandas → Validation → PostgreSQL → SQL Analysis → Power BI
```

Safe facts:

- 3,900 customer records
- Category-wise median imputation
- Customer segmentation
- CTEs and window functions
- Interactive KPI dashboards
- Non-subscribers represented 73% of customers
- Clothing generated over $104K in revenue

### SQL Data Warehouse

Pipeline:

```text
CRM + ERP → Bronze → Silver → Gold → Dimensions and Facts
```

Safe facts:

- SQL Server
- Reusable DDL and ETL stored procedures
- Deduplication
- Null handling
- Standardization
- SCD Type 1 logic
- Data quality checks
- Customer and product dimensions
- Sales fact views

## 6.8 Experience log

Visual style: execution history / deployment log.

Entries:

- Dev Consultancy
- Outlier AI
- AlgoUniversity

Dates with conflicts must remain hidden or use a verified year only.

Each expanded entry should show 2–4 strong bullets. Avoid reproducing the entire résumé.

## 6.9 Capability constellation

Groups:

```text
CORE
Java · Python · JavaScript · SQL · C++

BACKEND
Spring Boot · Django REST Framework · Node.js · Express.js · REST · JWT

DISTRIBUTED SYSTEMS
Kafka · Kafka Streams · Event-Driven Architecture · Microservices
Idempotency · Retry/DLT Patterns · System Design

DATA
PostgreSQL · MongoDB · Neo4j · SQL Server
ETL · Medallion Architecture · Dimensional Modeling

INFRASTRUCTURE
AWS EC2 · Amazon ECR · Docker · Kubernetes · Helm · GitHub Actions

AI AND QUALITY
Microsoft AutoGen · OCR · Testcontainers · Integration Testing
```

Do not use percentage skill bars.

Hovering or focusing a technology should reveal which projects prove it. The relationship must also be available by keyboard and in static text on touch devices.

## 6.10 About section

Tone: concise, thoughtful, engineering-focused.

Suggested content direction:

> I enjoy building systems where correctness matters: transactions that cannot be duplicated, untrusted code that must be isolated, streaming pipelines that must recover from failure, and AI workflows that must validate their own output. I work comfortably from client problem discovery to architecture, implementation, testing, and deployment.

Do not add hobbies or personal details without supplied information.

## 6.11 Contact

Primary CTA:

```text
Have a difficult engineering problem?
Let's build the system behind it.
```

Actions:

- Email Samarth
- LinkedIn, once verified
- GitHub, once verified
- Download résumé, once final file is present

A contact form is optional. Do not show one unless it actually delivers messages and has spam protection.

---

# 7. Project Case Studies

## 7.1 Shared case-study structure

Every `/work/[slug]` page must include:

1. Hero summary
2. System problem
3. Engineering challenge
4. Architecture diagram
5. Key technical decisions
6. Failure modes and safeguards
7. Interactive demonstration
8. Technology stack
9. Source/demo links
10. Previous/next project navigation

## 7.2 Architecture diagrams

Use accessible SVG or HTML/CSS diagrams.

Rules:

- Keep labels readable on mobile.
- Add a textual architecture summary.
- Do not use screenshots of unreadable architecture tools.
- Use arrows consistently.
- Use accent colors semantically.
- Provide keyboard focus where nodes are interactive.

## 7.3 MuleGraph case study

### Positioning

A real-time fraud and mule-account detection prototype using event-driven processing and graph relationships.

### Verified stack

- Java 21
- Spring Boot 3
- Apache Kafka
- Kafka Streams
- Neo4j
- PostgreSQL
- Docker
- Kubernetes
- Helm
- GitHub Actions
- Testcontainers

### Verified engineering ideas

- Secured REST ingestion
- Asynchronous Kafka processing
- PostgreSQL persistence
- Fan-in anomaly detection
- Fan-out anomaly detection
- Shared-device relationships
- Shared-IP relationships
- Time-windowed Kafka Streams topology
- Neo4j graph projection
- Cypher traversal
- Circular fund-flow detection
- Idempotency
- Exponential-backoff retries
- Dead-letter topics
- Failure-safe processing
- Integration tests
- CI
- Container and Kubernetes packaging

### Interactive demo

Create a deterministic local simulation, not a real backend.

Controls:

- Start simulation
- Add normal transaction
- Add fan-out burst
- Add shared-device relationship
- Add circular flow
- Reset

Visual states:

- Normal edge: signal cyan
- Suspected anomaly: warning
- Confirmed rule match: danger
- Processed event: accent lime

Include a visible legend and a text log.

Do not label a user as criminal. Use “rule match” or “anomaly candidate.”

### Implementation approach

First version:

- SVG or Canvas 2D with deterministic node positions
- React state machine
- No physics engine

Enhanced version:

- React Three Fiber network in the hero or case study
- Procedural geometry only
- No imported 3D model
- Cap device pixel ratio
- Pause when not visible

## 7.4 AlgoJudge case study

### Verified stack

- Django REST Framework
- React
- PostgreSQL
- Docker
- Amazon ECR
- AWS EC2
- Vercel

### Verified engineering ideas

- Authentication
- Problem administration
- Test-case evaluation
- Submission history
- Leaderboards
- Compile-run-evaluate pipeline
- Real-time verdicts
- Isolated Docker containers
- Runtime limits
- Memory limits
- Process limits
- Network controls
- ECR publication
- EC2 deployment

### Interactive demo

Build a deterministic fake runner UI using bundled examples.

Allowed language options:

- C++
- Python

Flow:

```text
QUEUED
→ CONTAINER CREATED
→ LIMITS APPLIED
→ COMPILING
→ RUNNING TEST 1/3
→ RUNNING TEST 2/3
→ RUNNING TEST 3/3
→ ACCEPTED
```

Also include one controlled failure example:

```text
TIME LIMIT EXCEEDED
```

Never execute visitor code in the browser or backend for this portfolio demo.

## 7.5 NexusPay case study

### Verified stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- React
- JWT
- Tailwind CSS

### Verified engineering ideas

- Protected APIs
- Authentication
- Digital accounts
- Ledger-derived balances
- Account-state validation
- Peer-to-peer transfers
- Transaction notifications
- Idempotency-key validation
- MongoDB multi-document transactions
- Atomic debit and credit entries
- Duplicate-request prevention
- Partial-record prevention

### Interactive demo

Create a client-only double-entry ledger simulation.

Controls:

- Select sender
- Select recipient
- Enter preset amount
- Send transfer
- Repeat same request
- Trigger insufficient-balance state

Display:

- Debit entry
- Credit entry
- Transaction ID
- Idempotency key
- Commit state
- Balance before and after

The duplicate action should return:

```text
DUPLICATE REQUEST PREVENTED
ORIGINAL TRANSACTION RETURNED
```

Do not imply real money movement.

## 7.6 Graphico case study

### Verified stack

- Python
- Microsoft AutoGen
- Streamlit
- Pandas
- Docker

### Verified engineering ideas

- Natural-language request to visualization
- CSV upload and analysis
- Python code generation
- Isolated Docker execution
- Error diagnosis
- Iterative correction loop
- Multiple chart types

### Interactive demo

Use a small bundled dataset.

Preset prompts:

- Show revenue by category
- Compare monthly orders
- Find the highest-performing segment

Simulated stages:

```text
REQUEST RECEIVED
ANALYSIS AGENT PLANNING
CODE GENERATED
SANDBOX EXECUTION
VALIDATION
RESULT READY
```

Include one deterministic error-and-correction sequence.

Do not call an external AI API.

## 7.7 AI Policy OCR case study

### Verified ideas

- Policy-document upload workflow
- Structured field extraction
- Field validation
- Standardized report generation
- Unstructured-to-structured transformation
- Client requirement translation

### Interactive demo

Use one synthetic sample policy document made specifically for the portfolio.

Extract fields such as:

- Policy Number
- Insured Name
- Coverage Amount
- Policy Period
- Premium
- Validation Status

Flow:

```text
DOCUMENT RECEIVED
PAGE CLASSIFICATION
FIELD EXTRACTION
VALIDATION
REPORT GENERATED
```

The document must visibly say:

```text
SYNTHETIC DEMO DOCUMENT — NOT REAL CUSTOMER DATA
```

Do not upload or expose real client documents.

## 7.8 Data projects case study

A shared data-lab page may show:

- Ingestion
- Cleaning
- Validation
- Warehouse transformation
- Analytical SQL
- Dashboard output

Use simplified inline charts only when values are verified.

---

# 8. Motion System

## 8.1 General rule

Motion must communicate hierarchy, causality, or system state.

Do not animate simply because an element exists.

## 8.2 Motion tiers

### Tier 1 — CSS

Use CSS transitions for:

- Color
- Border
- Background
- Minor transform on hover
- Focus states

### Tier 2 — Motion

Use Motion for:

- Section entry
- Mobile menu presence
- Command palette presence
- Shared-layout project transition
- Button press feedback
- Tooltip and popover transitions
- Small SVG path reveals
- Counters when meaningful

### Tier 3 — GSAP ScrollTrigger

Use GSAP only for:

- One pinned project-story sequence
- One architecture pipeline sequence
- Coordinated multi-step transformation that Motion would make overly complex

Maximum two ScrollTrigger-heavy sections on the entire site.

Always clean up GSAP context on unmount.

### Tier 4 — React Three Fiber

Use only for:

- Hero system graph
- MuleGraph enhancement

No other section should need WebGL.

## 8.3 Timing tokens

Create `src/lib/motion.ts`:

```ts
export const duration = {
  instant: 0.12,
  fast: 0.2,
  normal: 0.35,
  slow: 0.6,
  cinematic: 0.9,
} as const;

export const ease = {
  standard: [0.22, 1, 0.36, 1],
  enter: [0.16, 1, 0.3, 1],
  exit: [0.7, 0, 0.84, 0],
} as const;
```

Adjust only after visual testing.

## 8.4 Reduced motion

When `prefers-reduced-motion: reduce`:

- Skip intro sequence
- Disable parallax
- Disable custom cursor
- Remove scrubbing and pinning
- Replace 3D hero with a static SVG network
- Show all text immediately
- Keep state changes understandable without movement
- Preserve hover/focus color feedback

Test reduced motion in Playwright.

## 8.5 Intro sequence

Maximum duration: approximately 900ms.

Possible labels:

```text
INITIALIZING SYSTEM/01
LOADING PROJECT INDEX
SYSTEM READY
```

Rules:

- First session only, if a session mechanism is later approved
- Always provide Skip
- Do not block content fetching
- Do not show on reduced motion
- Do not show on every navigation
- Initial implementation may omit session persistence to avoid unnecessary storage; first ensure the sequence can be disabled

## 8.6 Custom cursor

Implement only after all core functionality is complete.

Rules:

- Desktop fine-pointer devices only
- No cursor replacement on touch
- Native cursor remains available if script fails
- Disable for reduced motion
- Do not create input lag
- Labels limited to `VIEW`, `RUN`, and `OPEN`
- Do not cover focused elements

The custom cursor is a polish feature, not a phase blocker.

---

# 9. WebGL and 3D Specification

## 9.1 Scene goal

Create a subtle system graph that suggests:

- Accounts
- Transactions
- Devices
- Services
- Data movement
- Anomaly paths

It should visually support the headline, not dominate it.

## 9.2 Scene constraints

- Procedural nodes and lines only
- No GLTF assets
- No large textures
- No postprocessing by default
- No bloom until performance is proven
- Limit node count
- Limit animated particles
- Cap DPR, for example `[1, 1.5]`
- Use `frameloop="demand"` where possible; otherwise pause when offscreen
- Dynamically import the Canvas with SSR disabled
- Render only after idle or after critical hero content is visible
- Provide an SVG fallback
- Handle `webglcontextlost`

## 9.3 Input behavior

- Very small pointer-based camera response
- No forced camera rotation
- No scroll hijacking
- Touch users receive tap-based states or static visualization
- Keyboard users can access the same system explanation through controls and text

## 9.4 Performance fallback tiers

### Tier A

Full procedural 3D network for capable desktop devices.

### Tier B

Simplified Canvas or SVG network for lower-power desktop and tablets.

### Tier C

Static accessible SVG for mobile, reduced motion, unsupported WebGL, or failed context.

Capability detection must never fingerprint users or block content.

---

# 10. Component Specification

## 10.1 Layout components

```text
SiteHeader
MobileNavigation
SiteFooter
PageContainer
Section
SectionHeader
SkipLink
ThemeToggle
ResumeButton
ExternalLink
```

## 10.2 Section components

```text
HeroSection
ProofStrip
SelectedSystemsSection
ClientEngineeringSection
DataLabSection
ExperienceLogSection
CapabilityConstellationSection
AboutSection
ContactSection
```

## 10.3 Project components

```text
ProjectFeature
ProjectPreview
ProjectMetadata
ProjectLinkGroup
ArchitectureDiagram
DecisionList
FailureModeTable
ProjectPagination
```

## 10.4 Simulation components

```text
FraudGraphSimulation
CodeRunnerSimulation
LedgerSimulation
AgentLoopSimulation
OcrSimulation
DataPipelineSimulation
SimulationStatus
SimulationLog
SimulationControls
```

All simulations must:

- Use deterministic local data
- Have a Reset action
- Have an accessible status region
- Work by keyboard
- Avoid timers longer than necessary
- Cancel timers on unmount
- Be testable without relying on exact animation timing

## 10.5 UI primitives

```text
Button
Badge
Tooltip
Dialog
Sheet
Separator
Kbd
StatusDot
MonoLabel
```

Do not build a generic card component that is then used for every section.

---

# 11. Responsive Design Rules

## 11.1 Target widths

At minimum inspect:

- 1440 × 900
- 1280 × 800
- 1024 × 768
- 768 × 1024
- 430 × 932
- 390 × 844
- 360 × 800

## 11.2 Mobile changes

On mobile:

- Static or simplified hero visual
- No custom cursor
- No pinned horizontal-scroll storytelling
- Project previews become vertically stacked
- Command palette remains available through a button
- Proof strip wraps instead of running continuously
- Skill relationships become tap-to-expand or static lists
- All CTA targets meet accessible touch size
- Body text stays at least 16px

## 11.3 No horizontal overflow

Add an automated test that verifies:

```js
document.documentElement.scrollWidth <= document.documentElement.clientWidth
```

at mobile and desktop widths.

---

# 12. Accessibility Requirements

Target WCAG 2.2 AA for practical portfolio scope.

Mandatory:

- One `h1` per page
- Logical heading order
- Semantic landmarks
- Skip-to-content link
- Visible keyboard focus
- Keyboard-operable navigation
- Keyboard-operable simulations
- Descriptive link text
- Accessible names for icon buttons
- `aria-live` for changing simulation status
- No information encoded by color alone
- Sufficient contrast
- Reduced-motion support
- Text alternatives for canvas and diagrams
- No automatic audio
- No focus traps outside deliberate dialogs
- Correct dialog focus return
- 44px-equivalent touch targets where practical
- External links indicate new-tab behavior when used

Do not add ARIA when native HTML already provides the semantics.

---

# 13. Performance Budget

Create `docs/PERFORMANCE_BUDGET.md` and enforce:

## 13.1 Core goals

On a production build and typical mid-range mobile emulation:

- LCP target: below 2.5 seconds
- CLS target: below 0.1
- INP target: below 200ms
- No long loading screen
- No render-blocking third-party scripts

## 13.2 JavaScript constraints

- Keep homepage server-rendered
- Dynamically import simulations below the fold
- Dynamically import WebGL
- Do not load GSAP on pages that do not use it
- Do not load Three.js on mobile fallback when avoidable
- Avoid global client providers except theme and command state if necessary

## 13.3 Asset constraints

- Use `next/image` for raster images
- Use SVG for diagrams and illustrations when suitable
- Keep project screenshots optimized
- Avoid autoplay video
- No uncompressed background video
- No large 3D models
- Preload only critical font subsets

## 13.4 Animation constraints

Prefer animating:

- `transform`
- `opacity`

Avoid continuous animation of:

- `filter`
- large `box-shadow`
- layout properties
- full-page background gradients

Pause offscreen animations with Intersection Observer.

---

# 14. SEO and Social Sharing

Use Next.js Metadata APIs.

Required:

- Global title template
- Per-project title and description
- Canonical URL after domain is verified
- Open Graph metadata
- Twitter/X card metadata
- Generated `opengraph-image.tsx`
- `sitemap.ts`
- `robots.ts`
- `manifest.ts`
- Favicon and application icon
- Structured data for `Person` and `WebSite`, only with verified URLs

Suggested title:

```text
Samarth Bansal — Software Engineer
```

Suggested description:

```text
Portfolio of Samarth Bansal, a software engineer building distributed systems, AI automation workflows, backend platforms, and data products.
```

Do not use keyword stuffing.

---

# 15. Testing Strategy

## 15.1 Commands

Add scripts similar to:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "verify": "pnpm lint && pnpm typecheck && pnpm test && pnpm build"
  }
}
```

Use commands compatible with the actual generated Next.js setup. Do not copy this blindly if the current ESLint configuration requires a different path.

## 15.2 Unit tests

Test:

- Project slugs are unique
- Featured project order is deterministic
- No unverified metric is public
- External URL helper rejects malformed URLs
- Resume CTA is hidden when no file exists
- Content schema is valid
- Simulations reset to deterministic state

## 15.3 Playwright tests

### Navigation

- Homepage loads
- Skip link works
- Main navigation works
- Mobile menu opens, focuses correctly, and closes
- Project routes open
- Unknown project returns not-found UI
- Resume route works only when asset exists

### Accessibility

- Run axe on homepage and project page
- Keyboard-only primary navigation
- Dialog focus containment and return
- Simulation controls have labels
- Status changes are announced

### Responsive

- No horizontal overflow
- Important CTA visible
- Hero copy readable
- Project visual does not overlap text
- Mobile menu is usable

### Reduced motion

- Intro is skipped
- 3D fallback is displayed
- No pinned GSAP sequence
- Content remains visible

### Theme

- Dark and paper modes render
- No hydration warning
- Contrast and text visibility remain acceptable

## 15.4 Browser matrix

Run at least:

- Chromium desktop
- Firefox desktop
- WebKit desktop
- Chromium mobile emulation
- Mobile Safari emulation

## 15.5 Visual QA

At the end of each phase, capture:

```text
artifacts/screenshots/phase-XX-desktop.png
artifacts/screenshots/phase-XX-mobile.png
```

Check:

- Hierarchy
- Clipping
- Overlap
- Spacing consistency
- Contrast
- Empty states
- Loading states
- Hover and focus
- Scroll behavior

---

# 16. Phase-by-Phase Build Plan

## Phase 0 — Repository and content audit

### Goal

Create a verified baseline without implementing the visual website.

### Tasks

1. Inspect repository files and current Git state.
2. Record Node and package-manager versions.
3. Create:
   - `docs/BUILD_STATUS.md`
   - `docs/CONTENT_VERIFICATION.md`
   - `docs/DEPENDENCIES.md`
   - `docs/DESIGN_SYSTEM.md`
   - `docs/MOTION_SYSTEM.md`
   - `docs/PERFORMANCE_BUDGET.md`
   - `docs/TEST_PLAN.md`
4. Create typed content files.
5. Put conflicting facts into `unresolved.ts`.
6. Create a checklist of missing URLs and assets.
7. Do not build animations.

### Acceptance criteria

- No unsupported facts appear in public content files.
- Every project has a slug, summary, verified stack, and interaction type.
- Missing links are represented as null, not fake URLs.
- `BUILD_STATUS.md` identifies the next phase.

### Required report

- Files created
- Verified content
- Unresolved facts
- Missing assets
- Commands run

Stop after Phase 0.

---

## Phase 1 — Framework scaffold and quality baseline

### Goal

Create a clean, production-capable Next.js application.

### Tasks

1. Install or verify Node 24 LTS and pnpm.
2. Initialize Next.js App Router with TypeScript, Tailwind, ESLint, `src/`, and `@/*`.
3. Enable strict TypeScript.
4. Add Prettier and Tailwind class sorting.
5. Add base test configuration.
6. Add Playwright configuration.
7. Add `verify` scripts.
8. Create a minimal semantic page.
9. Confirm production build.

### Acceptance criteria

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

all pass.

The homepage must load with no console errors or hydration warnings.

Stop after Phase 1.

---

## Phase 2 — Design system and static shell

### Goal

Build the visual foundation without advanced animation.

### Tasks

1. Add font configuration.
2. Add system-dark and paper tokens.
3. Create container and section utilities.
4. Create buttons, labels, badges, and links.
5. Create skip link.
6. Create desktop and mobile navigation.
7. Create footer.
8. Build static homepage sections using real content.
9. Add basic responsive behavior.
10. Do not add WebGL, GSAP, custom cursor, or simulations.

### Acceptance criteria

- Complete homepage is readable with JavaScript disabled where practical.
- Both themes render.
- Mobile navigation works.
- No horizontal overflow.
- Heading hierarchy is valid.
- Static site already looks intentional and portfolio-ready.
- All verification commands pass.

Capture desktop and mobile screenshots.

Stop after Phase 2.

---

## Phase 3 — Project pages and architecture storytelling

### Goal

Create full static case studies before interactive demonstrations.

### Tasks

1. Create `/work` index.
2. Create `/work/[slug]` route.
3. Add `generateStaticParams`.
4. Add dynamic metadata.
5. Create shared case-study sections.
6. Create accessible SVG architecture diagrams.
7. Add decisions and failure-mode sections.
8. Add source/demo buttons only for verified links.
9. Add project pagination.
10. Add project route tests.

### Acceptance criteria

- Every project route builds statically.
- Unknown slug shows not-found.
- Every page has unique metadata.
- Architecture has a text alternative.
- No fake links.
- All verification commands pass.

Stop after Phase 3.

---

## Phase 4 — Motion foundation

### Goal

Add restrained, consistent movement.

### Tasks

1. Install Motion.
2. Create shared motion tokens.
3. Add MotionConfig with reduced-motion support.
4. Add section-entry enhancement without hiding default content.
5. Add navigation and dialog transitions.
6. Add project hover/focus behavior.
7. Add shared-layout transitions only if stable in App Router.
8. Add reduced-motion tests.

### Acceptance criteria

- Motion is smooth and purposeful.
- No content flash or hydration mismatch.
- Reduced-motion mode displays all content immediately.
- No animation blocks interaction.
- Mobile remains smooth.
- All verification commands pass.

Stop after Phase 4.

---

## Phase 5 — Deterministic project simulations

### Goal

Build the meaningful interactive experiences without WebGL.

### Order

1. NexusPay ledger
2. AlgoJudge runner
3. Policy OCR
4. Graphico agent loop
5. MuleGraph SVG/Canvas simulation
6. Data pipeline

Build and verify one simulation before starting the next.

### Shared requirements

- Local deterministic data
- Reset control
- Keyboard support
- `aria-live` status
- No external API
- No real file upload required
- No arbitrary code execution
- No real payment behavior
- No client data
- Timer cleanup
- Unit tests for state transitions

### Acceptance criteria

- Every simulation works on desktop and mobile.
- Every simulation has a static explanatory fallback.
- Reset always restores the initial state.
- Test assertions do not depend on fragile animation timing.
- All verification commands pass.

Stop after Phase 5.

---

## Phase 6 — Command palette and system controls

### Goal

Add fast navigation and portfolio personality.

### Tasks

1. Add `Ctrl/Cmd + K` command palette.
2. Add visible command button for touch users.
3. Commands:
   - Home
   - View MuleGraph
   - View AlgoJudge
   - View NexusPay
   - View Graphico
   - Experience
   - Capabilities
   - Email Samarth
   - Open résumé, only if available
   - Toggle theme
   - Toggle reduced visual effects, optional
4. Add keyboard hints.
5. Ensure correct focus behavior.

### Acceptance criteria

- Command palette is fully keyboard operable.
- Search filters commands.
- Navigation closes the palette.
- Focus returns to trigger.
- No duplicate global shortcuts.
- All verification commands pass.

Stop after Phase 6.

---

## Phase 7 — Hero 3D system graph

### Goal

Add one signature WebGL experience without harming core performance.

### Tasks

1. Install Three.js, React Three Fiber, and Drei.
2. Build procedural graph with a strict node and particle cap.
3. Add static SVG fallback first.
4. Dynamically import the 3D scene.
5. Add capability and reduced-motion fallback.
6. Pause when not visible.
7. Cap DPR.
8. Add context-loss handling.
9. Test low-power mode.
10. Do not add postprocessing unless budgets remain healthy.

### Acceptance criteria

- Hero copy is visible before WebGL loads.
- Mobile receives the correct simplified version.
- Reduced motion receives static SVG.
- Scene failure does not break the page.
- No severe LCP or INP regression.
- No console errors.
- All verification commands pass.

Stop after Phase 7.

---

## Phase 8 — Scroll storytelling and polish

### Goal

Add at most one or two high-value scroll narratives.

### Candidate sequence

MuleGraph pipeline:

```text
REST INGESTION
→ KAFKA
→ STREAM PROCESSING
→ POSTGRESQL
→ NEO4J
→ RULE MATCH
```

### Tasks

1. Install GSAP only now.
2. Add one pinned desktop sequence.
3. Build a normal stacked mobile alternative.
4. Disable the pinned behavior for reduced motion.
5. Clean up ScrollTrigger on unmount.
6. Add subtle magnetic behavior to major CTAs, if input-device testing passes.
7. Add custom cursor only if performance remains healthy.

### Acceptance criteria

- No scroll jumps.
- No nested pinning bugs.
- Mobile uses normal document flow.
- Reduced motion uses normal document flow.
- Browser back/forward preserves reasonable scroll behavior.
- No layout shift.
- All verification commands pass.

Stop after Phase 8.

---

## Phase 9 — Résumé, contact, SEO, and social assets

### Goal

Make the site ready for discovery and outreach.

### Tasks

1. Add final verified resume PDF to `public/resume`.
2. Create `/resume` preview/download page.
3. Add email CTA.
4. Add verified social links.
5. Add metadata.
6. Add sitemap, robots, manifest, icons, and OG image.
7. Add structured data using verified fields only.
8. Add contact form only if Resend and domain are correctly configured.
9. Add `.env.example` without secrets.

### Acceptance criteria

- Resume link works.
- No broken social links.
- Metadata renders correctly.
- OG image renders.
- Sitemap and robots routes work.
- No secret is committed.
- All verification commands pass.

Stop after Phase 9.

---

## Phase 10 — Final QA and deployment

### Goal

Ship a stable production website.

### Tasks

1. Run complete Playwright suite across browsers.
2. Run axe checks.
3. Run production Lighthouse checks.
4. Inspect bundle impact.
5. Test mobile network throttling.
6. Verify all external links.
7. Check 404 and error UI.
8. Verify reduced motion and paper theme.
9. Test with WebGL disabled.
10. Deploy preview to Vercel.
11. Re-test the deployed preview.
12. Add analytics only after consent and privacy considerations are decided.
13. Connect verified custom domain.

### Final acceptance criteria

- Lint passes
- Type-check passes
- Unit tests pass
- E2E tests pass
- Production build passes
- No known critical accessibility issue
- No broken link
- No public placeholder
- No unsupported claim
- No console error
- No hydration warning
- No mobile horizontal overflow
- Core content works without WebGL
- Core content works with reduced motion
- Preview deployment verified

---

# 17. Git and Change Management

## 17.1 Branching

Recommended branches:

```text
main
feat/phase-01-foundation
feat/phase-02-static-shell
feat/phase-03-case-studies
feat/phase-04-motion
feat/phase-05-simulations
feat/phase-07-webgl
chore/final-qa
```

## 17.2 Commit style

Use focused commits:

```text
chore: initialize next app and quality scripts
feat: add static hero and proof strip
feat: add typed project content model
feat: implement nexuspay ledger simulation
fix: respect reduced motion in hero scene
perf: defer three.js scene until hero is interactive
```

Do not put the entire site in one commit.

## 17.3 Phase checkpoint

At the end of a phase:

1. Working tree should be clean.
2. Verification should pass.
3. Screenshot artifacts should exist.
4. `BUILD_STATUS.md` should be updated.
5. Commit should identify the completed phase.

---

# 18. Definition of Done

The project is done only when:

- The static content itself is strong.
- The site communicates Samarth's engineering identity quickly.
- Every major interaction has technical meaning.
- The portfolio does not rely on fake metrics or links.
- Mobile experience is intentionally designed.
- Reduced-motion experience is complete.
- 3D is optional enhancement, not a dependency.
- Project case studies explain decisions and failure handling.
- The production build is clean.
- Automated tests protect navigation, accessibility, responsiveness, content integrity, and simulations.
- The deployed site has been tested, not merely uploaded.

---

# 19. First Instruction to Give Antigravity

Paste this file into the repository root as:

```text
PORTFOLIO_BUILD_PLAN.md
```

Then give Antigravity this exact instruction:

```text
Read PORTFOLIO_BUILD_PLAN.md completely. Execute Phase 0 only.
Do not scaffold the website, install animation libraries, or create visual components yet.
Create the required documentation and typed content registry, identify every unresolved fact,
and report the files created, checks performed, and information still required.
Stop after Phase 0 and wait for the next instruction.
```

For every later phase, use:

```text
Read PORTFOLIO_BUILD_PLAN.md and docs/BUILD_STATUS.md.
Execute Phase <NUMBER> only. Preserve all prior verified work.
Run every acceptance check for that phase, inspect desktop and mobile output in the browser,
update BUILD_STATUS.md, and stop after reporting the result.
```

---

# 20. Official Reference Set

Use current official documentation rather than memory:

- Next.js App Router: https://nextjs.org/docs/app
- Next.js installation: https://nextjs.org/docs/app/getting-started/installation
- Next.js project structure: https://nextjs.org/docs/app/getting-started/project-structure
- Next.js metadata: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Motion for React: https://motion.dev/docs/react
- GSAP installation: https://gsap.com/docs/v3/Installation/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- React Three Fiber: https://r3f.docs.pmnd.rs/getting-started/installation
- Tailwind CSS framework guides: https://tailwindcss.com/docs/installation/framework-guides
- shadcn CLI: https://ui.shadcn.com/docs/cli
- Playwright: https://playwright.dev/docs/intro
- Node.js release status: https://nodejs.org/en/about/previous-releases

When official documentation conflicts with this plan because a library changed after this file was written, follow the official documentation, record the deviation in `docs/DEPENDENCIES.md`, and preserve the architectural intent of this plan.
