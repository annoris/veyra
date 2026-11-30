# Veyra — Technical Architecture

This document outlines the technical architecture of **Veyra**, covering its application layers, relational data model (`prisma/schema.prisma`), zero-Docker embedded PostgreSQL boot sequence, and authentication/authorization controls.

---

## 1. System Layers

Veyra is a **server-first Next.js 15 App Router** application backed by PostgreSQL through Prisma 6. A strict architectural invariant governs data access: **client components never import or invoke Prisma directly.** All reads are delivered by React Server Components via typed query modules, and all mutations flow through authenticated Server Actions or REST API routes.

```mermaid
flowchart TB
    subgraph Client["Presentation & Interactive Layer (Browser / Tauri)"]
        UI["React 19 UI · Tailwind CSS 4 · Radix Primitives"]
        Editor["TipTap 3 Block Editor · KaTeX · Mermaid · PlantUML"]
        YClient["Yjs Collaboration Client (y-websocket)"]
    end

    subgraph Server["Application Layer (Next.js 15 App Router)"]
        RSC["Server Components (src/app/)<br/>Read via src/server/queries.ts"]
        Actions["Server Actions (src/server/actions/*) & REST API<br/>Authenticate → Authorize → Validate (Zod) → Mutate"]
        Policy["Domain & Policy Layer (src/lib/*)<br/>Auth · RBAC · Page Access · Parent Scope · Rate Limit"]
    end

    subgraph Realtime["Collaboration & Async Services"]
        WS["Yjs WebSocket Server (scripts/collab-server.mjs)"]
        Integrations["Webhooks · Automations · Email · Optional AI"]
    end

    subgraph Data["Persistence Layer"]
        Prisma["Prisma 6 Client (55 Models)"]
        PG["PostgreSQL (Production) or Embedded PGlite (Local)"]
    end

    UI --> RSC
    Editor --> Actions
    YClient <--> WS
    RSC --> Policy
    Actions --> Policy
    Policy --> Prisma
    WS --> Prisma
    Integrations --> Prisma
    Prisma --> PG
```

### Layer Responsibilities

| Layer | Location | Responsibility |
| :--- | :--- | :--- |
| **Routes & RSC** | `src/app/` | App Router layouts, landing page, workspace views, REST endpoints, and metadata. |
| **UI & Editor** | `src/components/` | Interactive workspace shell, TipTap 3 block editor, database views, and Veyra brand components. |
| **Server Queries & Actions** | `src/server/` | Typed data loaders, authenticated write mutations, cache revalidation, and SCIM role mapping. |
| **Domain & Policy** | `src/lib/` | Session management, bcrypt/TOTP/SAML auth, RBAC capability checks, tenant boundary guards, and Zod schemas. |
| **Data & Migrations** | `prisma/` | PostgreSQL schema (`schema.prisma`), versioned migrations, and idempotent demo seed (`seed.ts`). |

---

## 2. Data Model Highlights (`prisma/schema.prisma`)

The schema defines **55 Prisma models** and **5 enums** designed around a unified **"everything is a page"** architecture—capable of representing documents, folders, full-page databases, and individual database rows within a single composable tree.

### Core Domain Groups

1. **Unified Page Graph & Content**
   - `Page` (`PageType`: `PAGE | DATABASE`): Self-referential tree via `parentId` with float `position` ordering, ProseMirror/TipTap JSON `content`, soft-delete `deletedAt`, and workspace scoping.
   - `PageVersion` & `PageSuggestionSession`: Immutable content snapshots for version history and structured editorial suggestions.
   - `RowDependency`: Cross-row scheduling and dependency links.

2. **Relational Database Engine**
   - `Property` & `PropertyValue`: Typed JSON storage supporting **23 `PropertyType` variants** (`TEXT`, `NUMBER`, `SELECT`, `MULTI_SELECT`, `STATUS`, `DATE`, `CHECKBOX`, `URL`, `EMAIL`, `PHONE`, `PLACE`, `PEOPLE`, `FILES`, `FORMULA`, `RELATION`, `ROLLUP`, `CREATED_TIME`, `CREATED_BY`, `LAST_EDITED_TIME`, `LAST_EDITED_BY`, `UNIQUE_ID`, `BUTTON`, `AI_AUTOFILL`).
   - `DatabaseView`: Saved views across **8 `ViewType` modes** (`TABLE`, `BOARD`, `LIST`, `GALLERY`, `CALENDAR`, `TIMELINE`, `CHART`, `FORM`) with JSON filter/sort/group configurations.
   - `Template` & `TemplateRun`: Reusable page and database row templates.

3. **Multi-Tenancy, Teams & Project Management**
   - `Workspace`, `WorkspaceMember` (`OWNER | ADMIN | MEMBER | GUEST`), `Invite`, `Teamspace`, `TeamspaceMember`, and `TeamspaceInvite`.
   - `Project`, `ProjectMember`, `Milestone`, `Cycle`, `Label`, `Ticket`, `TicketLabel`, `TicketRelation`, `TicketComment`, `TicketActivity`, and `TicketView`.

4. **Collaboration, Communication & Activity**
   - `Comment`, `CommentReaction`, `Favorite`, `PageFollow`, `Notification`, `Activity`, `ShareLink`, `Asset`.
   - `ChatThread`, `ChatMessage`, `CalendarFeed`, `CalendarEvent`.

5. **Enterprise Identity, AI & Automation**
   - `User`, `SsoConnection`, `VerifiedDomain`, `SamlAssertionSeen`, `OAuthApp`, `OAuthCode`, `ApiToken`.
   - `AiProviderConfig`, `AiBudget`, `AiUsage`, `WorkspacePrompt`.
   - `Webhook`, `WebhookDelivery`, `Automation`, `AutomationRun`, `EmailConfig`, `EmailDelivery`.

---

## 3. Zero-Docker Embedded Database Boot Flow

To eliminate local setup friction, Veyra provides a one-command launcher (`scripts/local-dev.mjs`) invoked via `npm run dev:local` or `npm run demo:local`.

```mermaid
flowchart LR
    Start["npm run dev:local<br/>or npm run demo:local"] --> DataDir["Ensure .data/local/ (0700)<br/>& persist AUTH_SECRET (0600)"]
    DataDir --> CheckEnv{"DATABASE_URL<br/>already set?"}
    CheckEnv -- "No" --> PGlite["Start Embedded PostgreSQL<br/>(@electric-sql/pglite + pglite-socket)<br/>stored in .data/local/postgres"]
    CheckEnv -- "Yes" --> External["Use configured external<br/>PostgreSQL DATABASE_URL"]
    PGlite --> Migrate["Run prisma migrate deploy"]
    External --> Migrate
    Migrate --> SeedCheck{"--seed flag<br/>passed?"}
    SeedCheck -- "Yes" --> Seed["Run idempotent prisma/seed.ts<br/>(Demo Workspace + 6 accounts)"]
    SeedCheck -- "No" --> BootNext
    Seed --> BootNext["Start Next.js Dev Server<br/>(0.0.0.0:3000, graceful SIGINT/SIGTERM)"]
```

### Key Properties of Local Mode
- **Zero External Dependencies:** No Docker daemon, Postgres service, or manual `.env` file is required.
- **Persistent State:** Both the embedded PostgreSQL cluster (`.data/local/postgres`) and the generated 256-bit `AUTH_SECRET` (`.data/local/auth-secret`) survive restarts while remaining git-ignored.
- **Idempotent Seeding:** Passing `--seed` (`npm run demo:local`) populates the Demo Workspace (`demo@veyra.local` / `password123`) once without duplicating records on subsequent runs.
- **Production Parity:** Setting `DATABASE_URL` in the environment seamlessly bypasses PGlite and connects to standard PostgreSQL.

---

## 4. Security, Authentication & Authorization Model

### Authentication & Session Lifecycle
- **Password Hashing:** `bcryptjs` with cost factor 12.
- **Session Tokens:** HS256 JWTs signed via `jose` and delivered in `httpOnly`, `SameSite=Lax` cookies with a **30-day absolute ceiling**.
- **Server-Side Session Registry:** Active sessions are validated against a server-side session store enforcing a **12-hour sliding idle timeout** and immediate revocation support.
- **Brute-Force Protection:** Dedicated rate-limit budgets per client IP, per submitted email, and per 2FA challenge. Five consecutive failed sign-ins trigger an account lockout tracked on `User.failedLoginCount` and `User.lockedUntil`.
- **Two-Factor Authentication (TOTP):** TOTP secrets are encrypted at rest as `v1:` AES-256-GCM envelopes (`User.twoFactorSecret`). Replay attacks are blocked by tracking the highest consumed time step (`User.twoFactorCounter`).
- **Enterprise SSO & Directory Sync:**
  - Per-workspace **SAML 2.0** (`SsoConnection`) with IdP certificate rotation overlap windows (`prevCertificate` / `prevCertificateExpiresAt`) and assertion replay tracking (`SamlAssertionSeen`).
  - **DNS-Verified Domains** (`VerifiedDomain`) for safe workspace auto-join.
  - **Email Verification Pre-Hijack Guard:** Unverified local accounts cannot be silently linked to an external SSO identity (`User.emailVerified`).
  - **SCIM 2.0 Provisioning:** Bearer tokens are stored strictly as SHA-256 hashes (`SsoConnection.scimTokenHash`).

### Authorization & Tenant Isolation
- **Workspace RBAC:** Every server action calls `requireUser()` and re-derives access via `getWorkspaceAccess(userId, workspaceId)`:
  - `OWNER`: Full workspace control including workspace deletion and billing/SSO administration.
  - `ADMIN`: Member management, settings, and unrestricted content access.
  - `MEMBER`: Workspace-wide read access and content editing (unless narrowed by a page-level `PagePermission` row).
  - `GUEST`: Strictly scoped read-only access to explicitly shared pages, self-created pages, and assigned teamspace subtrees.
- **Non-Inheriting Page Permissions:** `PagePermission` (`READ | COMMENT | EDIT | FULL`) is evaluated strictly per page through a single centralized capability matrix (`src/lib/page-access.ts`), preventing ambiguous permission inheritance across deep trees.
- **Cross-Tenant Parent Guard:** Because `Page.parentId` is a self-foreign key, every write path passes through `assertScopedParent()` / `assertEditableParent()` to prove that the target parent belongs to the same workspace and is not in Trash. This invariant is verified statically in CI via `scripts/check-parent-scope.mjs`.
