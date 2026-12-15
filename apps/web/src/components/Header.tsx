import {
  Bell,
  Menu,
  Moon,
  Search,
  Sun,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";

type HeaderProps = {
  darkMode: boolean;
  toggleTheme: () => void;
  setMobileMenu: (open: boolean) => void;
};

export default function Header({
  darkMode,
  toggleTheme,
  setMobileMenu,
}: HeaderProps) {
  const navigate = useNavigate();
  const { logout, user, membership } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully!");
    navigate("/login", { replace: true });
  };

  const userName = user?.name || "User";

  const userInitials = userName
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-3 z-30 mx-3 sm:mx-4 lg:mx-6">
     <div className="lightning-edge lightning-edge-horizontal relative flex h-16 w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200/75 bg-white/88 px-4 shadow-[0_10px_30px_-18px_rgba(79,70,229,0.22)] backdrop-blur-2xl transition-colors dark:border-white/[0.08] dark:bg-[#0b1020]/92 sm:px-5 lg:px-6">
        {/* LEFT: Mobile Menu + Search */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenu(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 lg:hidden"
          >
            <Menu size={18} />
          </button>

          <div className="group relative hidden w-full max-w-[380px] sm:block">
            <Search
              size={16}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-violet-500"
            />

            <input
              type="search"
              placeholder="Search documents, agents, workflows..."
              className="h-10 w-full rounded-xl border border-slate-200/85 bg-slate-50/85 pl-10 pr-16 text-xs text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:bg-white/[0.07]"
            />

            <kbd className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-400">
              Ctrl K
            </kbd>
          </div>
        </div>

        {/* RIGHT: Workspace Status + Actions + Profile + Logout */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.08] px-3 py-1.5 xl:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="whitespace-nowrap text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
              Workspace Active
            </span>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition hover:bg-violet-500/10 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300"
          >
            <Bell size={18} />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#0b1020]" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-amber-500 shadow-2xs transition hover:border-violet-300 hover:bg-violet-50/60 dark:border-white/10 dark:bg-white/[0.05] dark:text-amber-300 dark:hover:bg-violet-500/10"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="mx-0.5 hidden h-7 w-px bg-slate-200 dark:bg-white/10 sm:block" />

          <div className="hidden min-w-0 items-center gap-2.5 sm:flex">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-xs font-extrabold text-white shadow-md shadow-violet-500/20">
              {userInitials}
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0b1020]" />
            </div>

            <div className="hidden min-w-0 leading-tight xl:block">
              <p className="max-w-[120px] truncate text-xs font-bold text-slate-800 dark:text-white">
                {userName}
              </p>
              <p className="mt-0.5 text-[10px] font-medium capitalize text-slate-500 dark:text-slate-400">
                {membership?.role || "Member"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            className="flex h-10 shrink-0 items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 text-rose-600 transition hover:border-rose-300 hover:bg-rose-100 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
          >
            <LogOut size={16} />
            <span className="hidden text-xs font-semibold sm:inline">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}