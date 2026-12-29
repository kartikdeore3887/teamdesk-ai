import {
  BrainCircuit,
  LayoutDashboard,
  Bot,
  FolderOpen,
  Workflow,
  ShieldCheck,
  Command,
  Activity,
  Users,
  Settings,
  CircleHelp,
  ChevronsUpDown,
  X,
  Cpu,
  ChevronRight,
} from "lucide-react";

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
  mobileMenu: boolean;
  setMobileMenu: (open: boolean) => void;
};

type NavItem = {
  label: string;
  icon: typeof LayoutDashboard;
  badge?: string;
};

const mainNavigation: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "AI Assistant", icon: Bot },
  { label: "Knowledge Base", icon: FolderOpen },
  { label: "Agents", icon: BrainCircuit, badge: "4" },
  { label: "Workflows", icon: Workflow },
  { label: "Approvals", icon: ShieldCheck, badge: "3" },
];

const workspaceNavigation: NavItem[] = [
  { label: "Integrations", icon: Command },
  { label: "Memory", icon: BrainCircuit },
  { label: "Analytics", icon: Activity },
  { label: "Team Members", icon: Users },
];

export default function Sidebar({
  activePage,
  setActivePage,
  mobileMenu,
  setMobileMenu,
}: SidebarProps) {
  const isSettingsActive = activePage === "Settings";
  const isHelpActive = activePage === "Help & Docs";

  const renderNavItems = (items: NavItem[]) =>
    items.map((item) => {
      const Icon = item.icon;
      const active = activePage === item.label;

      return (
        <button
          key={item.label}
          type="button"
          onClick={() => {
            setActivePage(item.label);
            setMobileMenu(false);
          }}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] transition-all duration-150 ${
            active
              ? "bg-gradient-to-r from-violet-600/15 via-indigo-600/10 to-transparent font-semibold text-violet-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:from-violet-500/20 dark:via-indigo-500/10 dark:to-transparent dark:text-violet-300"
              : "font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/[0.05] dark:hover:text-slate-200"
          }`}
        >
          {active && (
            <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-violet-500 to-cyan-400 shadow-[0_0_10px_rgba(139,92,246,0.75)]" />
          )}

          <Icon
            size={18}
            className={`shrink-0 transition-transform duration-150 group-hover:scale-105 ${
              active
                ? "text-violet-600 dark:text-violet-400"
                : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300"
            }`}
          />

          <span className="flex-1 truncate text-left">{item.label}</span>

          {item.badge && (
            <span
              className={`font-mono-num rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                active
                  ? "bg-violet-600 text-white shadow-xs dark:bg-violet-500"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800/90 dark:text-slate-400"
              }`}
            >
              {item.badge}
            </span>
          )}
        </button>
      );
    });

  return (
    <>
      {mobileMenu && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`glass-sidebar fixed inset-y-3 left-3 z-50 flex w-[264px] flex-col rounded-2xl border border-slate-200/75 bg-white/90 p-4 shadow-[0_15px_45px_-18px_rgba(79,70,229,0.20)] backdrop-blur-2xl transition-transform duration-300 dark:border-white/[0.08] dark:bg-[#0b1020]/94 dark:shadow-[0_15px_45px_-18px_rgba(0,0,0,0.65)] lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Edge Lightning Accent Wrapper (non-blocking) */}
        <div
          aria-hidden="true"
          className="lightning-edge lightning-edge-vertical pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
        />

        {/* Top Fixed Header: Brand + Workspace Switcher */}
        <div className="relative z-10 shrink-0">
          <div className="mb-4 flex items-center justify-between px-1.5 pt-0.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-violet-600/25">
                <BrainCircuit size={19} />
              </div>
              <div className="min-w-0">
                <h1 className="truncate font-heading text-base font-bold tracking-tight">
                  TeamDesk{" "}
                  <span className="bg-gradient-to-r from-violet-600 to-cyan-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-cyan-300">
                    AI
                  </span>
                </h1>
                <p className="truncate text-[11px] text-muted-foreground">
                  Intelligence OS
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          <button
            type="button"
            className="mb-4 flex w-full items-center gap-2.5 rounded-xl border border-border/80 bg-muted/45 p-2.5 text-left transition hover:border-violet-500/35 hover:bg-muted/75"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600/10 text-violet-600 dark:text-violet-400">
              <Command size={16} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">Acme Corporation</p>
              <p className="truncate text-[10px] text-muted-foreground">
                Pro Plan · 12 Members
              </p>
            </div>
            <ChevronsUpDown
              size={14}
              className="shrink-0 text-muted-foreground"
            />
          </button>
        </div>

        {/* Middle Scrollable Navigation */}
        <div className="relative z-10 min-h-0 flex-1 overflow-y-auto pr-1">
          <div className="mb-1.5 px-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Platform
            </p>
          </div>
          <nav aria-label="Platform navigation" className="space-y-1">
            {renderNavItems(mainNavigation)}
          </nav>

          <div className="mb-1.5 mt-4 px-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
              Workspace
            </p>
          </div>
          <nav aria-label="Workspace navigation" className="space-y-1">
            {renderNavItems(workspaceNavigation)}
          </nav>
        </div>

        {/* Bottom Fixed Section: Engine + Settings */}
        <div className="relative z-10 mt-3 shrink-0 space-y-2 border-t border-border/70 pt-3">
          <div className="rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.08] via-indigo-500/[0.05] to-cyan-500/[0.06] p-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-600/15 text-violet-600 dark:text-violet-300">
                  <Cpu size={13} />
                </span>
                <span>Ollama Engine</span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
            <p className="mt-1 pl-8 text-[11px] text-muted-foreground">
              Llama 3.2 running locally
            </p>
          </div>

          <div className="space-y-1 rounded-2xl border border-border/75 bg-muted/35 p-1.5">
            <button
              type="button"
              onClick={() => {
                setActivePage("Settings");
                setMobileMenu(false);
              }}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] transition-all duration-150 ${
                isSettingsActive
                  ? "bg-violet-600 font-semibold text-white shadow-sm shadow-violet-600/25"
                  : "font-medium text-foreground/90 hover:bg-card hover:text-violet-600 dark:hover:text-violet-300"
              }`}
            >
              <Settings
                size={16}
                className={`shrink-0 transition-transform duration-200 group-hover:rotate-45 ${
                  isSettingsActive
                    ? "text-white"
                    : "text-violet-600 dark:text-violet-400"
                }`}
              />
              <span className="flex-1 text-left">Settings</span>
              <ChevronRight
                size={14}
                className={`shrink-0 transition-transform group-hover:translate-x-0.5 ${
                  isSettingsActive ? "text-white/90" : "text-muted-foreground"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setActivePage("Help & Docs");
                setMobileMenu(false);
              }}
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-1.5 text-[12.5px] transition-all duration-150 ${
                isHelpActive
                  ? "bg-violet-600/15 font-semibold text-violet-700 dark:text-violet-300"
                  : "text-muted-foreground hover:bg-card/80 hover:text-foreground"
              }`}
            >
              <CircleHelp size={15} className="shrink-0" />
              <span className="flex-1 text-left">Help & Docs</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}