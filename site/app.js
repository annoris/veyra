/* ==========================================================================
   Veyra Interactive Static Demo — Application Logic (Zero Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    SESSION: "veyra_demo_session_v1",
    DATA: "veyra_demo_data_v1",
    THEME: "veyra_demo_theme_v1",
    ACCENT: "veyra_demo_accent_v1",
  };

  /* ------------------------------------------------------------------------
     Seeded Accounts (matches prisma/seed.ts + demo@veyra.local)
     ------------------------------------------------------------------------ */
  const ACCOUNTS = [
    { email: "demo@veyra.local",  password: "password123", name: "Demo User",       role: "OWNER",  initials: "DU", pill: "pill-purple" },
    { email: "demo@noema.local",  password: "password123", name: "Demo User",       role: "OWNER",  initials: "DU", pill: "pill-purple", hiddenChip: true },
    { email: "amara@noema.local", password: "password123", name: "Amara Okafor",    role: "ADMIN",  initials: "AO", pill: "pill-blue" },
    { email: "louis@noema.local", password: "password123", name: "Louis Marchand",  role: "MEMBER", initials: "LM", pill: "pill-teal" },
    { email: "priya@noema.local", password: "password123", name: "Priya Raman",     role: "MEMBER", initials: "PR", pill: "pill-green" },
    { email: "tomas@noema.local", password: "password123", name: "Tomás Ferreira",  role: "MEMBER", initials: "TF", pill: "pill-orange" },
    { email: "sofia@noema.local", password: "password123", name: "Sofia Lindqvist", role: "GUEST",  initials: "SL", pill: "pill-gray" },
  ];

  /* ------------------------------------------------------------------------
     Default Seeded Workspace Data
     ------------------------------------------------------------------------ */
  function createDefaultData() {
    return {
      pages: [
        {
          id: "product-roadmap",
          title: "Product Roadmap",
          parentId: null,
          favorite: true,
          updatedBy: "Amara Okafor",
          updatedAt: "Updated 2 hours ago",
          blocks: [
            {
              id: "b1",
              type: "callout",
              text: "Q4 Theme: Calm Speed. Every inline database view, page switch, and search query should resolve under 80ms.",
            },
            {
              id: "b2",
              type: "h2",
              text: "Strategic Priorities",
            },
            {
              id: "b3",
              type: "paragraph",
              text: "Veyra brings structured knowledge, relational tables, and milestone tracking into a single calm canvas. Click any text block on this page to edit it live — your changes save automatically to localStorage.",
            },
            {
              id: "b4",
              type: "checklist",
              checked: true,
              text: "Ship inline relational databases with Table, Kanban, and Calendar views",
            },
            {
              id: "b5",
              type: "checklist",
              checked: true,
              text: "Finalize Violet & Mint design token contrast across light and dark modes",
            },
            {
              id: "b6",
              type: "checklist",
              checked: false,
              text: "Launch Public API v1 with scoped workspace tokens and webhooks",
            },
            {
              id: "b7",
              type: "h2",
              text: "Release Schedule",
            },
            {
              id: "b8",
              type: "table",
              headers: ["Release", "Target Window", "Lead", "Status"],
              rows: [
                ["Atlas Web v2.0", "October 2026", "Amara Okafor", "In Review"],
                ["Website Redesign", "November 2026", "Sofia Lindqvist", "In Progress"],
                ["Public API & Webhooks", "December 2026", "Louis Marchand", "Planned"],
              ],
            },
          ],
        },
        {
          id: "roadmap-q4-goals",
          title: "Q4 OKRs & Metrics",
          parentId: "product-roadmap",
          favorite: false,
          updatedBy: "Priya Raman",
          updatedAt: "Updated yesterday",
          blocks: [
            {
              id: "b101",
              type: "h2",
              text: "Key Results",
            },
            {
              id: "b102",
              type: "checklist",
              checked: true,
              text: "Keep median editor keystroke latency below 16ms on 1,500-block pages",
            },
            {
              id: "b103",
              type: "checklist",
              checked: false,
              text: "Reach 95% weekly active usage across design-partner workspaces",
            },
            {
              id: "b104",
              type: "paragraph",
              text: "Review metrics every Monday during the product sync and link regressions directly to Feature Tracker rows.",
            },
          ],
        },
        {
          id: "architecture-notes",
          title: "Architecture Notes",
          parentId: null,
          favorite: true,
          updatedBy: "Louis Marchand",
          updatedAt: "Updated 5 hours ago",
          blocks: [
            {
              id: "b201",
              type: "paragraph",
              text: "Veyra models pages, database rows, and project tickets around a unified workspace graph so mentions, backlinks, and rollups stay consistent.",
            },
            {
              id: "b202",
              type: "h2",
              text: "Relation & Rollup Contract",
            },
            {
              id: "b203",
              type: "code",
              language: "typescript",
              code: `export interface RollupConfig {
  relationPropertyId: string;
  targetPropertyId: string;
  aggregation: "count" | "percent_done" | "sum";
}

export function computeProgress(done: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((done / total) * 100);
}`,
            },
            {
              id: "b204",
              type: "callout",
              text: "All design tokens are scoped to :root and .dark so high-contrast and Mint/Violet accents swap without layout shift.",
            },
          ],
        },
        {
          id: "q4-launch-checklist",
          title: "Q4 Launch Checklist",
          parentId: null,
          favorite: false,
          updatedBy: "Demo User",
          updatedAt: "Updated 1 day ago",
          blocks: [
            {
              id: "b301",
              type: "h2",
              text: "Pre-Launch Readiness",
            },
            {
              id: "b302",
              type: "checklist",
              checked: true,
              text: "Verify WCAG AA contrast ratios for all status pills in Light & Dark mode",
            },
            {
              id: "b303",
              type: "checklist",
              checked: true,
              text: "Smoke-test Cmd+K quick switcher and keyboard shortcuts",
            },
            {
              id: "b304",
              type: "checklist",
              checked: false,
              text: "Publish interactive changelog and migration notes",
            },
            {
              id: "b305",
              type: "checklist",
              checked: false,
              text: "Enable public workspace sign-ups and monitor telemetry",
            },
            {
              id: "b306",
              type: "table",
              headers: ["Area", "Owner", "Sign-Off"],
              rows: [
                ["Editor & Blocks", "Louis Marchand", "Approved"],
                ["Database Views", "Priya Raman", "Approved"],
                ["Marketing Site", "Sofia Lindqvist", "Pending"],
              ],
            },
          ],
        },
        {
          id: "meeting-notes",
          title: "Meeting Notes",
          parentId: null,
          favorite: false,
          updatedBy: "Tomás Ferreira",
          updatedAt: "Updated 3 days ago",
          blocks: [
            {
              id: "b401",
              type: "h2",
              text: "Weekly Product & Engineering Sync",
            },
            {
              id: "b402",
              type: "paragraph",
              text: "Attendees: Demo User, Amara Okafor, Louis Marchand, Priya Raman, Tomás Ferreira, Sofia Lindqvist.",
            },
            {
              id: "b403",
              type: "callout",
              text: "Decision: Ship Kanban status quick-cycling and Calendar view before opening the public beta.",
            },
            {
              id: "b404",
              type: "checklist",
              checked: true,
              text: "Amara to finalize Atlas v2.0 launch timeline",
            },
            {
              id: "b405",
              type: "checklist",
              checked: false,
              text: "Tomás to share mobile offline draft queue prototype",
            },
          ],
        },
        {
          id: "meeting-design-crit",
          title: "Design Critique — Mint & Violet",
          parentId: "meeting-notes",
          favorite: false,
          updatedBy: "Sofia Lindqvist",
          updatedAt: "Updated 4 days ago",
          blocks: [
            {
              id: "b501",
              type: "paragraph",
              text: "Reviewed the mineral surface hierarchy (#fcfdfc / #f1f5f3 / #eaf0ec) paired with Violet (#6055d9) and Mint (#278066 / #d8f2e5) accents.",
            },
            {
              id: "b502",
              type: "checklist",
              checked: true,
              text: "Keep surfaces calm and reserve accent color for primary actions and active states",
            },
          ],
        },
      ],
      features: [
        { id: "f1", title: "Inline Relational Databases",    status: "Shipped",     priority: "High",   owner: "Amara Okafor",    initials: "AO", area: "Core",     dueDate: "2026-11-04" },
        { id: "f2", title: "Cmd+K Global Command Palette",   status: "Shipped",     priority: "High",   owner: "Louis Marchand",  initials: "LM", area: "UX",       dueDate: "2026-11-08" },
        { id: "f3", title: "Kanban Board Status Cycling",    status: "In Review",   priority: "High",   owner: "Priya Raman",     initials: "PR", area: "Database", dueDate: "2026-11-14" },
        { id: "f4", title: "Monthly Calendar View",          status: "In Progress", priority: "Medium", owner: "Priya Raman",     initials: "PR", area: "Database", dueDate: "2026-11-19" },
        { id: "f5", title: "Public API Scoped Tokens",       status: "In Progress", priority: "High",   owner: "Louis Marchand",  initials: "LM", area: "API",      dueDate: "2026-11-24" },
        { id: "f6", title: "Offline Mobile Draft Queue",     status: "Backlog",     priority: "Medium", owner: "Tomás Ferreira",  initials: "TF", area: "Mobile",   dueDate: "2026-11-27" },
        { id: "f7", title: "Violet & Mint Accent Switcher",  status: "Shipped",     priority: "Low",    owner: "Sofia Lindqvist", initials: "SL", area: "Design",   dueDate: "2026-11-11" },
        { id: "f8", title: "Webhook Retry & Delivery Logs",  status: "Backlog",     priority: "Low",    owner: "Tomás Ferreira",  initials: "TF", area: "API",      dueDate: "2026-11-29" },
      ],
      projects: [
        {
          id: "atlas",
          name: "Atlas — web app v2.0",
          summary: "Inline databases, a faster editor, and the public API.",
          owner: "Amara Okafor",
          dueDate: "Dec 18, 2026",
          status: "Active",
          milestones: [
            { name: "v2.0 Beta", dueDate: "Sep 26", done: true },
            { name: "v2.0 Launch", dueDate: "Nov 20", done: false },
            { name: "Public API", dueDate: "Dec 12", done: false },
          ],
        },
        {
          id: "mobile",
          name: "Mobile app — iOS & Android",
          summary: "The workspace in your pocket, with an offline draft queue.",
          owner: "Tomás Ferreira",
          dueDate: "Mar 31, 2027",
          status: "Active",
          milestones: [
            { name: "Offline Sync Engine", dueDate: "Dec 15", done: true },
            { name: "v1.0 Store Release", dueDate: "Jan 30", done: false },
          ],
        },
        {
          id: "website",
          name: "Website redesign",
          summary: "A faster marketing site that tells one story under 100 kB JS.",
          owner: "Sofia Lindqvist",
          dueDate: "Nov 30, 2026",
          status: "Active",
          milestones: [
            { name: "Interactive Demo", dueDate: "Nov 15", done: true },
            { name: "Changelog Launch", dueDate: "Nov 30", done: false },
          ],
        },
        {
          id: "design-system",
          name: "Design system 2.0",
          summary: "Unified mineral tokens, AA contrast, and component catalogue.",
          owner: "Priya Raman",
          dueDate: "Jan 15, 2027",
          status: "Planned",
          milestones: [
            { name: "Token Audit", dueDate: "Nov 10", done: true },
            { name: "Dark Mode Contrast Pass", dueDate: "Dec 05", done: false },
          ],
        },
      ],
      tickets: [
        { id: "VEY-101", projectId: "atlas",         title: "Optimize ProseMirror rendering on 1k+ block documents", status: "Done",        priority: "High",   assignee: "Louis Marchand",  initials: "LM" },
        { id: "VEY-102", projectId: "atlas",         title: "Add Kanban status pill cycling without drag latency",  status: "Done",        priority: "High",   assignee: "Priya Raman",     initials: "PR" },
        { id: "VEY-103", projectId: "atlas",         title: "Implement scoped bearer tokens for read/write API",    status: "In Progress", priority: "High",   assignee: "Louis Marchand",  initials: "LM" },
        { id: "VEY-104", projectId: "atlas",         title: "Publish webhook signature verification guide",         status: "Todo",        priority: "Medium", assignee: "Amara Okafor",    initials: "AO" },
        { id: "VEY-105", projectId: "mobile",        title: "Persist offline edits in IndexedDB queue",             status: "Done",        priority: "High",   assignee: "Tomás Ferreira",  initials: "TF" },
        { id: "VEY-106", projectId: "mobile",        title: "Build compact mobile drawer for page tree",            status: "In Review",   priority: "Medium", assignee: "Tomás Ferreira",  initials: "TF" },
        { id: "VEY-107", projectId: "website",       title: "Ship zero-dependency GitHub Pages interactive demo",   status: "Done",        priority: "High",   assignee: "Sofia Lindqvist", initials: "SL" },
        { id: "VEY-108", projectId: "website",       title: "Write v2.0 release notes with interactive previews",   status: "In Progress", priority: "Medium", assignee: "Sofia Lindqvist", initials: "SL" },
        { id: "VEY-109", projectId: "design-system", title: "Audit Violet & Mint focus halos in dark mode",         status: "Done",        priority: "Medium", assignee: "Priya Raman",     initials: "PR" },
        { id: "VEY-110", projectId: "design-system", title: "Document semantic spacing & radius scale",             status: "Todo",        priority: "Low",    assignee: "Priya Raman",     initials: "PR" },
      ],
    };
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  let state = {
    user: loadJSON(STORAGE_KEYS.SESSION, null),
    data: loadJSON(STORAGE_KEYS.DATA, null) || createDefaultData(),
    activeView: "page", // "page" | "database" | "projects"
    activePageId: "product-roadmap",
    expandedPages: { "product-roadmap": true, "meeting-notes": true },
    dbMode: "table", // "table" | "kanban" | "calendar"
    dbSearch: "",
    dbStatusFilter: "ALL",
    dbPriorityFilter: "ALL",
    calYear: 2026,
    calMonth: 10, // 0-indexed => November 2026
    ticketProjectFilter: "ALL",
    ticketStatusFilter: "ALL",
    cmdOpen: false,
    cmdSelectedIndex: 0,
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
    accent: localStorage.getItem(STORAGE_KEYS.ACCENT) || "violet",
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEYS.DATA, JSON.stringify(state.data));
      pulseSaveIndicator();
    } catch {
      // Ignore storage quota errors
    }
  }

  function saveSession(user) {
    state.user = user;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEYS.SESSION);
      }
    } catch {
      // Ignore
    }
  }

  /* ------------------------------------------------------------------------
     Theme & Accent
     ------------------------------------------------------------------------ */
  function applyAppearance() {
    const html = document.documentElement;
    html.classList.toggle("dark", state.theme === "dark");
    html.setAttribute("data-accent", state.accent);

    document.querySelectorAll(".theme-label").forEach((el) => {
      el.textContent = state.theme === "dark" ? "Light" : "Dark";
    });
    document.querySelectorAll(".accent-label").forEach((el) => {
      el.textContent = state.accent === "mint" ? "Mint" : "Violet";
    });

    try {
      localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
      localStorage.setItem(STORAGE_KEYS.ACCENT, state.accent);
    } catch {
      // Ignore
    }
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyAppearance();
    showToast(`Switched to ${state.theme === "dark" ? "Dark" : "Light"} mode`);
  }

  function toggleAccent() {
    state.accent = state.accent === "violet" ? "mint" : "violet";
    applyAppearance();
    showToast(`Accent color set to ${state.accent === "mint" ? "Mint" : "Violet"}`);
  }

  /* ------------------------------------------------------------------------
     Helpers: Icons, Badges, Escaping, Toast
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  let savePulseTimer = null;
  function pulseSaveIndicator() {
    const el = document.getElementById("save-indicator");
    if (!el) return;
    el.innerHTML = `<span class="save-dot"></span><span>Saved just now</span>`;
    clearTimeout(savePulseTimer);
    savePulseTimer = setTimeout(() => {
      el.innerHTML = `<span class="save-dot"></span><span>Saved locally</span>`;
    }, 1800);
  }

  const DB_STATUSES = ["Backlog", "In Progress", "In Review", "Shipped"];
  const DB_PRIORITIES = ["Low", "Medium", "High"];
  const TICKET_STATUSES = ["Todo", "In Progress", "In Review", "Done"];

  function statusPillClass(status) {
    switch (status) {
      case "Shipped":
      case "Done":
      case "Active":
        return "pill-green";
      case "In Review":
        return "pill-purple";
      case "In Progress":
        return "pill-blue";
      case "Planned":
        return "pill-teal";
      default:
        return "pill-gray";
    }
  }

  function priorityPillClass(priority) {
    switch (priority) {
      case "High":
        return "pill-red";
      case "Medium":
        return "pill-yellow";
      default:
        return "pill-gray";
    }
  }

  const ICONS = {
    file: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>`,
    star: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    chevron: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>`,
    sparkles: `<svg class="svg-icon" viewBox="0 0 24 24"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
    trash: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    copy: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    plus: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    table: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/></svg>`,
    kanban: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><rect x="3" y="3" width="5" height="18" rx="1"/><rect x="10" y="3" width="5" height="12" rx="1"/><rect x="17" y="3" width="4" height="15" rx="1"/></svg>`,
    calendar: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    search: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    checkCircle: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    circle: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>`,
    database: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`,
    ticket: `<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/></svg>`,
  };

  /* ------------------------------------------------------------------------
     Landing / Auth Logic
     ------------------------------------------------------------------------ */
  function initLanding() {
    const container = document.getElementById("seeded-accounts");
    container.innerHTML = ACCOUNTS.filter((a) => !a.hiddenChip)
      .map(
        (acc) => `
        <button type="button" class="account-chip" data-email="${esc(acc.email)}">
          <span>${esc(acc.name.split(" ")[0])}</span>
          <span class="pill ${acc.pill}" style="padding:0 5px;font-size:10px;">${esc(acc.role)}</span>
        </button>`
      )
      .join("");

    container.addEventListener("click", (e) => {
      const chip = e.target.closest(".account-chip");
      if (!chip) return;
      document.getElementById("login-email").value = chip.dataset.email;
      document.getElementById("login-password").value = "password123";
      document.getElementById("login-error").classList.add("hidden");
      showToast(`Prefilled ${chip.dataset.email}`);
    });

    document.getElementById("fill-demo-btn").addEventListener("click", () => {
      document.getElementById("login-email").value = "demo@veyra.local";
      document.getElementById("login-password").value = "password123";
      document.getElementById("login-error").classList.add("hidden");
      showToast("Demo credentials filled — click Sign In");
    });

    document.getElementById("login-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      const errBox = document.getElementById("login-error");
      const errText = document.getElementById("login-error-text");

      const account = ACCOUNTS.find((a) => a.email === email && a.password === password);
      if (!account) {
        errText.textContent = "Invalid credentials. Use demo@veyra.local / password123 (or any seeded team account).";
        errBox.classList.remove("hidden");
        return;
      }

      errBox.classList.add("hidden");
      saveSession({
        email: account.email,
        name: account.name,
        role: account.role,
        initials: account.initials,
        pill: account.pill,
      });
      renderApp();
      showToast(`Signed in as ${account.name} (${account.role})`);
    });
  }

  /* ------------------------------------------------------------------------
     App Shell Rendering
     ------------------------------------------------------------------------ */
  function renderApp() {
    const landing = document.getElementById("landing-view");
    const workspace = document.getElementById("workspace-view");

    if (!state.user) {
      landing.classList.remove("hidden");
      workspace.classList.add("hidden");
      return;
    }

    landing.classList.add("hidden");
    workspace.classList.remove("hidden");

    // Populate user badge
    document.getElementById("sidebar-user-avatar").textContent = state.user.initials;
    document.getElementById("sidebar-user-name").textContent = state.user.name;
    document.getElementById("sidebar-user-email").textContent = state.user.email;
    const roleBadge = document.getElementById("sidebar-role-badge");
    roleBadge.textContent = state.user.role;
    roleBadge.className = `pill ${state.user.pill || "pill-purple"}`;

    renderSidebar();
    renderMainView();
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("open");
  }

  /* ------------------------------------------------------------------------
     Sidebar Navigation
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    // Favorites
    const favSection = document.getElementById("favorites-section");
    const favList = document.getElementById("favorites-list");
    const favPages = state.data.pages.filter((p) => p.favorite);
    favSection.classList.toggle("hidden", favPages.length === 0);
    favList.innerHTML = favPages
      .map(
        (p) => `
        <button type="button" class="nav-item ${state.activeView === "page" && state.activePageId === p.id ? "active" : ""}" data-open-page="${esc(p.id)}">
          ${ICONS.star}
          <span class="nav-item-label">${esc(p.title)}</span>
        </button>`
      )
      .join("");

    // Nested Pages Tree
    const rootPages = state.data.pages.filter((p) => !p.parentId);
    const treeEl = document.getElementById("pages-tree");
    treeEl.innerHTML = rootPages
      .map((root) => {
        const children = state.data.pages.filter((c) => c.parentId === root.id);
        const expanded = !!state.expandedPages[root.id];
        const isActive = state.activeView === "page" && state.activePageId === root.id;
        return `
          <div>
            <div class="nav-item ${isActive ? "active" : ""}" style="padding-left:4px;gap:4px;">
              ${
                children.length > 0
                  ? `<button type="button" class="nav-chevron ${expanded ? "expanded" : ""}" data-toggle-expand="${esc(root.id)}" aria-label="Toggle subpages">${ICONS.chevron}</button>`
                  : `<span style="width:18px;flex-shrink:0;"></span>`
              }
              <button type="button" class="nav-item-label" style="display:flex;align-items:center;gap:8px;text-align:left;" data-open-page="${esc(root.id)}">
                ${ICONS.file}
                <span class="nav-item-label">${esc(root.title)}</span>
              </button>
            </div>
            ${
              children.length > 0 && expanded
                ? `<div class="nav-child-list">
                    ${children
                      .map((c) => {
                        const cActive = state.activeView === "page" && state.activePageId === c.id;
                        return `
                          <button type="button" class="nav-item ${cActive ? "active" : ""}" data-open-page="${esc(c.id)}">
                            ${ICONS.file}
                            <span class="nav-item-label">${esc(c.title)}</span>
                          </button>`;
                      })
                      .join("")}
                   </div>`
                : ""
            }
          </div>`;
      })
      .join("");

    // Workspace Views active state
    document.getElementById("nav-database-btn").classList.toggle("active", state.activeView === "database");
    document.getElementById("nav-projects-btn").classList.toggle("active", state.activeView === "projects");
  }

  /* ------------------------------------------------------------------------
     Topbar & Main View Router
     ------------------------------------------------------------------------ */
  function renderMainView() {
    const breadcrumbs = document.getElementById("topbar-breadcrumbs");
    const favBtn = document.getElementById("favorite-toggle-btn");

    if (state.activeView === "page") {
      let page = state.data.pages.find((p) => p.id === state.activePageId);
      if (!page) {
        page = state.data.pages[0];
        state.activePageId = page.id;
      }
      const parent = page.parentId ? state.data.pages.find((p) => p.id === page.parentId) : null;
      breadcrumbs.innerHTML = parent
        ? `<span>Demo Workspace</span> <span>/</span> <span>${esc(parent.title)}</span> <span>/</span> <strong>${esc(page.title)}</strong>`
        : `<span>Demo Workspace</span> <span>/</span> <strong>${esc(page.title)}</strong>`;

      favBtn.classList.remove("hidden");
      favBtn.style.color = page.favorite ? "var(--accent)" : "";
      favBtn.querySelector("polygon").setAttribute("fill", page.favorite ? "currentColor" : "none");
      renderPageEditor(page);
    } else if (state.activeView === "database") {
      breadcrumbs.innerHTML = `<span>Demo Workspace</span> <span>/</span> <strong>Feature Tracker</strong>`;
      favBtn.classList.add("hidden");
      renderDatabaseView();
    } else {
      breadcrumbs.innerHTML = `<span>Demo Workspace</span> <span>/</span> <strong>Projects &amp; Tickets</strong>`;
      favBtn.classList.add("hidden");
      renderProjectsView();
    }
  }

  /* ------------------------------------------------------------------------
     VIEW 1: INTERACTIVE PAGE BLOCK EDITOR
     ------------------------------------------------------------------------ */
  function renderPageEditor(page) {
    const main = document.getElementById("workspace-main");
    const checkBlocks = page.blocks.filter((b) => b.type === "checklist");
    const checkedCount = checkBlocks.filter((b) => b.checked).length;

    main.innerHTML = `
      <div class="page-container">
        <div class="page-meta-row">
          <span class="pill pill-purple">Page</span>
          <span class="pill pill-gray">${esc(page.updatedBy)}</span>
          <span class="pill pill-gray">${esc(page.updatedAt)}</span>
          ${
            checkBlocks.length > 0
              ? `<span class="pill pill-teal">${checkedCount}/${checkBlocks.length} tasks done</span>`
              : ""
          }
        </div>

        <input id="page-title-input" class="page-title-input" type="text" value="${esc(page.title)}" aria-label="Page title" />

        <div class="editor-toolbar">
          <span class="editor-toolbar-label">Add block:</span>
          <button type="button" class="btn btn-secondary btn-sm" data-add-block="h2">${ICONS.plus}<span>Heading</span></button>
          <button type="button" class="btn btn-secondary btn-sm" data-add-block="paragraph">${ICONS.plus}<span>Paragraph</span></button>
          <button type="button" class="btn btn-secondary btn-sm" data-add-block="checklist">${ICONS.plus}<span>Checklist</span></button>
          <button type="button" class="btn btn-secondary btn-sm" data-add-block="callout">${ICONS.plus}<span>Callout</span></button>
          <button type="button" class="btn btn-secondary btn-sm" data-add-block="code">${ICONS.plus}<span>Code</span></button>
        </div>

        <div class="blocks-list" id="blocks-list">
          ${page.blocks.map((block) => renderBlockHTML(block)).join("")}
        </div>
      </div>
    `;

    // Title input binding
    const titleInput = document.getElementById("page-title-input");
    titleInput.addEventListener("input", () => {
      page.title = titleInput.value.trim() || "Untitled Page";
      page.updatedBy = state.user.name;
      page.updatedAt = "Edited just now";
      saveData();
      renderSidebar();
      const strong = document.querySelector("#topbar-breadcrumbs strong");
      if (strong) strong.textContent = page.title;
    });

    // Add block buttons
    main.querySelectorAll("[data-add-block]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.addBlock;
        const id = "b_" + Date.now();
        if (type === "h2") page.blocks.push({ id, type: "h2", text: "New Section Heading" });
        if (type === "paragraph") page.blocks.push({ id, type: "paragraph", text: "Click to write your ideas here..." });
        if (type === "checklist") page.blocks.push({ id, type: "checklist", checked: false, text: "New action item" });
        if (type === "callout") page.blocks.push({ id, type: "callout", text: "Important note or key takeaway." });
        if (type === "code") page.blocks.push({ id, type: "code", language: "typescript", code: `// Type your snippet here\nconst workspace = "Veyra";` });
        page.updatedBy = state.user.name;
        page.updatedAt = "Edited just now";
        saveData();
        renderPageEditor(page);
      });
    });

    // Block interactions (contenteditable, checkboxes, delete, copy, add row)
    const blocksList = document.getElementById("blocks-list");

    blocksList.addEventListener("input", (e) => {
      const editable = e.target.closest("[data-block-field]");
      if (editable) {
        const block = page.blocks.find((b) => b.id === editable.dataset.blockId);
        if (!block) return;
        block[editable.dataset.blockField] = editable.textContent;
        page.updatedBy = state.user.name;
        page.updatedAt = "Edited just now";
        saveData();
        return;
      }

      const cell = e.target.closest("[data-table-cell]");
      if (cell) {
        const block = page.blocks.find((b) => b.id === cell.dataset.blockId);
        if (!block) return;
        const r = Number(cell.dataset.row);
        const c = Number(cell.dataset.col);
        block.rows[r][c] = cell.textContent;
        page.updatedBy = state.user.name;
        page.updatedAt = "Edited just now";
        saveData();
      }
    });

    blocksList.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-check-block]");
      if (!cb) return;
      const block = page.blocks.find((b) => b.id === cb.dataset.checkBlock);
      if (!block) return;
      block.checked = cb.checked;
      page.updatedBy = state.user.name;
      page.updatedAt = "Edited just now";
      saveData();
      renderPageEditor(page);
    });

    blocksList.addEventListener("click", (e) => {
      const delBtn = e.target.closest("[data-delete-block]");
      if (delBtn) {
        page.blocks = page.blocks.filter((b) => b.id !== delBtn.dataset.deleteBlock);
        saveData();
        renderPageEditor(page);
        showToast("Block removed");
        return;
      }

      const copyBtn = e.target.closest("[data-copy-code]");
      if (copyBtn) {
        const block = page.blocks.find((b) => b.id === copyBtn.dataset.copyCode);
        if (block && navigator.clipboard) {
          navigator.clipboard.writeText(block.code).catch(() => {});
        }
        showToast("Code copied to clipboard");
        return;
      }

      const addRowBtn = e.target.closest("[data-add-table-row]");
      if (addRowBtn) {
        const block = page.blocks.find((b) => b.id === addRowBtn.dataset.addTableRow);
        if (!block) return;
        block.rows.push(block.headers.map((_, idx) => (idx === 0 ? "New item" : "—")));
        saveData();
        renderPageEditor(page);
      }
    });
  }

  function renderBlockHTML(block) {
    const deleteBtn = `<button type="button" class="block-delete-btn" data-delete-block="${esc(block.id)}" title="Delete block">${ICONS.trash}</button>`;

    if (block.type === "h2") {
      return `<div class="block-row">
        <div class="block-h2" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-block-field="text">${esc(block.text)}</div>
        ${deleteBtn}
      </div>`;
    }

    if (block.type === "paragraph") {
      return `<div class="block-row">
        <div class="block-p" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-block-field="text">${esc(block.text)}</div>
        ${deleteBtn}
      </div>`;
    }

    if (block.type === "checklist") {
      return `<div class="block-row">
        <div class="block-checklist ${block.checked ? "checked" : ""}">
          <input type="checkbox" data-check-block="${esc(block.id)}" ${block.checked ? "checked" : ""} aria-label="Toggle task" />
          <div class="block-checklist-text" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-block-field="text">${esc(block.text)}</div>
        </div>
        ${deleteBtn}
      </div>`;
    }

    if (block.type === "callout") {
      return `<div class="block-row">
        <div class="block-callout">
          <div class="block-callout-icon">${ICONS.sparkles}</div>
          <div class="block-callout-text" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-block-field="text">${esc(block.text)}</div>
        </div>
        ${deleteBtn}
      </div>`;
    }

    if (block.type === "code") {
      return `<div class="block-row">
        <div class="block-code-wrap">
          <div class="block-code-header">
            <span>${esc(block.language || "code")}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="btn btn-ghost btn-sm" data-copy-code="${esc(block.id)}" style="height:24px;padding:0 7px;font-size:11.5px;">
                ${ICONS.copy}<span>Copy</span>
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-delete-block="${esc(block.id)}" style="height:24px;padding:0 6px;">
                ${ICONS.trash}
              </button>
            </div>
          </div>
          <pre class="block-code-pre" contenteditable="true" spellcheck="false" data-block-id="${esc(block.id)}" data-block-field="code">${esc(block.code)}</pre>
        </div>
      </div>`;
    }

    if (block.type === "table") {
      return `<div class="block-row">
        <div class="block-table-wrap">
          <div class="block-table-scroll">
            <table class="editor-table">
              <thead>
                <tr>${block.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${block.rows
                  .map(
                    (row, rIdx) =>
                      `<tr>${row
                        .map(
                          (cell, cIdx) =>
                            `<td contenteditable="true" spellcheck="false" data-table-cell="1" data-block-id="${esc(block.id)}" data-row="${rIdx}" data-col="${cIdx}">${esc(cell)}</td>`
                        )
                        .join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="block-table-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-add-table-row="${esc(block.id)}">
              ${ICONS.plus}<span>Add Row</span>
            </button>
          </div>
        </div>
      </div>`;
    }

    return "";
  }

  /* ------------------------------------------------------------------------
     VIEW 2: RELATIONAL DATABASE (Table / Kanban / Calendar)
     ------------------------------------------------------------------------ */
  function getFilteredFeatures() {
    const q = state.dbSearch.trim().toLowerCase();
    return state.data.features.filter((item) => {
      if (state.dbStatusFilter !== "ALL" && item.status !== state.dbStatusFilter) return false;
      if (state.dbPriorityFilter !== "ALL" && item.priority !== state.dbPriorityFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.owner} ${item.area} ${item.status} ${item.priority}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderDatabaseView() {
    const main = document.getElementById("workspace-main");
    const all = state.data.features;
    const filtered = getFilteredFeatures();

    const shippedCount = all.filter((f) => f.status === "Shipped").length;
    const activeCount = all.filter((f) => f.status === "In Progress" || f.status === "In Review").length;
    const highCount = all.filter((f) => f.priority === "High").length;

    main.innerHTML = `
      <div class="wide-container">
        <div class="view-header">
          <div>
            <h1 class="view-title">Feature Tracker</h1>
            <p class="view-subtitle">Relational database — click any status or priority pill to cycle values across all views.</p>
          </div>
          <button type="button" id="toggle-add-feature" class="btn btn-primary">
            ${ICONS.plus}<span>New Feature</span>
          </button>
        </div>

        <div id="add-feature-bar" class="inline-add-bar hidden">
          <input id="new-feature-title" type="text" placeholder="Feature name (e.g. Custom Rollup Formulas)" />
          <select id="new-feature-area" class="filter-select">
            <option value="Core">Core</option>
            <option value="Database">Database</option>
            <option value="UX">UX</option>
            <option value="API">API</option>
            <option value="Mobile">Mobile</option>
          </select>
          <select id="new-feature-priority" class="filter-select">
            <option value="High">High Priority</option>
            <option value="Medium" selected>Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <input id="new-feature-date" type="date" class="filter-select" value="2026-11-22" />
          <button type="button" id="confirm-add-feature" class="btn btn-primary btn-sm">Add</button>
        </div>

        <div class="kpi-grid">
          <div class="kpi-card">
            <div class="kpi-label">Total Features</div>
            <div class="kpi-value">${all.length}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Active (In Progress / Review)</div>
            <div class="kpi-value">${activeCount}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Shipped</div>
            <div class="kpi-value">${shippedCount}</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">High Priority</div>
            <div class="kpi-value">${highCount}</div>
          </div>
        </div>

        <div class="db-toolbar">
          <div class="segmented-control" role="tablist" aria-label="Database view switcher">
            <button type="button" class="seg-btn ${state.dbMode === "table" ? "active" : ""}" data-db-mode="table">${ICONS.table}<span>Table</span></button>
            <button type="button" class="seg-btn ${state.dbMode === "kanban" ? "active" : ""}" data-db-mode="kanban">${ICONS.kanban}<span>Kanban</span></button>
            <button type="button" class="seg-btn ${state.dbMode === "calendar" ? "active" : ""}" data-db-mode="calendar">${ICONS.calendar}<span>Calendar</span></button>
          </div>

          <div class="db-filters">
            <div class="search-input-wrap">
              ${ICONS.search}
              <input id="db-search-input" class="search-input" type="text" value="${esc(state.dbSearch)}" placeholder="Filter features..." />
            </div>
            <select id="db-status-filter" class="filter-select" aria-label="Filter by status">
              <option value="ALL" ${state.dbStatusFilter === "ALL" ? "selected" : ""}>All Statuses</option>
              ${DB_STATUSES.map((s) => `<option value="${s}" ${state.dbStatusFilter === s ? "selected" : ""}>${s}</option>`).join("")}
            </select>
            <select id="db-priority-filter" class="filter-select" aria-label="Filter by priority">
              <option value="ALL" ${state.dbPriorityFilter === "ALL" ? "selected" : ""}>All Priorities</option>
              ${DB_PRIORITIES.map((p) => `<option value="${p}" ${state.dbPriorityFilter === p ? "selected" : ""}>${p}</option>`).join("")}
            </select>
          </div>
        </div>

        <div id="db-view-body">
          ${
            state.dbMode === "table"
              ? renderDbTableHTML(filtered)
              : state.dbMode === "kanban"
              ? renderDbKanbanHTML(filtered)
              : renderDbCalendarHTML(filtered)
          }
        </div>
      </div>
    `;

    // View mode switcher
    main.querySelectorAll("[data-db-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.dbMode = btn.dataset.dbMode;
        renderDatabaseView();
      });
    });

    // Filters
    const searchInput = document.getElementById("db-search-input");
    searchInput.addEventListener("input", () => {
      state.dbSearch = searchInput.value;
      document.getElementById("db-view-body").innerHTML =
        state.dbMode === "table"
          ? renderDbTableHTML(getFilteredFeatures())
          : state.dbMode === "kanban"
          ? renderDbKanbanHTML(getFilteredFeatures())
          : renderDbCalendarHTML(getFilteredFeatures());
      bindDbInteractiveControls();
    });

    document.getElementById("db-status-filter").addEventListener("change", (e) => {
      state.dbStatusFilter = e.target.value;
      renderDatabaseView();
    });
    document.getElementById("db-priority-filter").addEventListener("change", (e) => {
      state.dbPriorityFilter = e.target.value;
      renderDatabaseView();
    });

    // Add feature bar
    document.getElementById("toggle-add-feature").addEventListener("click", () => {
      const bar = document.getElementById("add-feature-bar");
      bar.classList.toggle("hidden");
      if (!bar.classList.contains("hidden")) {
        document.getElementById("new-feature-title").focus();
      }
    });
    document.getElementById("confirm-add-feature").addEventListener("click", () => {
      const titleEl = document.getElementById("new-feature-title");
      const title = titleEl.value.trim();
      if (!title) {
        titleEl.focus();
        return;
      }
      state.data.features.unshift({
        id: "f_" + Date.now(),
        title,
        status: "Backlog",
        priority: document.getElementById("new-feature-priority").value,
        owner: state.user.name,
        initials: state.user.initials,
        area: document.getElementById("new-feature-area").value,
        dueDate: document.getElementById("new-feature-date").value || "2026-11-22",
      });
      saveData();
      renderDatabaseView();
      showToast(`Added "${title}" to Feature Tracker`);
    });

    bindDbInteractiveControls();
  }

  function bindDbInteractiveControls() {
    const body = document.getElementById("db-view-body");
    if (!body) return;

    body.querySelectorAll("[data-cycle-feature-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.data.features.find((f) => f.id === btn.dataset.cycleFeatureStatus);
        if (!item) return;
        const idx = DB_STATUSES.indexOf(item.status);
        item.status = DB_STATUSES[(idx + 1) % DB_STATUSES.length];
        saveData();
        renderDatabaseView();
        showToast(`"${item.title}" moved to ${item.status}`);
      });
    });

    body.querySelectorAll("[data-cycle-feature-priority]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = state.data.features.find((f) => f.id === btn.dataset.cycleFeaturePriority);
        if (!item) return;
        const idx = DB_PRIORITIES.indexOf(item.priority);
        item.priority = DB_PRIORITIES[(idx + 1) % DB_PRIORITIES.length];
        saveData();
        renderDatabaseView();
      });
    });

    const prevBtn = body.querySelector("#cal-prev-btn");
    const nextBtn = body.querySelector("#cal-next-btn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        state.calMonth -= 1;
        if (state.calMonth < 0) {
          state.calMonth = 11;
          state.calYear -= 1;
        }
        renderDatabaseView();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        state.calMonth += 1;
        if (state.calMonth > 11) {
          state.calMonth = 0;
          state.calYear += 1;
        }
        renderDatabaseView();
      });
    }
  }

  function renderDbTableHTML(items) {
    if (items.length === 0) {
      return `<div class="db-table-card"><div class="cmd-empty">No features match the current filters.</div></div>`;
    }
    return `
      <div class="db-table-card">
        <div class="db-table-scroll">
          <table class="db-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Area</th>
                <th>Owner</th>
                <th>Target Date</th>
              </tr>
            </thead>
            <tbody>
              ${items
                .map(
                  (f) => `
                  <tr>
                    <td><strong>${esc(f.title)}</strong></td>
                    <td>
                      <button type="button" class="pill pill-clickable ${statusPillClass(f.status)}" data-cycle-feature-status="${esc(f.id)}" title="Click to advance status">
                        <span class="dot"></span><span>${esc(f.status)}</span>
                      </button>
                    </td>
                    <td>
                      <button type="button" class="pill pill-clickable ${priorityPillClass(f.priority)}" data-cycle-feature-priority="${esc(f.id)}" title="Click to change priority">
                        ${esc(f.priority)}
                      </button>
                    </td>
                    <td><span class="pill pill-teal">${esc(f.area)}</span></td>
                    <td>
                      <span class="owner-cell">
                        <span class="avatar avatar-sm">${esc(f.initials)}</span>
                        <span>${esc(f.owner)}</span>
                      </span>
                    </td>
                    <td style="font-family:var(--font-mono);font-size:12.5px;color:var(--muted);">${esc(f.dueDate)}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderDbKanbanHTML(items) {
    return `
      <div class="kanban-grid">
        ${DB_STATUSES.map((colStatus) => {
          const colItems = items.filter((f) => f.status === colStatus);
          return `
            <div class="kanban-col">
              <div class="kanban-col-header">
                <span class="pill ${statusPillClass(colStatus)}"><span class="dot"></span><span>${esc(colStatus)}</span></span>
                <span class="kanban-count">${colItems.length}</span>
              </div>
              ${
                colItems.length === 0
                  ? `<div class="cmd-empty" style="padding:18px 8px;font-size:12.5px;">No items</div>`
                  : colItems
                      .map(
                        (f) => `
                        <div class="kanban-card">
                          <div class="kanban-card-title">${esc(f.title)}</div>
                          <div class="kanban-card-meta">
                            <button type="button" class="pill pill-clickable ${statusPillClass(f.status)}" data-cycle-feature-status="${esc(f.id)}" title="Click to move to next column">
                              <span>Move →</span>
                            </button>
                            <button type="button" class="pill pill-clickable ${priorityPillClass(f.priority)}" data-cycle-feature-priority="${esc(f.id)}">
                              ${esc(f.priority)}
                            </button>
                          </div>
                          <div class="kanban-card-footer">
                            <span class="owner-cell">
                              <span class="avatar avatar-sm">${esc(f.initials)}</span>
                              <span>${esc(f.owner.split(" ")[0])}</span>
                            </span>
                            <span>${esc(f.dueDate.slice(5))}</span>
                          </div>
                        </div>`
                      )
                      .join("")
              }
            </div>`;
        }).join("")}
      </div>
    `;
  }

  function renderDbCalendarHTML(items) {
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    const firstDay = new Date(state.calYear, state.calMonth, 1).getDay();
    const daysInMonth = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const prevMonthDays = new Date(state.calYear, state.calMonth, 0).getDate();

    const cells = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, other: true, dateStr: "" });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const mm = String(state.calMonth + 1).padStart(2, "0");
      const dd = String(d).padStart(2, "0");
      cells.push({ day: d, other: false, dateStr: `${state.calYear}-${mm}-${dd}` });
    }
    while (cells.length % 7 !== 0) {
      cells.push({ day: cells.length - (firstDay + daysInMonth) + 1, other: true, dateStr: "" });
    }

    return `
      <div class="calendar-card">
        <div class="calendar-header">
          <span class="calendar-month-title">${monthNames[state.calMonth]} ${state.calYear}</span>
          <div style="display:flex;gap:6px;">
            <button type="button" id="cal-prev-btn" class="btn btn-secondary btn-sm">Prev</button>
            <button type="button" id="cal-next-btn" class="btn btn-secondary btn-sm">Next</button>
          </div>
        </div>
        <div class="calendar-weekdays">
          ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<div class="calendar-weekday">${d}</div>`).join("")}
        </div>
        <div class="calendar-grid">
          ${cells
            .map((cell) => {
              const dayEvents = cell.dateStr ? items.filter((f) => f.dueDate === cell.dateStr) : [];
              return `
                <div class="calendar-cell ${cell.other ? "other-month" : ""}">
                  <span class="calendar-day-num">${cell.day}</span>
                  ${dayEvents
                    .map(
                      (ev) => `
                      <button type="button" class="calendar-event pill-clickable ${statusPillClass(ev.status)}" data-cycle-feature-status="${esc(ev.id)}" title="${esc(ev.title)} (${esc(ev.status)}) — click to advance status">
                        ${esc(ev.title)}
                      </button>`
                    )
                    .join("")}
                </div>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW 3: PROJECTS & TICKETS
     ------------------------------------------------------------------------ */
  function renderProjectsView() {
    const main = document.getElementById("workspace-main");
    const projects = state.data.projects;
    const filteredTickets = state.data.tickets.filter((t) => {
      if (state.ticketProjectFilter !== "ALL" && t.projectId !== state.ticketProjectFilter) return false;
      if (state.ticketStatusFilter !== "ALL" && t.status !== state.ticketStatusFilter) return false;
      return true;
    });

    main.innerHTML = `
      <div class="wide-container">
        <div class="view-header">
          <div>
            <h1 class="view-title">Projects &amp; Tickets</h1>
            <p class="view-subtitle">Click any ticket status pill to toggle progress — milestone bars recalculate automatically.</p>
          </div>
          <button type="button" id="toggle-add-ticket" class="btn btn-primary">
            ${ICONS.plus}<span>New Ticket</span>
          </button>
        </div>

        <div id="add-ticket-bar" class="inline-add-bar hidden">
          <input id="new-ticket-title" type="text" placeholder="Ticket summary (e.g. Add CSV export to Feature Tracker)" />
          <select id="new-ticket-project" class="filter-select">
            ${projects.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}
          </select>
          <select id="new-ticket-priority" class="filter-select">
            <option value="High">High Priority</option>
            <option value="Medium" selected>Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <button type="button" id="confirm-add-ticket" class="btn btn-primary btn-sm">Create Ticket</button>
        </div>

        <div class="projects-grid">
          ${projects
            .map((proj) => {
              const pTickets = state.data.tickets.filter((t) => t.projectId === proj.id);
              const doneTickets = pTickets.filter((t) => t.status === "Done").length;
              const pct = pTickets.length ? Math.round((doneTickets / pTickets.length) * 100) : 0;
              return `
                <div class="project-card">
                  <div class="project-card-top">
                    <div>
                      <h2 class="project-name">${esc(proj.name)}</h2>
                      <p class="project-summary">${esc(proj.summary)}</p>
                    </div>
                    <span class="pill ${statusPillClass(proj.status)}">${esc(proj.status)}</span>
                  </div>

                  <div>
                    <div class="progress-meta">
                      <span>${doneTickets} of ${pTickets.length} tickets done</span>
                      <span>${pct}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${pct}%;"></div>
                    </div>
                  </div>

                  <div class="milestones-list">
                    ${proj.milestones
                      .map(
                        (m) => `
                        <div class="milestone-row">
                          <span class="milestone-left" style="color:${m.done ? "var(--success)" : "var(--muted)"};">
                            ${m.done ? ICONS.checkCircle : ICONS.circle}
                            <span style="color:var(--fg);font-weight:550;">${esc(m.name)}</span>
                          </span>
                          <span style="color:var(--muted);font-size:12px;">Due ${esc(m.dueDate)}</span>
                        </div>`
                      )
                      .join("")}
                  </div>
                </div>`;
            })
            .join("")}
        </div>

        <div class="tickets-card">
          <div class="tickets-header">
            <h3>Active Tickets (${filteredTickets.length})</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <select id="ticket-project-filter" class="filter-select" aria-label="Filter tickets by project">
                <option value="ALL" ${state.ticketProjectFilter === "ALL" ? "selected" : ""}>All Projects</option>
                ${projects.map((p) => `<option value="${esc(p.id)}" ${state.ticketProjectFilter === p.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
              </select>
              <select id="ticket-status-filter" class="filter-select" aria-label="Filter tickets by status">
                <option value="ALL" ${state.ticketStatusFilter === "ALL" ? "selected" : ""}>All Statuses</option>
                ${TICKET_STATUSES.map((s) => `<option value="${s}" ${state.ticketStatusFilter === s ? "selected" : ""}>${s}</option>`).join("")}
              </select>
            </div>
          </div>

          <div>
            ${
              filteredTickets.length === 0
                ? `<div class="cmd-empty">No tickets match the selected filters.</div>`
                : filteredTickets
                    .map((t) => {
                      const proj = projects.find((p) => p.id === t.projectId);
                      return `
                        <div class="ticket-row">
                          <span class="ticket-key">${esc(t.id)}</span>
                          <span class="${t.status === "Done" ? "ticket-title-done" : ""}" style="font-weight:550;">${esc(t.title)}</span>
                          <span class="ticket-hide-sm" style="font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(proj ? proj.name.split("—")[0].trim() : "")}</span>
                          <span>
                            <button type="button" class="pill pill-clickable ${statusPillClass(t.status)}" data-cycle-ticket-status="${esc(t.id)}" title="Click to toggle ticket status">
                              <span class="dot"></span><span>${esc(t.status)}</span>
                            </button>
                          </span>
                          <span class="ticket-hide-sm">
                            <span class="pill ${priorityPillClass(t.priority)}">${esc(t.priority)}</span>
                          </span>
                          <span class="owner-cell ticket-hide-sm">
                            <span class="avatar avatar-sm">${esc(t.initials)}</span>
                            <span style="font-size:12.5px;">${esc(t.assignee.split(" ")[0])}</span>
                          </span>
                        </div>`;
                    })
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    // Bind project & ticket controls
    document.getElementById("ticket-project-filter").addEventListener("change", (e) => {
      state.ticketProjectFilter = e.target.value;
      renderProjectsView();
    });
    document.getElementById("ticket-status-filter").addEventListener("change", (e) => {
      state.ticketStatusFilter = e.target.value;
      renderProjectsView();
    });

    document.getElementById("toggle-add-ticket").addEventListener("click", () => {
      const bar = document.getElementById("add-ticket-bar");
      bar.classList.toggle("hidden");
      if (!bar.classList.contains("hidden")) {
        document.getElementById("new-ticket-title").focus();
      }
    });

    document.getElementById("confirm-add-ticket").addEventListener("click", () => {
      const titleEl = document.getElementById("new-ticket-title");
      const title = titleEl.value.trim();
      if (!title) {
        titleEl.focus();
        return;
      }
      const nextNum = 101 + state.data.tickets.length;
      state.data.tickets.unshift({
        id: `VEY-${nextNum}`,
        projectId: document.getElementById("new-ticket-project").value,
        title,
        status: "Todo",
        priority: document.getElementById("new-ticket-priority").value,
        assignee: state.user.name,
        initials: state.user.initials,
      });
      saveData();
      renderProjectsView();
      showToast(`Created ticket VEY-${nextNum}`);
    });

    main.querySelectorAll("[data-cycle-ticket-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ticket = state.data.tickets.find((t) => t.id === btn.dataset.cycleTicketStatus);
        if (!ticket) return;
        const idx = TICKET_STATUSES.indexOf(ticket.status);
        ticket.status = TICKET_STATUSES[(idx + 1) % TICKET_STATUSES.length];
        saveData();
        renderProjectsView();
        showToast(`${ticket.id} marked as ${ticket.status}`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     QUICK SEARCH (Cmd+K)
     ------------------------------------------------------------------------ */
  function getSearchItems(query) {
    const q = query.trim().toLowerCase();
    const results = [];

    state.data.pages.forEach((p) => {
      if (!q || p.title.toLowerCase().includes(q)) {
        results.push({ type: "Page", icon: ICONS.file, title: p.title, sub: p.updatedAt, action: () => openPage(p.id) });
      }
    });

    state.data.features.forEach((f) => {
      if (!q || f.title.toLowerCase().includes(q) || f.area.toLowerCase().includes(q) || f.status.toLowerCase().includes(q)) {
        results.push({
          type: "Feature",
          icon: ICONS.database,
          title: f.title,
          sub: `${f.status} · ${f.owner}`,
          action: () => {
            state.activeView = "database";
            state.dbSearch = f.title;
            renderSidebar();
            renderMainView();
          },
        });
      }
    });

    state.data.tickets.forEach((t) => {
      if (!q || t.title.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)) {
        results.push({
          type: "Ticket",
          icon: ICONS.ticket,
          title: `${t.id} — ${t.title}`,
          sub: `${t.status} · ${t.assignee}`,
          action: () => {
            state.activeView = "projects";
            state.ticketProjectFilter = t.projectId;
            renderSidebar();
            renderMainView();
          },
        });
      }
    });

    return results.slice(0, 14);
  }

  let currentCmdItems = [];

  function openCmdModal() {
    if (!state.user) return;
    state.cmdOpen = true;
    state.cmdSelectedIndex = 0;
    const backdrop = document.getElementById("cmd-modal-backdrop");
    const input = document.getElementById("cmd-input");
    backdrop.classList.remove("hidden");
    input.value = "";
    renderCmdResults("");
    setTimeout(() => input.focus(), 10);
  }

  function closeCmdModal() {
    state.cmdOpen = false;
    document.getElementById("cmd-modal-backdrop").classList.add("hidden");
  }

  function renderCmdResults(query) {
    currentCmdItems = getSearchItems(query);
    if (state.cmdSelectedIndex >= currentCmdItems.length) {
      state.cmdSelectedIndex = 0;
    }
    const container = document.getElementById("cmd-results");
    if (currentCmdItems.length === 0) {
      container.innerHTML = `<div class="cmd-empty">No matching pages, features, or tickets.</div>`;
      return;
    }
    container.innerHTML = currentCmdItems
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item ${idx === state.cmdSelectedIndex ? "selected" : ""}" data-cmd-idx="${idx}">
          <span class="cmd-item-left">
            ${item.icon}
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(item.title)}</span>
          </span>
          <span class="cmd-item-sub">${esc(item.type)}</span>
        </button>`
      )
      .join("");
  }

  function openPage(pageId) {
    state.activeView = "page";
    state.activePageId = pageId;
    closeMobileSidebar();
    renderSidebar();
    renderMainView();
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners & Boot
     ------------------------------------------------------------------------ */
  function bindGlobalEvents() {
    // Theme & Accent toggles (both landing & workspace)
    document.getElementById("landing-theme-btn").addEventListener("click", toggleTheme);
    document.getElementById("ws-theme-btn").addEventListener("click", toggleTheme);
    document.getElementById("landing-accent-btn").addEventListener("click", toggleAccent);
    document.getElementById("ws-accent-btn").addEventListener("click", toggleAccent);

    // Sign out
    document.getElementById("signout-btn").addEventListener("click", () => {
      saveSession(null);
      closeMobileSidebar();
      renderApp();
      showToast("Signed out of Demo Workspace");
    });

    // Mobile drawer
    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebar-backdrop").classList.toggle("open");
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeMobileSidebar);

    // Sidebar navigation delegation
    document.querySelector(".sidebar-nav").addEventListener("click", (e) => {
      const expandBtn = e.target.closest("[data-toggle-expand]");
      if (expandBtn) {
        const id = expandBtn.dataset.toggleExpand;
        state.expandedPages[id] = !state.expandedPages[id];
        renderSidebar();
        return;
      }

      const openBtn = e.target.closest("[data-open-page]");
      if (openBtn) {
        openPage(openBtn.dataset.openPage);
      }
    });

    document.getElementById("nav-database-btn").addEventListener("click", () => {
      state.activeView = "database";
      state.dbSearch = "";
      closeMobileSidebar();
      renderSidebar();
      renderMainView();
    });

    document.getElementById("nav-projects-btn").addEventListener("click", () => {
      state.activeView = "projects";
      closeMobileSidebar();
      renderSidebar();
      renderMainView();
    });

    // Create new page
    document.getElementById("new-page-btn").addEventListener("click", () => {
      const newPage = {
        id: "page_" + Date.now(),
        title: "Untitled Page",
        parentId: null,
        favorite: false,
        updatedBy: state.user.name,
        updatedAt: "Created just now",
        blocks: [
          { id: "b_" + Date.now(), type: "paragraph", text: "Start writing your notes, specs, or checklist here..." },
        ],
      };
      state.data.pages.push(newPage);
      saveData();
      openPage(newPage.id);
      showToast("Created new page");
    });

    // Favorite star toggle
    document.getElementById("favorite-toggle-btn").addEventListener("click", () => {
      const page = state.data.pages.find((p) => p.id === state.activePageId);
      if (!page) return;
      page.favorite = !page.favorite;
      saveData();
      renderSidebar();
      renderMainView();
      showToast(page.favorite ? "Added to Favorites" : "Removed from Favorites");
    });

    // Reset demo data
    document.getElementById("reset-demo-btn").addEventListener("click", () => {
      state.data = createDefaultData();
      state.activeView = "page";
      state.activePageId = "product-roadmap";
      state.dbSearch = "";
      state.dbStatusFilter = "ALL";
      state.dbPriorityFilter = "ALL";
      state.ticketProjectFilter = "ALL";
      state.ticketStatusFilter = "ALL";
      saveData();
      renderSidebar();
      renderMainView();
      showToast("Workspace reset to default demo data");
    });

    // Quick Search Cmd+K
    document.getElementById("open-search-btn").addEventListener("click", openCmdModal);
    document.getElementById("cmd-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "cmd-modal-backdrop") closeCmdModal();
    });

    const cmdInput = document.getElementById("cmd-input");
    cmdInput.addEventListener("input", () => {
      state.cmdSelectedIndex = 0;
      renderCmdResults(cmdInput.value);
    });
    document.getElementById("cmd-results").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd-idx]");
      if (!btn) return;
      const item = currentCmdItems[Number(btn.dataset.cmdIdx)];
      if (item) {
        closeCmdModal();
        item.action();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !document.getElementById("solana-modal").classList.contains("hidden")) {
        closeSolanaModal();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (!state.user) return;
        e.preventDefault();
        state.cmdOpen ? closeCmdModal() : openCmdModal();
        return;
      }
      if (!state.cmdOpen) return;

      if (e.key === "Escape") {
        closeCmdModal();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (currentCmdItems.length) {
          state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % currentCmdItems.length;
          renderCmdResults(cmdInput.value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (currentCmdItems.length) {
          state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + currentCmdItems.length) % currentCmdItems.length;
          renderCmdResults(cmdInput.value);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        const item = currentCmdItems[state.cmdSelectedIndex];
        if (item) {
          closeCmdModal();
          item.action();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     SOLANA SPONSORSHIP & CONTRIBUTION VERIFICATION MODAL
     ------------------------------------------------------------------------ */
  const SOLANA_WALLET = "3HvUMCUSSHEdtA35UuD4J7mbgpTxJ7LgT2X7GfdzvBdm";
  const GITHUB_ISSUES_NEW = "https://github.com/annoris/veyra/issues/new";

  function openSolanaModal() {
    closeMobileSidebar();
    const modal = document.getElementById("solana-modal");
    if (!modal) return;
    modal.classList.remove("hidden");
    const closeBtn = document.getElementById("solana-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeSolanaModal() {
    const modal = document.getElementById("solana-modal");
    if (!modal) return;
    modal.classList.add("hidden");
  }

  function normalizeSolanaSignature(raw) {
    if (!raw) return "";
    let cleaned = raw.trim();
    cleaned = cleaned.replace(/^https?:\/\/(www\.)?(solscan\.io|explorer\.solana\.com|solana\.fm)\/tx\//i, "");
    cleaned = cleaned.split(/[?#/\s]/)[0] || "";
    return cleaned.trim();
  }

  function initSolanaModal() {
    const modal = document.getElementById("solana-modal");
    if (!modal) return;

    document.querySelectorAll("[data-open-solana]").forEach((btn) => {
      btn.addEventListener("click", openSolanaModal);
    });

    document.getElementById("solana-modal-close").addEventListener("click", closeSolanaModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeSolanaModal();
    });

    // Copy Address button
    const copyBtn = document.getElementById("sol-copy-btn");
    let copyTimer = null;
    copyBtn.addEventListener("click", () => {
      const finishCopy = () => {
        copyBtn.textContent = "COPIED ✓";
        copyBtn.classList.add("copied");
        showToast("Solana wallet address copied");
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.textContent = "COPY ADDRESS";
          copyBtn.classList.remove("copied");
        }, 2200);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SOLANA_WALLET).then(finishCopy).catch(() => {
          fallbackCopy(SOLANA_WALLET);
          finishCopy();
        });
      } else {
        fallbackCopy(SOLANA_WALLET);
        finishCopy();
      }
    });

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // Ignore
      }
      document.body.removeChild(ta);
    }

    // Live Tx Signature Normalization & Preview
    const txInput = document.getElementById("sol-tx-input");
    const ghInput = document.getElementById("sol-github-input");
    const previewWrap = document.getElementById("sol-tx-preview");
    const previewLink = document.getElementById("sol-tx-preview-link");
    const errorEl = document.getElementById("sol-proof-error");

    txInput.addEventListener("input", () => {
      errorEl.classList.add("hidden");
      const sig = normalizeSolanaSignature(txInput.value);
      if (sig.length >= 20 && /^[1-9A-HJ-NP-Za-km-z]+$/.test(sig)) {
        const url = `https://solscan.io/tx/${sig}`;
        previewLink.href = url;
        previewLink.textContent = url;
        previewWrap.classList.remove("hidden");
      } else {
        previewWrap.classList.add("hidden");
      }
    });

    // Submit Contribution Proof -> Pre-filled GitHub Issue
    document.getElementById("sol-proof-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const sig = normalizeSolanaSignature(txInput.value);
      if (!sig || sig.length < 32 || !/^[1-9A-HJ-NP-Za-km-z]+$/.test(sig)) {
        errorEl.textContent = "Please paste a valid Solana transaction signature or Solscan tx URL.";
        errorEl.classList.remove("hidden");
        txInput.focus();
        return;
      }

      errorEl.classList.add("hidden");
      const ghUser = ghInput.value.trim().replace(/^@/, "");
      const solscanTxUrl = `https://solscan.io/tx/${sig}`;
      const issueTitle = ghUser
        ? `Solana Sponsorship Proof — @${ghUser}`
        : `Solana Sponsorship Proof — ${sig.slice(0, 12)}...`;

      const issueBody = [
        "### Veyra Solana Contribution Verification",
        "",
        `- **GitHub Username:** ${ghUser ? `@${ghUser}` : "_Not provided_"}`,
        `- **Official Wallet:** \`${SOLANA_WALLET}\``,
        `- **Transaction Signature:** \`${sig}\``,
        `- **Solscan Link:** ${solscanTxUrl}`,
        "",
        "_Submitted via the Veyra interactive workspace demo._",
      ].join("\n");

      const issueUrl = `${GITHUB_ISSUES_NEW}?title=${encodeURIComponent(issueTitle)}&body=${encodeURIComponent(issueBody)}`;
      window.open(issueUrl, "_blank", "noopener,noreferrer");
      showToast("Opened pre-filled GitHub verification issue");
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  applyAppearance();
  initLanding();
  bindGlobalEvents();
  initSolanaModal();
  renderApp();
})();
