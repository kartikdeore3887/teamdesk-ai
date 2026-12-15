
import { Bot, Sparkles } from "lucide-react";

interface GlobalLoaderProps {
  variant?: "fullscreen" | "chat";
  message?: string;
}

export default function GlobalLoader({
  variant = "fullscreen",
  message = "Preparing your workspace...",
}: GlobalLoaderProps) {
  if (variant === "chat") {
    return (
      <div className="flex items-start gap-3.5 animate-in fade-in duration-300">
        <div className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-md shadow-violet-500/20">
          <Bot size={16} />
          <span className="absolute inset-0 animate-ping rounded-full bg-violet-500/20" />
        </div>

        <div className="flex items-center gap-2.5 pt-1.5">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-violet-500 [animation-delay:-0.3s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500" />
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            TeamDesk AI is thinking...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-4">

      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-3xl" />

      {/* Animated logo */}
      <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 rounded-[28px] border-2 border-violet-500/20" />
        <div className="absolute inset-0 animate-spin rounded-[28px] border-2 border-transparent border-t-violet-500 border-r-indigo-500" />

        <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-500 text-white shadow-xl shadow-violet-500/25">
          <Sparkles size={30} />
        </div>

        <span className="absolute -right-1 -top-1 h-3.5 w-3.5 animate-pulse rounded-full border-2 border-background bg-cyan-400" />
      </div>

      {/* Brand */}
      <h2 className="text-2xl font-bold tracking-tight">
        TeamDesk{" "}
        <span className="bg-gradient-to-r from-violet-500 to-cyan-500 bg-clip-text text-transparent">
          AI
        </span>
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">
        {message}
      </p>

      {/* Progress animation */}
      <div className="mt-7 h-1 w-40 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-1/2 animate-[loader_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-violet-600 via-indigo-500 to-cyan-400" />
      </div>

      <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground/60">
        Intelligent workspace
      </p>

      <style>{`
        @keyframes loader {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
