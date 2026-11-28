
import {
  Bell,
  Menu,
  Moon,
  Search,
  Sun,
  Command,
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
    <header className="glass-header sticky top-0 z-30 flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={() => setMobileMenu(true)}
          className="rounded-xl border border-border/70 bg-background/50 p-2.5 transition hover:bg-accent lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <div className="relative hidden sm:block">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search anything..."
            className="glass-input w-56 rounded-xl py-2.5 pl-10 pr-12 text-sm outline-none transition focus:border-primary/50 focus:ring-4 focus:ring-primary/10 lg:w-72"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
            ⌘ K
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          className="relative rounded-xl border border-transparent p-2.5 text-muted-foreground transition hover:border-border hover:bg-accent hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-background bg-rose-500" />
        </button>

        <button
          onClick={toggleTheme}
          className="rounded-xl border border-border/70 bg-background/50 p-2.5 text-muted-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-accent hover:text-foreground"
          aria-label="Toggle theme"
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
        >
          {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="mx-1 hidden h-8 w-px bg-border sm:block" />

        <button className="flex items-center gap-3 rounded-xl p-1.5 pr-2 transition hover:bg-accent/70">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-600/20">
            KD
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold">Kartik</p>
            <p className="text-xs text-muted-foreground">Workspace Admin</p>
          </div>
        </button>
      </div>
    </header>
  );
}
