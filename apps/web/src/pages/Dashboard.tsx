
import { useAuth } from "../contexts/AuthContext";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Clock3,
  FileText,
  FolderOpen,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const usageData = [
  { day: "Mon", requests: 1840 },
  { day: "Tue", requests: 2650 },
  { day: "Wed", requests: 2120 },
  { day: "Thu", requests: 3410 },
  { day: "Fri", requests: 2390 },
  { day: "Sat", requests: 3890 },
  { day: "Sun", requests: 2129 },
];

type Metric = {
  label: string;
  value: string;
  change: string;
  note: string;
  icon: LucideIcon;
  tone: string;
  positive: boolean;
};

const metrics: Metric[] = [
  {
    label: "Total documents",
    value: "1,284",
    change: "+12.8%",
    note: "vs. previous month",
    icon: FileText,
    tone: "blue",
    positive: true,
  },
  {
    label: "AI agents",
    value: "12",
    change: "+2",
    note: "new agents this month",
    icon: Bot,
    tone: "violet",
    positive: true,
  },
  {
    label: "Active workflows",
    value: "38",
    change: "+8.2%",
    note: "vs. previous month",
    icon: Workflow,
    tone: "emerald",
    positive: true,
  },
  {
    label: "AI requests",
    value: "24.5k",
    change: "−2.4%",
    note: "vs. previous month",
    icon: Zap,
    tone: "amber",
    positive: false,
  },
];

const activity = [
  {
    icon: FileText,
    title: "New document added",
    detail: "Employee Handbook.pdf · Knowledge Base",
    time: "5 min ago",
    tone: "blue",
  },
  {
    icon: Bot,
    title: "HR Support Agent completed a task",
    detail: "Answered 8 employee questions",
    time: "22 min ago",
    tone: "violet",
  },
  {
    icon: ShieldCheck,
    title: "Leave request approved",
    detail: "Leave approval workflow · HR",
    time: "1 hour ago",
    tone: "emerald",
  },
  {
    icon: Users,
    title: "New team member joined",
    detail: "Sarah Johnson · Product team",
    time: "3 hours ago",
    tone: "amber",
  },
];

const services = [
  { name: "AI orchestration", value: "99.9%", width: "99.9%" },
  { name: "Vector database", value: "99.8%", width: "99.8%" },
  { name: "Document storage", value: "100%", width: "100%" },
];

const quickLinks = [
  {
    icon: Bot,
    title: "Build an AI agent",
    description: "Create a focused assistant",
    tone: "violet",
    action: "agents",
  },
  {
    icon: FolderOpen,
    title: "Add knowledge",
    description: "Upload files and resources",
    tone: "blue",
    action: "knowledge",
  },
  {
    icon: Workflow,
    title: "Automate a process",
    description: "Connect tasks into a flow",
    tone: "emerald",
    action: "workflows",
  },
];

const toneClasses: Record<string, string> = {
  blue: "bg-blue-500/10 text-blue-600 dark:text-blue-300 ring-blue-500/15",
  violet:
    "bg-violet-500/10 text-violet-600 dark:text-violet-300 ring-violet-500/15",
  emerald:
    "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 ring-emerald-500/15",
  amber:
    "bg-amber-500/10 text-amber-600 dark:text-amber-300 ring-amber-500/15",
};

type DashboardProps = {
  onOpenAssistant?: () => void;
  onNavigate?: (page: string) => void;
};

function Dashboard({
  onOpenAssistant,
  onNavigate,
}: DashboardProps) {
  const { user } = useAuth();

  const firstName =
    user?.name?.trim().split(/\s+/)[0] || "there";

  const now = new Date();
  const hour = now.getHours();

  const greeting =
    hour < 12
      ? "Good morning"
      : hour < 18
        ? "Good afternoon"
        : "Good evening";

  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);

  const handleQuickAction = (action: string) => {
    onNavigate?.(action);
  };

  return (
    <div className="ambient-bg min-h-[calc(100vh-76px)] overflow-hidden">
      <div className="mx-auto max-w-[1680px] space-y-6 p-4 sm:p-6 xl:p-8">

        {/* HEADER */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/[0.07] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,.8)]" />
              Workspace overview
            </div>

            <h1 className="font-heading text-3xl font-semibold tracking-[-0.045em] sm:text-[38px]">
              {greeting}, {firstName}
              <span className="text-violet-500">.</span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              Your people, knowledge and AI workflows — all moving together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-border/80 bg-card/70 px-3.5 py-2.5 text-xs text-muted-foreground shadow-sm backdrop-blur-xl">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {today}
            </div>

            <button
              type="button"
              onClick={() => onNavigate?.("create")}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-12px_rgba(99,102,241,.75)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-12px_rgba(99,102,241,.8)]"
            >
              <Plus size={17} />
              Create new
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>
        </section>

        {/* HERO */}
        <section className="dashboard-hero relative overflow-hidden rounded-[28px] border border-white/10 bg-[#11152b] p-6 text-white shadow-[0_24px_70px_-32px_rgba(49,46,129,.65)] sm:p-8">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/30 blur-[90px]" />
          <div className="pointer-events-none absolute right-[24%] top-20 h-48 w-48 rounded-full bg-blue-500/20 blur-[80px]" />

          <div className="relative grid gap-8 lg:grid-cols-[1.35fr_.65fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-violet-200">
                <Sparkles size={13} />
                TeamDesk Intelligence
              </div>

              <h2 className="max-w-xl font-heading text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-[32px]">
                Make work flow.
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-blue-200 to-cyan-200 bg-clip-text text-transparent">
                  Let AI handle the busywork.
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
                Bring your team knowledge and everyday processes into one intelligent workspace.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition hover:bg-violet-50"
                >
                  <Bot size={15} />
                  Explore AI assistant
                  <ArrowRight size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate?.("help")}
                  className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  View workspace guide
                </button>
              </div>
            </div>

            {/* AI PREVIEW */}
            <div className="relative mx-auto w-full max-w-[330px]">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-4 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
                      <Sparkles size={16} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold">TeamDesk AI</p>
                      <p className="text-[10px] text-slate-400">
                        Workspace copilot
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[9px] font-semibold text-emerald-300">
                    Ready
                  </span>
                </div>

                <div className="space-y-3 py-4">
                  <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-white/[0.08] p-3 text-[11px] leading-5 text-slate-200">
                    What would you like to move forward today?
                  </div>

                  <div className="ml-auto max-w-[82%] rounded-xl rounded-tr-sm bg-gradient-to-r from-violet-600 to-indigo-600 p-3 text-[11px] leading-5 text-white">
                    Summarize pending HR approvals.
                  </div>

                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="flex gap-1">
                      <i className="h-1 w-1 animate-pulse rounded-full bg-violet-300" />
                      <i className="h-1 w-1 animate-pulse rounded-full bg-violet-300 [animation-delay:150ms]" />
                      <i className="h-1 w-1 animate-pulse rounded-full bg-violet-300 [animation-delay:300ms]" />
                    </span>
                    AI is preparing a summary
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/15 px-3 py-2 text-[10px] text-slate-400">
                  <span>Ask TeamDesk anything...</span>
                  <Sparkles size={13} className="text-violet-300" />
                </div>
              </div>

              <div className="absolute -bottom-4 -left-5 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#202541]/90 px-3 py-2 shadow-xl backdrop-blur-xl sm:flex">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-400/15 text-emerald-300">
                  <Check size={13} />
                </span>
                <span className="text-[10px] font-medium text-slate-200">
                  Workflow completed
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;

            return (
              <article
                key={metric.label}
                className="glass-card dashboard-metric-card group relative overflow-hidden rounded-2xl p-5 sm:p-5"
              >
                <div
                  className={`absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-[0.07] blur-2xl transition-opacity group-hover:opacity-20 ${
                    metric.tone === "blue"
                      ? "bg-blue-500"
                      : metric.tone === "violet"
                        ? "bg-violet-500"
                        : metric.tone === "emerald"
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                  }`}
                />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      {metric.label}
                    </p>

                    <p className="mt-3 font-heading text-[32px] font-semibold tracking-[-0.05em]">
                      {metric.value}
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-2.5 ring-1 ${toneClasses[metric.tone]}`}
                  >
                    <Icon size={18} />
                  </div>
                </div>

                <div className="relative mt-3 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 text-[10px] font-bold ${
                      metric.positive
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300"
                        : "bg-rose-500/10 text-rose-600 dark:text-rose-300"
                    }`}
                  >
                    {metric.positive ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {metric.change}
                  </span>

                  <span className="text-[10px] text-muted-foreground">
                    {metric.note}
                  </span>
                </div>

                <div className="mt-4 h-1 overflow-hidden rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${
                      index === 0
                        ? "w-[78%] bg-blue-500"
                        : index === 1
                          ? "w-[58%] bg-violet-500"
                          : index === 2
                            ? "w-[86%] bg-emerald-500"
                            : "w-[68%] bg-amber-500"
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </section>

        {/* AI ACTIVITY + PLATFORM HEALTH */}
        <section className="grid gap-5 2xl:grid-cols-[1.55fr_.85fr]">
          <article className="glass-panel min-w-0 rounded-2xl p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-violet-500/10 p-2 text-violet-600 dark:text-violet-300">
                    <Activity size={16} />
                  </div>
                  <h3 className="font-heading text-base font-semibold">
                    AI activity
                  </h3>
                </div>

                <p className="mt-1.5 text-xs text-muted-foreground">
                  Request volume across your workspace
                </p>
              </div>

              <select
                aria-label="Chart time range"
                className="glass-input rounded-lg px-3 py-2 text-xs font-medium"
                defaultValue="7"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-heading text-3xl font-semibold tracking-[-0.04em]">
                  18,429
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  Total requests this week
                </p>
              </div>

              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">
                <ArrowUpRight size={13} />
                14.6%
                <span className="font-normal text-muted-foreground">
                  vs last week
                </span>
              </span>
            </div>

            <div className="mt-4 h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={usageData}
                  margin={{ top: 12, right: 8, left: -22, bottom: 0 }}
                >
                  <defs>
                    <linearGradient
                      id="usageFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#8b5cf6"
                        stopOpacity={0.28}
                      />
                      <stop
                        offset="95%"
                        stopColor="#8b5cf6"
                        stopOpacity={0.01}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    stroke="currentColor"
                    strokeOpacity={0.08}
                    vertical={false}
                    strokeDasharray="4 6"
                  />

                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 11 }}
                    dy={10}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#94a3b8", fontSize: 10 }}
                    tickFormatter={(value: number) =>
                      `${value / 1000}k`
                    }
                  />

                  <Tooltip
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: 12,
                      color: "var(--foreground)",
                      fontSize: 12,
                    }}
                    formatter={(value) => [
                      Number(value).toLocaleString(),
                      "Requests",
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="requests"
                    stroke="#8b5cf6"
                    strokeWidth={2.5}
                    fill="url(#usageFill)"
                    activeDot={{
                      r: 5,
                      fill: "#8b5cf6",
                      stroke: "var(--card)",
                      strokeWidth: 3,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <p className="mt-2 text-[10px] text-muted-foreground">
              Illustrative dashboard data · connect analytics API for live metrics.
            </p>
          </article>

          {/* PLATFORM HEALTH */}
          <article className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-heading text-base font-semibold">
                  Platform health
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Core services overview
                </p>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                All healthy
              </span>
            </div>

            <div className="my-6 flex items-center gap-4 rounded-xl border border-border/70 bg-muted/30 p-4">
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-300">
                <ShieldCheck size={27} />
                <span className="absolute inset-0 rounded-full border border-emerald-500/20" />
              </div>

              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight">
                  99.9%
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Overall service uptime
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {services.map((service) => (
                <div key={service.name}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-medium text-muted-foreground">
                      {service.name}
                    </span>
                    <span className="font-mono-num font-semibold">
                      {service.value}
                    </span>
                  </div>

                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400"
                      style={{ width: service.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-border/70 pt-4 text-[10px] text-muted-foreground">
              <CheckCircle2 size={14} className="text-emerald-500" />
              Demo status display · verify against live monitoring
            </div>
          </article>
        </section>

        {/* WORKSPACE ACTIVITY + QUICK LAUNCH */}
        <section className="grid gap-5 2xl:grid-cols-[1.25fr_.75fr]">
          <article className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-semibold">
                  Workspace activity
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  A pulse on what’s happening across your team
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate?.("activity")}
                className="text-xs font-semibold text-violet-600 transition hover:text-violet-500 dark:text-violet-300"
              >
                View activity
                <ArrowRight size={13} className="ml-1 inline" />
              </button>
            </div>

            <div className="space-y-1">
              {activity.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-muted/50"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${toneClasses[item.tone]}`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">
                        {item.title}
                      </p>
                      <p className="mt-1 truncate text-[10px] text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock3 size={11} />
                      {item.time}
                    </div>

                    <span className="hidden text-muted-foreground opacity-0 transition group-hover:opacity-100 sm:block">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                );
              })}
            </div>
          </article>

          {/* QUICK LAUNCH */}
          <article className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-5">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-blue-500/10 p-2 text-blue-600 dark:text-blue-300">
                  <Zap size={16} />
                </div>
                <h3 className="font-heading text-base font-semibold">
                  Quick launch
                </h3>
              </div>

              <p className="mt-1.5 text-xs text-muted-foreground">
                Pick up where you want to make progress
              </p>
            </div>

            <div className="space-y-2.5">
              {quickLinks.map((link) => {
                const Icon = link.icon;

                return (
                  <button
                    key={link.title}
                    type="button"
                    onClick={() => handleQuickAction(link.action)}
                    className="group flex w-full items-center gap-3 rounded-xl border border-border/70 bg-card/60 p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-violet-500/30 hover:bg-violet-500/[0.035] hover:shadow-lg hover:shadow-violet-500/5"
                  >
                    <div
                      className={`rounded-xl p-2.5 ring-1 ${toneClasses[link.tone]}`}
                    >
                      <Icon size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold">
                        {link.title}
                      </p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {link.description}
                      </p>
                    </div>

                    <ArrowRight
                      size={15}
                      className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-violet-500"
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-violet-500/15 bg-gradient-to-r from-violet-500/[0.07] to-blue-500/[0.07] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Sparkles size={14} className="text-violet-500" />
                Make your workspace smarter
              </div>

              <p className="mt-1 text-[10px] leading-5 text-muted-foreground">
                Connect your knowledge base to help AI agents give more relevant answers.
              </p>
            </div>
          </article>
        </section>

        {/* FOOTER */}
        <footer className="flex flex-col justify-between gap-2 border-t border-border/70 py-4 text-[10px] text-muted-foreground sm:flex-row">
          <span>© 2026 TeamDesk AI. All rights reserved.</span>

          <span className="inline-flex items-center gap-1">
            <Sparkles size={11} />
            Built for intelligent work
          </span>
        </footer>
      </div>
    </div>
  );
}

export default Dashboard;
