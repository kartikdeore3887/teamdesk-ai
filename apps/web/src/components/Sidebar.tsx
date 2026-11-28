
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
  ChevronDown,
  MoreHorizontal,
  X,
  Sparkles,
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
          className={`group relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
            active
              ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20"
              : "text-muted-foreground hover:bg-accent/80 hover:text-foreground"
          }`}
        >
          {active && (
            <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-white/80" />
          )}

          <Icon
            size={18}
            className={`shrink-0 transition-transform group-hover:scale-110 ${
              active ? "text-white" : ""
            }`}
          />

          <span className="flex-1 text-left">{item.label}</span>

          {item.badge && (
            <span
              className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                active
                  ? "bg-white/20 text-white"
                  : "bg-primary/10 text-primary"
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
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`glass-sidebar fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col border-r border-border/70 p-5 transition-transform duration-300 lg:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="mb-9 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">TeamDesk AI</h1>
              <p className="text-[11px] font-medium text-muted-foreground">
                Workspace platform
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="rounded-lg p-2 text-muted-foreground hover:bg-accent lg:hidden"
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        {/* Workspace selector */}
        <button className="mb-7 flex items-center gap-3 rounded-2xl border border-border/70 bg-background/50 p-3 text-left shadow-sm transition hover:border-primary/30 hover:shadow-md">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/15 to-indigo-500/15 text-violet-500">
            <Command size={19} />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">Acme Corporation</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              Pro Workspace
            </p>
          </div>

          <ChevronDown size={16} className="text-muted-foreground" />
        </button>

        {/* Main navigation */}
        <div className="mb-3 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Workspace
          </p>
          <Sparkles size={13} className="text-primary/70" />
        </div>

        <nav className="space-y-1.5">
          {renderNavItems(mainNavigation)}
        </nav>

        {/* Management navigation */}
        <p className="mb-3 mt-8 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Manage
        </p>

        <nav className="space-y-1.5">
          {renderNavItems(workspaceNavigation)}
        </nav>

        {/* Bottom section */}
        <div className="mt-auto space-y-1 border-t border-border/70 pt-4">
          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground">
            <Settings size={18} />
            Settings
          </button>

          <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground transition hover:bg-accent hover:text-foreground">
            <CircleHelp size={18} />
            Help & Support
          </button>

          <div className="mt-3 flex items-center gap-3 rounded-2xl border border-border/60 bg-background/50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white">
              KD
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Kartik Deore</p>
              <p className="text-[11px] text-muted-foreground">Admin</p>
            </div>

            <button
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent"
              aria-label="More profile options"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
