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
} from "lucide-react";

type SidebarProps = {
  activePage: string;
  setActivePage: (page: string) => void;
  mobileMenu: boolean;
  setMobileMenu: (open: boolean) => void;
};

const mainNavigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "AI Assistant", icon: Bot },
  { label: "Knowledge Base", icon: FolderOpen },
  { label: "Agents", icon: BrainCircuit, badge: "4" },
  { label: "Workflows", icon: Workflow },
  { label: "Approvals", icon: ShieldCheck, badge: "3" },
];

const workspaceNavigation = [
  { label: "Integrations", icon: Command },
  { label: "Analytics", icon: Activity },
  { label: "Team Members", icon: Users },
];

export default function Sidebar({
  activePage,
  setActivePage,
  mobileMenu,
  setMobileMenu,
}: SidebarProps) {
  const renderNavItems = (items: typeof mainNavigation) =>
    items.map((item) => {
      const Icon = item.icon;
      const active = activePage === item.label;

      return (
        <button
          key={item.label}
          onClick={() => {
            setActivePage(item.label);
            setMobileMenu(false);
          }}
          className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${
            active
              ? "bg-violet-600/10 text-violet-700 font-semibold dark:bg-violet-500/15 dark:text-violet-300"
              : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200"
          }`}
        >
          {active && (
            <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-violet-600 dark:bg-violet-400" />
          )}

          <Icon
            size={18}
            className={`shrink-0 transition-transform duration-200 group-hover:scale-105 ${
              active
                ? "text-violet-600 dark:text-violet-400"
                : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300"
            }`}
          />

          <span className="flex-1 text-left">{item.label}</span>

          {item.badge && (
            <span
              className={`font-mono-num rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${
                active
                  ? "bg-violet-600 text-white dark:bg-violet-500"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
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
          aria-label="Close sidebar"
          onClick={() => setMobileMenu(false)}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`lightning-edge lightning-edge-vertical glass-sidebar fixed inset-y-3 left-3 z-50 flex w-[264px] flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white/85 p-4 shadow-[0_15px_45px_-18px_rgba(79,70,229,0.20)] backdrop-blur-2xl transition-transform duration-300 dark:border-white/[0.08] dark:bg-[#0b1020]/90 dark:shadow-[0_15px_45px_-18px_rgba(0,0,0,0.65)] lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="mb-6 flex items-center justify-between px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 text-white shadow-md shadow-violet-600/20">
              <BrainCircuit size={20} />
            </div>
            <div>
              <h1 className="font-heading text-base font-bold tracking-tight">
                TeamDesk <span className="text-violet-600 dark:text-violet-400">AI</span>
              </h1>
              <p className="text-[11px] text-muted-foreground">Intelligence OS</p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Workspace Switcher */}
        <button className="mb-6 flex items-center gap-2.5 rounded-xl border border-border bg-muted/40 p-2.5 text-left transition hover:border-violet-500/30 hover:bg-muted/70">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600/10 text-violet-600 dark:text-violet-400">
            <Command size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold">Acme Corporation</p>
            <p className="text-[10px] text-muted-foreground">Pro Plan · 12 Members</p>
          </div>
          <ChevronsUpDown size={14} className="text-muted-foreground" />
        </button>

        {/* Main Nav */}
        <div className="mb-2 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
            Platform
          </p>
        </div>
        <nav className="space-y-1">{renderNavItems(mainNavigation)}</nav>

        {/* Manage Nav */}
        <div className="mb-2 mt-6 px-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/80">
            Workspace
          </p>
        </div>
        <nav className="space-y-1">{renderNavItems(workspaceNavigation)}</nav>

        {/* Bottom Section */}
        <div className="mt-auto space-y-2 pt-4">
          {/* Local Engine Mini Widget */}
          <div className="rounded-xl border border-violet-500/15 bg-gradient-to-br from-violet-500/5 to-indigo-500/5 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Cpu size={14} className="text-violet-600 dark:text-violet-400" />
                <span>Ollama Engine</span>
              </div>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Active
              </span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Llama 3.2 running locally
            </p>
          </div>

          <div className="space-y-0.5 border-t border-border pt-2">
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-muted-foreground transition hover:bg-muted hover:text-foreground">
              <Settings size={16} />
              Settings
            </button>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-[13px] text-muted-foreground transition hover:bg-muted hover:text-foreground">
              <CircleHelp size={16} />
              Help & Docs
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}