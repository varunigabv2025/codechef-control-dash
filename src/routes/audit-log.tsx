import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Search,
  Calendar,
  CheckCircle2,
  PauseCircle,
  Trophy,
  RefreshCcw,
  Server,
  PlayCircle,
  AlertTriangle,
} from "lucide-react";

export const Route = createFileRoute("/audit-log")({
  component: AuditLogPage,
});

const logs = [
  {
    icon: CheckCircle2,
    color: "text-green-500",
    badge: "Contest",
    title: "Contest Created",
    description: "ICPC Regional Finals 2026 created successfully.",
    time: "09:00 AM",
    user: "Ananya Kapoor",
    period: "today",
  },
  {
    icon: PlayCircle,
    color: "text-emerald-500",
    badge: "Contest",
    title: "Contest Started",
    description: "Contest started for all participants.",
    time: "09:30 AM",
    user: "Ananya Kapoor",
    period: "today",
  },
  {
    icon: Trophy,
    color: "text-yellow-500",
    badge: "Leaderboard",
    title: "Leaderboard Frozen",
    description: "Leaderboard frozen for final evaluation.",
    time: "11:20 AM",
    user: "Ishaan Khan",
    period: "today",
  },
  {
    icon: RefreshCcw,
    color: "text-violet-500",
    badge: "Judge",
    title: "Problem Rejudged",
    description: "Problem DPHARD8 was rejudged.",
    time: "12:05 PM",
    user: "System",
    period: "today",
  },
  {
    icon: Server,
    color: "text-cyan-500",
    badge: "Infrastructure",
    title: "Worker Restarted",
    description: "Worker node restarted automatically.",
    time: "01:15 PM",
    user: "System",
    period: "week",
  },
  {
    icon: PauseCircle,
    color: "text-orange-500",
    badge: "Contest",
    title: "Contest Paused",
    description: "Contest paused for maintenance.",
    time: "02:00 PM",
    user: "Admin",
    period: "week",
  },
  {
    icon: AlertTriangle,
    color: "text-red-500",
    badge: "Security",
    title: "Failed Login Attempts",
    description: "Multiple failed admin logins detected.",
    time: "03:10 PM",
    user: "Security",
    period: "week",
  },
];

function AuditLogPage() {
  const [filter, setFilter] = useState("today");
  const [search, setSearch] = useState("");

  const filteredLogs = useMemo(() => {
    let data = logs;

    if (filter === "today") {
      data = logs.filter((log) => log.period === "today");
    }

    if (filter === "week") {
      data = logs.filter(
        (log) => log.period === "today" || log.period === "week"
      );
    }

    return data.filter(
      (log) =>
        log.title.toLowerCase().includes(search.toLowerCase()) ||
        log.description.toLowerCase().includes(search.toLowerCase()) ||
        log.user.toLowerCase().includes(search.toLowerCase())
    );
  }, [filter, search]);

  return (
    <div className="mx-auto max-w-6xl p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <h1 className="text-4xl font-bold">
            Audit Log
          </h1>

          <p className="mt-2 text-muted-foreground">
            Monitor administrative activity across the contest platform.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card px-5 py-3 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Showing
          </p>

          <p className="text-3xl font-bold">
            {filteredLogs.length}
          </p>
        </div>

      </div>

      <div className="mb-8 flex flex-wrap items-center gap-3">

        <button
          onClick={() => setFilter("today")}
          className={`rounded-lg px-4 py-2 text-sm transition ${
            filter === "today"
              ? "bg-primary text-white"
              : "border border-border hover:bg-accent"
          }`}
        >
          Today
        </button>

        <button
          onClick={() => setFilter("week")}
          className={`rounded-lg px-4 py-2 text-sm transition ${
            filter === "week"
              ? "bg-primary text-white"
              : "border border-border hover:bg-accent"
          }`}
        >
          This Week
        </button>

        <button
          onClick={() => setFilter("all")}
          className={`rounded-lg px-4 py-2 text-sm transition ${
            filter === "all"
              ? "bg-primary text-white"
              : "border border-border hover:bg-accent"
          }`}
        >
          All Events
        </button>

        <div className="relative ml-auto">

          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground"/>

          <input
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            placeholder="Search audit logs..."
            className="rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
          />

        </div>

      </div>

      <div className="relative ml-4 border-l border-border">
              {filteredLogs.map((log, index) => {
          const Icon = log.icon;

          return (
            <div key={index} className="relative mb-8 pl-8">

              {/* Timeline Dot */}
              <div
                className={`absolute -left-[15px] flex h-7 w-7 items-center justify-center rounded-full border bg-background ${log.color}`}
              >
                <Icon className="h-4 w-4" />
              </div>

              {/* Card */}
              <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                <div className="flex items-start justify-between">

                  <div>

                    <h3 className="text-lg font-semibold">
                      {log.title}
                    </h3>

                    <p className="mt-2 text-sm text-muted-foreground">
                      {log.description}
                    </p>

                  </div>

                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {log.badge}
                  </span>

                </div>

                <div className="mt-5 flex flex-wrap items-center gap-6 text-xs text-muted-foreground">

                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5" />
                    {log.time}
                  </div>

                  <div className="flex items-center gap-2">
                    👤 {log.user}
                  </div>

                </div>

              </div>

            </div>
          );
        })}

        {filteredLogs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">

            <Search className="mb-4 h-12 w-12 text-muted-foreground" />

            <h2 className="text-xl font-semibold">
              No audit logs found
            </h2>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing the filters or search keyword.
            </p>

          </div>
        )}

      </div>

    </div>
  );
}