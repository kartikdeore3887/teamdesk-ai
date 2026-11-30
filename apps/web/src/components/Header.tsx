
import {
  Bell,
  Menu,
  Moon,
  Search,
  Sun,
  Sparkles,
  ChevronDown,
} from "lucide-react";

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
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/60 bg-white/70 px-4 shadow-[0_8px_30px_-18px_rgba(79,70,229,0.3)] backdrop-blur-2xl transition-all duration-300 dark:border-white/[0.07] dark:bg-[#0b1020]/75 sm:px-6 lg:px-8">

      {/* Left Section */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu */}
        <button
          onClick={() => setMobileMenu(true)}
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white/60 text-slate-600 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-violet-500/10 lg:hidden"
        >
          <Menu size={19} />
        </button>

        {/* Search Bar */}
        <div className="group relative hidden sm:block">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-violet-500"
          />

          <input
            type="text"
            placeholder="Search documents, agents, workflows..."
            className="h-11 w-64 rounded-xl border border-slate-200/70 bg-white/60 pl-10 pr-14 text-xs text-slate-700 shadow-sm outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-slate-400 hover:border-violet-200 focus:w-80 focus:border-violet-400 focus:bg-white focus:shadow-[0_0_25px_rgba(139,92,246,0.12)] dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:hover:border-white/20 dark:focus:border-violet-400/50 dark:focus:bg-white/[0.07]"
          />

          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-slate-100 px-1.5 py-1 font-mono text-[10px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/[0.07] dark:text-slate-400">
            Ctrl K
          </kbd>
        </div>
      </div>

      {/* Center Branding */}
      <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2.5 lg:flex">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-lg shadow-violet-500/25">
          <Sparkles size={19} />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400 dark:border-[#0b1020]" />
        </div>

        <div>
          <h2 className="text-sm font-extrabold tracking-tight text-slate-800 dark:text-white">
            TeamDesk <span className="bg-gradient-to-r from-violet-600 to-blue-500 bg-clip-text text-transparent dark:from-violet-400 dark:to-blue-400">AI</span>
          </h2>
          <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            Intelligent Workspace
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Workspace Status */}
        <div className="hidden items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3 py-2 xl:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
          <span className="text-[10px] font-bold tracking-wide text-emerald-700 dark:text-emerald-400">
            Workspace Active
          </span>
        </div>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-slate-500 transition-all duration-200 hover:border-violet-200 hover:bg-white/80 hover:text-violet-600 hover:shadow-sm dark:text-slate-400 dark:hover:border-white/10 dark:hover:bg-white/[0.07] dark:hover:text-violet-400"
        >
          <Bell
            size={18}
            className="transition-transform duration-300 group-hover:-rotate-12"
          />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#0b1020]" />
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/70 bg-white/60 text-slate-600 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50 hover:text-violet-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-amber-300 dark:hover:border-violet-400/30 dark:hover:bg-violet-500/10"
        >
          {darkMode ? (
            <Sun size={18} className="transition-transform duration-500 group-hover:rotate-45" />
          ) : (
            <Moon size={18} className="transition-transform duration-500 group-hover:-rotate-12" />
          )}
        </button>

        {/* Divider */}
        <div className="mx-1 hidden h-8 w-px bg-slate-200 dark:bg-white/10 sm:block" />

        {/* User Profile */}
        <button className="group flex items-center gap-2.5 rounded-xl border border-transparent py-1.5 pl-1.5 pr-2.5 transition-all duration-200 hover:border-white/80 hover:bg-white/70 hover:shadow-sm dark:hover:border-white/10 dark:hover:bg-white/[0.05]">

          <div className="relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-xs font-extrabold text-white shadow-lg shadow-violet-500/25 transition-transform group-hover:scale-105">
              KD
            </div>

            <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0b1020]" />
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-bold text-slate-800 dark:text-white">
              Kartik Deore
            </p>
            <p className="mt-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
              Administrator
            </p>
          </div>

          <ChevronDown
            size={14}
            className="hidden text-slate-400 transition-transform duration-200 group-hover:translate-y-0.5 sm:block"
          />
        </button>
      </div>
    </header>
  );
}
