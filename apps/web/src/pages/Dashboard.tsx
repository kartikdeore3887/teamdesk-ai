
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
    time: "5 min ago",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Bot,
    title: "AI Agent completed a task",
    description: "HR Support Agent",
    time: "22 min ago",
    color: "text-violet-500 bg-violet-500/10",
  },
  {
    icon: CheckCircle2,
    title: "Workflow approved",
    description: "Leave Request Workflow",
    time: "1 hour ago",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: Users,
    title: "New team member joined",
    description: "Sarah Johnson",
    time: "3 hours ago",
    color: "text-orange-500 bg-orange-500/10",
  },
];

const usageData = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 52 },
  { day: "Thu", value: 82 },
  { day: "Fri", value: 58 },
  { day: "Sat", value: 92 },
  { day: "Sun", value: 70 },
];

const stats = [
  {
    title: "Total Documents",
    value: "1,284",
    change: "+12.8%",
    detail: "vs. last month",
    icon: FileText,
    color: "text-blue-500 bg-blue-500/10",
    up: true,
  },
  {
    title: "AI Agents",
    value: "12",
    change: "+2",
    detail: "new this month",
    icon: Bot,
    color: "text-violet-500 bg-violet-500/10",
    up: true,
  },
  {
    title: "Active Workflows",
    value: "38",
    change: "+8.2%",
    detail: "vs. last month",
    icon: Workflow,
    color: "text-emerald-500 bg-emerald-500/10",
    up: true,
  },
  {
    title: "AI Requests",
    value: "24.5k",
    change: "-2.4%",
    detail: "vs. last month",
    icon: Zap,
    color: "text-orange-500 bg-orange-500/10",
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
    color: "text-violet-500 bg-violet-500/10",
  },
  {
    icon: FileText,
    title: "Upload Document",
    desc: "Expand your knowledge base",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: Workflow,
    title: "New Workflow",
    desc: "Automate repetitive tasks",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: Users,
    title: "Invite Members",
    desc: "Grow your workspace",
    color: "text-orange-500 bg-orange-500/10",
  },
];

function Dashboard() {
  return (
    <div className="ambient-bg relative min-h-[calc(100vh-5rem)] overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute right-0 top-64 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1700px] space-y-6 p-4 sm:p-6 lg:p-8">

        {/* Welcome */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles size={14} />
              WORKSPACE OVERVIEW
            </div>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Good morning, Kartik <span>👋</span>
            </h1>

            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Here's what's happening in your workspace today.
            </p>
          </div>

          <button className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-violet-600/30">
            <Plus size={18} />
            Create new
            <ArrowRight size={15} className="transition group-hover:translate-x-1" />
          </button>
        </section>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="glass-card group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </p>
                  <div className={`rounded-xl p-3 transition group-hover:scale-110 ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <h2 className="text-3xl font-bold tracking-tight">
                    {stat.value}
                  </h2>
                  <span className={`mb-1 flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${
                    stat.up
                      ? "bg-emerald-500/10 text-emerald-500"
                      : "bg-red-500/10 text-red-500"
                  }`}>
                    {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {stat.change}
                  </span>
                </div>

                <p className="mt-2 text-xs text-muted-foreground">
                  {stat.detail}
                </p>
              </div>
            );
          })}
        </section>

        {/* Chart + System status */}
        <section className="grid gap-6 xl:grid-cols-3">
          <div className="glass-panel rounded-2xl p-5 sm:p-6 xl:col-span-2">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="rounded-lg bg-violet-500/10 p-2 text-violet-500">
                    <TrendingUp size={18} />
                  </div>
                  <h3 className="font-semibold">AI Usage Overview</h3>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Monitor your workspace AI activity
                </p>
              </div>

              <select className="glass-input rounded-xl px-3 py-2 text-xs outline-none">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>

            <div className="mb-7 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-bold sm:text-4xl">18,429</span>
              <span className="mb-1 flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-500">
                <ArrowUpRight size={14} />
                14.6%
              </span>
              <span className="mb-1 text-xs text-muted-foreground">
                requests this week
              </span>
            </div>

            <div className="flex h-56 items-end justify-between gap-2 border-b border-border/70 pb-2 sm:gap-4">
              {usageData.map((item, index) => (
                <div
                  key={item.day}
                  className="group flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div className="relative flex h-full w-full items-end justify-center">
                    <div className="absolute -top-7 hidden rounded-md bg-foreground px-2 py-1 text-[10px] text-background group-hover:block">
                      {item.value}%
                    </div>
                    <div
                      className={`w-full max-w-14 rounded-t-xl transition-all duration-500 group-hover:brightness-110 ${
                        index === 5
                          ? "bg-gradient-to-t from-violet-700 to-fuchsia-400 shadow-lg shadow-violet-500/20"
                          : "bg-gradient-to-t from-indigo-600/80 to-violet-400/80"
                      }`}
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-violet-500" />
              AI requests per day
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="font-semibold">AI System Status</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Platform health overview
                </p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-500">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Operational
              </span>
            </div>

            <div className="space-y-6">
              {services.map((service) => (
                <div key={service.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-muted-foreground">{service.name}</span>
                    <span className="font-semibold">{service.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 shadow-[0_0_12px_rgba(16,185,129,0.35)]"
                      style={{ width: `${service.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={17} />
                All systems operational
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                No incidents reported today.
              </p>
            </div>
          </div>
        </section>

        {/* Activity + Quick actions */}
        <section className="grid gap-6 xl:grid-cols-3">
          <div className="glass-panel rounded-2xl p-5 sm:p-6 xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Recent Activity</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Latest updates from your workspace
                </p>
              </div>
              <button className="rounded-lg p-2 text-muted-foreground transition hover:bg-accent">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <div className="space-y-5">
              {activities.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <div key={activity.title} className="flex items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${activity.color}`}>
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {activity.title}
                      </p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {activity.description}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock3 size={12} />
                      {activity.time}
                    </div>
                  </div>
                );
              })}
            </div>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-border/70 py-3 text-xs font-semibold text-muted-foreground transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary">
              View all activity
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="glass-panel rounded-2xl p-5 sm:p-6">
            <div className="mb-5">
              <h3 className="font-semibold">Quick Actions</h3>
              <p className="mt-1 text-xs text-muted-foreground">
                Get things done faster
              </p>
            </div>

            <div className="space-y-3">
              {quickActions.map((action) => {
                const Icon = action.icon;

                return (
                  <button
                    key={action.title}
                    className="group flex w-full items-center gap-3 rounded-xl border border-border/70 bg-background/30 p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/5 hover:shadow-md"
                  >
                    <div className={`rounded-xl p-2.5 ${action.color}`}>
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold">{action.title}</p>
                      <p className="mt-1 text-[11px] text-muted-foreground">
                        {action.desc}
                      </p>
                    </div>
                    <Plus size={16} className="text-muted-foreground transition group-hover:rotate-90 group-hover:text-primary" />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t border-border/60 py-5 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 TeamDesk AI. All rights reserved.</p>
          <p>Built for smarter teamwork with AI.</p>
        </footer>
      </div>
    </div>
  );
}

export default Dashboard;
