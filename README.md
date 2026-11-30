<p align="center">
  <img src="public/brand/veyra-wordmark.svg" alt="Veyra" width="260" />
</p>

<h1 align="center">Veyra</h1>

<p align="center">
  <strong>Give your next big idea a place to grow.</strong><br />
  <em>A self-hosted, local-first workspace uniting nested documents, relational databases, projects, and real-time collaboration.</em><br />
  <sub><em>Espacio de trabajo autoalojado todo en uno para documentos, bases de datos relacionales, proyectos y colaboración en tiempo real.</em></sub>
</p>

<p align="center">
  <a href="https://annoris.github.io/veyra/">
    <img src="https://img.shields.io/badge/Live%20Demo-Launch%20Interactive%20Preview-7C3AED?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
  </a>
</p>

<p align="center">
  <strong><a href="https://annoris.github.io/veyra/">🚀 Launch Live Interactive Demo → https://annoris.github.io/veyra/</a></strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Prisma-6-2D3748?style=flat-square&logo=prisma&logoColor=white" alt="Prisma 6" />
  <img src="https://img.shields.io/badge/PostgreSQL%20%2F%20PGlite-Embedded-4169E1?style=flat-square&logo=postgresql&logoColor=white" alt="PostgreSQL / PGlite" />
  <img src="https://img.shields.io/badge/TipTap-3-111111?style=flat-square" alt="TipTap 3" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/License-MIT-7C3AED?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <a href="https://annoris.github.io/veyra/">Live Demo</a> ·
  <a href="#demo-access--login-credentials">Demo Access</a> ·
  <a href="#core-features--capabilities">Features</a> ·
  <a href="#architecture-overview">Architecture</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#quick-start-zero-docker">Quick Start</a> ·
  <a href="#public-showcase-vs-full-self-hosted-edition">Public Showcase</a> ·
  <a href="#license--attribution">License</a>
</p>

---

**Veyra** brings notes, structured documents, relational databases, project roadmaps, tickets, and team chat into one cohesive self-hosted workspace. Built on Next.js 15, React 19, Prisma 6, and PostgreSQL, this edition introduces a refreshed **Violet & Mint** visual identity, an animated English landing experience, and a **zero-Docker local runner** powered by embedded PostgreSQL (`@electric-sql/pglite`).

---

## Demo Access & Login Credentials

Explore Veyra from the inside right now—no installation required! Open the live interactive preview directly in your browser at **[https://annoris.github.io/veyra/](https://annoris.github.io/veyra/)** and sign in with the credentials below, or run the full local demo launcher (`npm run demo:local`) in the self-hosted edition to explore the pre-seeded product workspace complete with **6 team members**, **3 teamspaces**, **4 projects with milestones**, **7 relational databases**, a **ticket backlog with cycles & labels**, **chat threads**, **comments**, **version history**, and **shared views**.

### Primary Demo Owner Account

| Field | Value |
| :--- | :--- |
| **Live Interactive Demo** | **[https://annoris.github.io/veyra/](https://annoris.github.io/veyra/)** |
| **Email** | `demo@veyra.local` |
| **Password** | `password123` |
| **Role** | **Workspace Owner** (`Demo Workspace`) |

> [!TIP]
> **Two Ways to Explore:**
> - **Instant Browser Preview:** Visit **[https://annoris.github.io/veyra/](https://annoris.github.io/veyra/)** and sign in with `demo@veyra.local` / `password123` to test the workspace immediately.
> - **Zero-Docker Local Startup:** Run `npm run demo:local` to start Veyra locally with the full seeded **Demo Workspace** automatically (no Docker and no manual `.env` file required), or `npm run dev:local` for a clean, blank workspace backed by embedded PostgreSQL persisted in `.data/local/`.

### Additional Seeded Accounts (RBAC & Collaboration Testing)

All seeded accounts share the local demonstration password **`password123`** so you can switch roles and inspect permission boundaries (`OWNER`, `ADMIN`, `MEMBER`, `GUEST`):

| Email | Name | Role | Teamspaces |
| :--- | :--- | :--- | :--- |
| `demo@veyra.local` | Demo User | `OWNER` | Product, Engineering, Marketing |
| `amara@noema.local` | Amara Okafor | `ADMIN` | Product, Marketing |
| `louis@noema.local` | Louis Marchand | `MEMBER` | Product, Engineering |
| `priya@noema.local` | Priya Raman | `MEMBER` | Product |
| `tomas@noema.local` | Tomás Ferreira | `MEMBER` | Product, Engineering |
| `sofia@noema.local` | Sofia Lindqvist | `GUEST` | Marketing |

> [!NOTE]
> These credentials are strictly for local demonstration and evaluation. Create your own account and rotate secrets for personal or production deployments.

---

## Core Features & Capabilities

### Documents & TipTap 3 Block Editor
- **Infinite Nested Pages:** Organize knowledge in hierarchical page trees with drag-and-drop ordering, favorites, soft-delete trash, and cross-workspace safety invariants.
- **Rich Block Editing:** Powered by **TipTap 3** with `/` slash commands, drag handles, nested task lists, callouts, images, links, and syntax-highlighted code blocks (`lowlight`).
- **Tables, Equations & Diagrams:** Full interactive tables, **KaTeX** mathematical equations, and live **Mermaid** & **PlantUML** diagram rendering.
- **Import & Export:** Support for Markdown, DOCX (`mammoth`), ZIP bundles (`jszip`), and PDF output (`pdfkit`).

### Relational Databases
- **8 Saved Views:** Switch seamlessly between **Table**, **Board**, **List**, **Gallery**, **Calendar**, **Timeline**, **Chart**, and **Form** views with per-view filters, sorts, and grouping.
- **23 Property Types:** Text, Number, Select, Multi-Select, Status, Date, Checkbox, URL, Email, Phone, Place, People, Files, Formula, **Relations**, **Rollups**, Unique ID, Buttons, audit timestamps, and AI Autofill.
- **Database Templates & Dependencies:** Reusable row templates and row-to-row dependency tracking.

### Workspaces, Projects & Issue Tracking
- **Multi-Tenant Workspaces & Teamspaces:** Isolate teams with dedicated teamspaces, member invitations, and granular role-based access control (`OWNER`, `ADMIN`, `MEMBER`, `GUEST`).
- **Projects, Milestones & Cycles:** Plan initiatives with project roadmaps, milestone tracking, sprint cycles, custom labels, and custom ticket views.
- **Full Ticket Backlog:** Assignees, reporters, ticket relations, threaded ticket comments, emoji reactions, and full activity trails.

### Real-Time Collaboration & Communication
- **Live Co-Editing:** Collaborative document editing and presence carets powered by **Yjs** and **WebSockets** (`y-websocket`).
- **Comments & Version History:** Threaded page comments with block anchoring, immutable `PageVersion` snapshots, suggestion sessions, page follows, and notifications.
- **Workspace Chat & Calendars:** Built-in chat threads, calendar feeds, webhooks, and workspace automations.

### Enterprise-Ready Authentication & Security
- **Hardened Local Auth:** `bcryptjs` password hashing, signed HS256 JWT sessions (`jose`) with server-side revocation & idle timeouts, per-IP/per-account rate limiting, and brute-force lockout protection.
- **TOTP Two-Factor Authentication:** AES-256-GCM sealed 2FA secrets with replay-attack counter protection.
- **SSO, SCIM & OAuth 2.0:** Built-in OAuth 2.0 provider, optional **OIDC** and **SAML 2.0** per-workspace SSO (with IdP certificate rotation and DNS-verified auto-join domains), and **SCIM 2.0** directory provisioning.

### Design System & Zero-Docker Local Mode
- **Violet & Mint Themes:** Signature Veyra visual identity with full **Light & Dark** mode (`next-themes`), responsive layouts, and `prefers-reduced-motion` support.
- **Embedded PostgreSQL:** Instant local development using `@electric-sql/pglite` and `@electric-sql/pglite-socket`, with automatic schema migrations and seamless fallback to external PostgreSQL via `DATABASE_URL`.

### Verification Summary

| Check | Status / Coverage |
| :--- | :--- |
| **TypeScript Static Check** | Verified (`tsc --noEmit`) |
| **Automated Test Suite** | **14,957 tests** passing across **820 test files** (Vitest) |
| **Public UI Checks** | **16 public surface checks** verified |
| **Demo Auth Flow** | Verified real sign-in (`demo@veyra.local`) redirecting to workspace dashboard |
| **Security Audit** | **Zero `npm audit` findings** after dependency updates |

---

## Architecture Overview

Veyra follows a **server-first Next.js 15 App Router** architecture where client components never query the database directly. All reads flow through typed server queries and all mutations pass through authenticated, tenant-scoped Server Actions or REST route handlers.

```mermaid
flowchart LR
    Client["Next.js 15 Client & TipTap 3 Editor<br/>(React 19 · Tailwind CSS 4 · Yjs)"]
    AppRouter["Next.js 15 App Router<br/>(Server Components & Middleware)"]
    Actions["Server Actions & REST API<br/>(Auth · RBAC · Zod Validation)"]
    Auth["Auth & Enterprise SSO<br/>(JWT · TOTP 2FA · OAuth 2.0 · OIDC/SAML)"]
    Collab["Realtime Collab Server<br/>(Yjs + WebSockets)"]
    Prisma["Prisma 6 ORM<br/>(55 Models · Unified Page Graph)"]
    DB["PostgreSQL / Embedded PGlite<br/>(External DB or Zero-Docker .data/local)"]

    Client --> AppRouter
    Client <--> Collab
    AppRouter --> Actions
    Actions --> Auth
    Actions --> Prisma
    Collab --> Prisma
    Prisma --> DB
```

For a deeper technical breakdown of system layers, the 55-model Prisma schema, the zero-Docker boot flow, and security invariants, see **[ARCHITECTURE.md](ARCHITECTURE.md)**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Runtime** | Next.js 15.5 (App Router, Turbopack), React 19, TypeScript 5, Node.js 24+ |
| **Database & ORM** | Prisma 6, PostgreSQL, `@electric-sql/pglite` + `@electric-sql/pglite-socket` (zero-Docker local mode) |
| **Rich Text & Diagrams** | TipTap 3 (`@tiptap/react`, tables, task lists, drag handles), KaTeX, Mermaid, PlantUML, Lowlight |
| **Realtime Collaboration** | Yjs, `y-websocket`, `ws` |
| **UI & Styling** | Tailwind CSS 4, Radix UI Primitives, Lucide Icons, `cmdk`, `sonner`, `@dnd-kit`, `@xyflow/react`, `next-themes` |
| **Auth & Security** | `jose` (HS256 JWT), `bcryptjs`, `@node-saml/node-saml`, TOTP 2FA, OAuth 2.0, SCIM 2.0, Zod 4 |
| **Desktop & Packaging** | Tauri 2 (`src-tauri/`), Docker & Docker Compose |
| **Testing & Quality** | Vitest 5, Playwright, ESLint 9, custom security & coherence audit gates |

---

## Quick Start (Zero-Docker)

In the full self-hosted source tree, install **Node.js 24+** and run:

```bash
# 1. Install dependencies
npm ci

# 2. Launch with the pre-seeded Demo Workspace (recommended for evaluation)
npm run demo:local
# Sign in at http://localhost:3000 with demo@veyra.local / password123

# — OR — launch a clean, empty local workspace
npm run dev:local
```

- **Local Persistence:** Embedded PostgreSQL data and the auto-generated `AUTH_SECRET` are stored in `.data/local/` (ignored by Git).
- **Custom Port:** Run `PORT=3001 npm run dev:local` to bind to a different port.
- **External PostgreSQL:** Set `DATABASE_URL` and `AUTH_SECRET` in your environment to bypass the embedded database and run standard `npm run dev` or production Docker deployments (see [`.env.example`](.env.example)).

---

## Public Showcase vs. Full Self-Hosted Edition

This GitHub repository (`annoris/veyra`) intentionally publishes a **curated public showcase** rather than the complete ~1,971-file internal codebase.

| Included in This Public Showcase | Maintained in the Full Self-Hosted Edition |
| :--- | :--- |
| Live interactive GitHub Pages preview (`site/`) & deployment workflow (`.github/workflows/pages.yml`) | Full Next.js 15 application source (`src/app/`, `src/components/`, `src/server/`) |
| Complete product & technical documentation (`README.md`, `ARCHITECTURE.md`) | Complete 820-file Vitest & Playwright test suites (`e2e/`, `*.test.ts`) |
| Full relational data model ([`prisma/schema.prisma`](prisma/schema.prisma)) | Desktop Tauri 2 shell (`src-tauri/`) & local runner scripts |
| Environment & deployment templates (`.env.example`, Docker specs) | Custom internal automation, AI provider & enterprise SSO modules |
| Official Veyra SVG brand assets (`public/brand/`) | Internal build, audit & release pipelines |
| License, authorship & attribution metadata (`LICENSE`, `AUTHORS.md`) | Production deployment & release automation |

---

## License & Attribution

Veyra is distributed under the **[MIT License](LICENSE)**.

Veyra is a customized edition built upon **[Noema](https://github.com/Guembri01/noema)** by **Bilel Guembri** and **Wissal Ben Othmen**. Original copyright notices, contributor credits, and citation metadata are preserved in **[AUTHORS.md](AUTHORS.md)** and [`LICENSE`](LICENSE). No endorsement by or affiliation with the original maintainers is implied.
