import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  FileText,
  Plus,
  Sparkles,
  Users,
  Workflow,
  Zap,
  MoreHorizontal,
  ArrowRight,
  Clock3,
  TrendingUp,
} from "lucide-react";

const activities = [
  {
    icon: FileText,
    title: "New document uploaded",
    description: "Employee Handbook.pdf",
    time: "5m ago",
    color: "text-blue-600 bg-blue-500/10 dark:text-blue-400",
  },
  {
    icon: Bot,
    title: "AI Agent completed a task",
    description: "HR Support Agent",
    time: "22m ago",
    color: "text-violet-600 bg-violet-500/10 dark:text-violet-400",
  },
  {
    icon: CheckCircle2,
    title: "Workflow approved",
    description: "Leave Request Workflow",
    time: "1h ago",
    color: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    icon: Users,
    title: "New team member joined",
    description: "Sarah Johnson",
    time: "3h ago",
    color: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
  },
];

const usageData = [
  { day: "Mon", value: 42, requests: "1,840" },
  { day: "Tue", value: 65, requests: "2,650" },
  { day: "Wed", value: 52, requests: "2,120" },
  { day: "Thu", value: 82, requests: "3,410" },
  { day: "Fri", value: 58, requests: "2,390" },
  { day: "Sat", value: 92, requests: "3,890" },
  { day: "Sun", value: 70, requests: "2,129" },
];

const stats = [
  {
    title: "Total Documents",
    value: "1,284",
    change: "+12.8%",
    detail: "vs. last month",
    icon: FileText,
    color: "text-blue-600 bg-blue-500/10 dark:text-blue-400",
    up: true,
  },
  {
    title: "AI Agents",
    value: "12",
    change: "+2",
    detail: "new this month",
    icon: Bot,
    color: "text-violet-600 bg-violet-500/10 dark:text-violet-400",
    up: true,
  },
  {
    title: "Active Workflows",
    value: "38",
    change: "+8.2%",
    detail: "vs. last month",
    icon: Workflow,
    color: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
    up: true,
  },
  {
    title: "AI Requests",
    value: "24.5k",
    change: "-2.4%",
    detail: "vs. last month",
    icon: Zap,
    color: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
    up: false,
  },
];

const services = [
  { name: "AI API", value: 99.9 },
  { name: "Vector Database", value: 99.8 },
  { name: "Document Storage", value: 100 },
  { name: "Background Workers", value: 99.9 },
];

const quickActions = [
  {
    icon: Bot,
    title: "Create AI Agent",
    desc: "Build an intelligent assistant",
    color: "text-violet-600 bg-violet-500/10 dark:text-violet-400",
  },
  {
    icon: FileText,
    title: "Upload Document",
    desc: "Expand your knowledge base",
    color: "text-blue-600 bg-blue-500/10 dark:text-blue-400",
  },
  {
    icon: Workflow,
    title: "New Workflow",
    desc: "Automate repetitive tasks",
    color: "text-emerald-600 bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    icon: Users,
    title: "Invite Members",
    desc: "Grow your workspace",
    color: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
  },
];

function Dashboard() {
  return (
    <div className="ambient-bg relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="mx-auto max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">
        {/* Welcome Header */}
        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-violet-500/20 bg-violet-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-violet-700 dark:text-violet-300">
              <Sparkles size={12} />
              WORKSPACE OVERVIEW
            </div>

            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Good morning, Kartik 👋
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Here’s a summary of your AI agents, workflows, and workspace activity.
            </p>
          </div>

          <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-600/20 transition hover:brightness-110 active:scale-[0.99]">
            <Plus size={17} />
            Create new
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </section>

        {/* Stats Grid */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div key={stat.title} className="glass-card rounded-2xl p-5">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-[13px] font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <div className={`rounded-lg p-2 ${stat.color}`}>
                    <Icon size={17} />
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-heading font-mono-num text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h2>
                  <span
                    className={`font-mono-num inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-xs font-semibold ${
                      stat.up
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                    }`}
                  >
                    {stat.up ? (
                      <ArrowUpRight size={13} />
                    ) : (
                      <ArrowDownRight size={13} />
                    )}
                    {stat.change}
                  </span>
                </div>

                <p className="mt-1.5 text-xs text-muted-foreground">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </section>

        {/* Chart + System Status */}
        <section className="grid gap-5 xl:grid-cols-3">
          {/* Usage Chart */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 xl:col-span-2">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-violet-500/10 p-1.5 text-violet-600 dark:text-violet-400">
                    <TrendingUp size={16} />
                  </div>
                  <h3 className="font-heading text-base font-semibold">
                    AI Usage Overview
                  </h3>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Daily request volume across all active agents
                </p>
              </div>

              <select className="glass-input rounded-lg px-3 py-1.5 text-xs font-medium outline-none">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>

            <div className="mb-6 flex items-baseline gap-3">
              <span className="font-heading font-mono-num text-3xl font-bold sm:text-4xl">
                18,429
              </span>
              <span className="font-mono-num inline-flex items-center gap-0.5 rounded-md bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <ArrowUpRight size={13} />
                14.6%
              </span>
              <span className="text-xs text-muted-foreground">
                total requests this week
              </span>
            </div>

            <div className="flex h-52 items-end justify-between gap-3 border-b border-border pb-3 sm:gap-5">
              {usageData.map((item, index) => (
                <div
                  key={item.day}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-2.5"
                >
                  <div className="relative flex h-full w-full items-end justify-center">
                    <div className="font-mono-num pointer-events-none absolute -top-8 z-10 hidden rounded-md bg-foreground px-2 py-1 text-[11px] font-medium text-background shadow-md group-hover:block">
                      {item.requests}
                    </div>
                    <div
                      className={`w-full max-w-12 rounded-t-lg transition-all duration-300 group-hover:brightness-110 ${
                        index === 5
                          ? "bg-gradient-to-t from-violet-600 to-indigo-400 shadow-md shadow-violet-500/20"
                          : "bg-violet-500/20 group-hover:bg-violet-500/40 dark:bg-violet-500/25"
                      }`}
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="font-mono-num text-[11px] font-medium text-muted-foreground">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* System Health */}
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div>
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h3 className="font-heading text-base font-semibold">
                    System Status
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Real-time service metrics
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Operational
                </span>
              </div>

              <div className="space-y-4">
                {services.map((service) => (
                  <div key={service.name}>
                    <div className="mb-1.5 flex justify-between text-xs">
                      <span className="font-medium text-muted-foreground">
                        {service.name}
                      </span>
                      <span className="font-mono-num font-semibold">
                        {service.value}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                        style={{ width: `${service.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 size={15} />
                All systems operational
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                0 incidents reported in the last 24 hours.
              </p>
            </div>
          </div>
        </section>

        {/* Activity + Quick Actions */}
        <section className="grid gap-5 xl:grid-cols-3">
          {/* Recent Activity */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6 xl:col-span-2">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="font-heading text-base font-semibold">
                  Recent Activity
                </h3>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Latest events across your workspace
                </p>
              </div>
              <button className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground">
                <MoreHorizontal size={18} />
              </button>
            </div>

            <div className="divide-y divide-border/60">
              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div
                    key={activity.title}
                    className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${activity.color}`}
                    >
                      <Icon size={17} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {activity.title}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {activity.description}
                      </p>
                    </div>

                    <div className="font-mono-num flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock3 size={12} />
                      {activity.time}
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="mt-5 flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-muted/30 py-2.5 text-xs font-semibold text-muted-foreground transition hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-violet-600 dark:hover:text-violet-400">
              View full audit log
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Quick Actions */}
          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-4">
              <h3 className="font-heading text-base font-semibold">
                Quick Actions
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Common workspace shortcuts
              </p>
            </div>

            <div className="space-y-2.5">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <button
                    key={action.title}
                    className="group flex w-full items-center gap-3 rounded-xl border border-border/80 bg-card p-3 text-left transition hover:border-violet-500/40 hover:bg-violet-500/[0.03]"
                  >
                    <div className={`rounded-lg p-2 ${action.color}`}>
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold">{action.title}</p>
                      <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                        {action.desc}
                      </p>
                    </div>
                    <Plus
                      size={15}
                      className="text-muted-foreground transition-transform group-hover:rotate-90 group-hover:text-violet-600 dark:group-hover:text-violet-400"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t border-border pt-4 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 TeamDesk AI. All rights reserved.</p>
          <p>Powered by Local AI Intelligence</p>
        </footer>
      </div>
    </div>
  );
}

export default Dashboard;