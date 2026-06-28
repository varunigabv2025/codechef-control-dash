import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useContest } from "@/lib/contest-store";
import { HeroVisual } from "@/components/hero-visual";
import { Countdown } from "@/components/countdown";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MetricCard } from "@/components/ui/metric-card";
import {
  Activity,
  ChevronRight,
  CircleDot,
  Cpu,
  Flag,
  Pause,
  Play,
  Send,
  ServerCog,
  Snowflake,
  Users,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CONTESTS } from "@/lib/mock-data";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Overview — CodeChef Control" },
      { name: "description", content: "Live operations dashboard for the active contest." },
    ],
  }),
  component: Overview,
});

function Overview() {
  const { active, contests, setActiveId, data, freeze, setFreeze } = useContest();
  const navigate = useNavigate();
  const acceptanceRate =
  data.stats.submissionsTotal === 0
    ? 0
    : Math.round(
        (data.stats.accepted / data.stats.submissionsTotal) * 100
      );
      const contestHealth =
  data.stats.judgeQueue < 20 &&
  data.stats.workersOnline === data.stats.workersTotal
    ? {
        label: "Excellent",
        color: "text-green-500",
        bg: "bg-green-500/10",
      }
    : data.stats.judgeQueue < 50
    ? {
        label: "Moderate",
        color: "text-yellow-500",
        bg: "bg-yellow-500/10",
      }
    : {
        label: "Critical",
        color: "text-red-500",
        bg: "bg-red-500/10",
      };

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="glass-card relative overflow-hidden p-6 sm:p-8">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
  <span className={cn(
    "inline-block h-1.5 w-1.5 rounded-full",
    active.status === "live" && "bg-success live-dot",
    active.status === "upcoming" && "bg-warning",
    active.status === "ended" && "bg-muted"
  )} />

  {active.status === "live"
    ? "Live Operations"
    : active.status === "upcoming"
    ? "Upcoming Contest"
    : "Contest Summary"}
</div>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            CodeChef <span className="text-primary">Control</span>
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {
  active.status === "live"
    ? "Monitor every participant, submission and contest operation in real time."
    : active.status === "upcoming"
    ? "Prepare for the upcoming contest. Review participants, problems and schedule before launch."
    : "Review final standings, submission analytics, judge performance and contest reports."
} Built for organizers
            running ICPC-grade events.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Active contest</div>
              <div className="mt-0.5 truncate text-lg font-medium">{active.name}</div>
            </div>
            <div className="hidden h-10 w-px bg-border/70 sm:block" />
            <div>
              <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {active.status === "live" ? "Ends in" : active.status === "upcoming" ? "Starts in" : "Ended"}
              </div>
              <div className="mt-1">
                {active.status === "ended" ? (
                  <div className="font-mono text-lg text-muted-foreground">— — : — —</div>
                ) : (
                  <Countdown target={active.status === "live" ? active.end : active.start} />
                )}
              </div>
            </div>
          </div>

          <div className="mt-7">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>Contest progress</span>
              <span className="font-mono text-foreground">{active.progress}%</span>
            </div>
            <Progress value={active.progress} className="h-1.5 bg-foreground/8" />
          </div>

         <div className="mt-7 flex flex-wrap gap-2">

  {active.status === "upcoming" && (
    <Button
      className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
      onClick={() =>
        toast.success(`${active.name} is ready`, {
          description: "Contest scheduled successfully.",
        })
      }
    >
      <Play className="h-4 w-4" />
      Prepare Contest
    </Button>
  )}

  {active.status === "live" && (
    <>
      <Button
        variant="outline"
        className={cn(
          "gap-2 border-border/70",
          freeze && "border-warning/40 bg-warning/10 text-warning"
        )}
        onClick={() => {
          setFreeze(!freeze);
          toast(
            freeze
              ? "Freeze disabled — leaderboard resumed"
              : "Freeze enabled — leaderboard paused",
            {
              icon: freeze ? "▶" : "❄",
            }
          );
        }}
      >
        <Snowflake className="h-4 w-4" />
        {freeze ? "Unfreeze" : "Freeze Mode"}
      </Button>

     
    </>
  )}

  {active.status === "ended" && (
    <>
    <Button
  className="gap-2"
  onClick={() => navigate({ to: "/leaderboard" })}
>
  View Results
</Button>

     <Button
  variant="outline"
  onClick={() => {
  toast.loading("Generating report...");

  setTimeout(() => {
    toast.dismiss();

    toast.success("contest-results.pdf downloaded successfully.");
  }, 1200);
}}
>
  Export Results
</Button>
    </>
  )}

</div>
        </div>

        <HeroVisual variant="overview" className="min-h-[300px]" />
      </section>

      {/* Bento */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">

  {active.status === "live" ? (
    <><MetricCard
  label="Submissions"
  value={data.stats.submissionsTotal}
  icon={Send}
 
  delay={0}
/>

<MetricCard
  label="Acceptance"
  value={`${acceptanceRate}%`}
  icon={Activity}
  delay={0.1}
/>

<MetricCard
  label="Online"
  value={data.stats.participantsOnline}
  icon={Users}
  
  delay={0.2}
/>

<MetricCard
  label="Judge Queue"
  value={data.stats.judgeQueue}
  icon={Cpu}
  
  delay={0.3}
/>

<MetricCard
  label="Workers"
  value={`${data.stats.workersOnline}/${data.stats.workersTotal}`}
  icon={ServerCog}
  delay={0.4}
/>

<MetricCard
  label="Rate"
  value={`${data.stats.submissionRatePerMin}/m`}
  icon={Zap}
  delay={0.5}
/>
</>
  ) : active.status === "upcoming" ? (
    <>
      <Stat label="Registered" value={active.participants.toLocaleString()} icon={Users} accent />
      <Stat label="Problems" value={String(active.problems)} icon={Flag} />
      <Stat label="Status" value="Upcoming" icon={Activity} />
      <Stat label="Starts" value={new Date(active.start).toLocaleDateString()} icon={Play} />
      <Stat label="Progress" value={`${active.progress}%`} icon={Zap} />
      <Stat label="Type" value={active.type} icon={Cpu} />
    </>
  ) : (
    <>
      <Stat label="Participants" value={active.participants.toLocaleString()} icon={Users} accent />
      <Stat label="Problems" value={String(active.problems)} icon={Flag} />
      <Stat label="Status" value="Finalized" icon={Activity} />
      <Stat label="Accepted" value={data.stats.accepted.toLocaleString()} icon={Send} />
      <Stat label="Submissions" value={data.stats.submissionsTotal.toLocaleString()} icon={Cpu} />
      <Stat
  label="Duration"
  value={`${Math.round(
    (new Date(active.end).getTime() - new Date(active.start).getTime()) /
      (1000 * 60 * 60)
  )}h`}
  icon={Zap}
/>
    </>
  )}

</section>

      {/* Main grid */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="glass-card p-5">
  <div className="flex items-center justify-between">

    <div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">
        Contest Health
      </div>

      <div className={`mt-2 text-3xl font-bold ${contestHealth.color}`}>
        {contestHealth.label}
      </div>

      <div className="mt-2 text-sm text-muted-foreground">
        Queue: {data.stats.judgeQueue}
      </div>

      <div className="text-sm text-muted-foreground">
        Workers: {data.stats.workersOnline}/{data.stats.workersTotal}
      </div>
    </div>

    <div
      className={`h-20 w-20 rounded-full ${contestHealth.bg} flex items-center justify-center`}
    >
      <Activity className={`h-10 w-10 ${contestHealth.color}`} />
    </div>

  </div>
</div>
        {/* Submission trend */}
        
<div className="glass-card p-5 lg:col-span-2">
  {active.status === "live" ? (
    <>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
            Contest Health
          </div>
          <div className="mt-1 text-lg font-medium">
            Submission Throughput
          </div>
        </div>

        <Badge
          variant="outline"
          className="border-success/30 bg-success/10 text-success"
        >
          Healthy
        </Badge>
      </div>

      <div className="mt-4 h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.trend}>
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-primary)"
                  stopOpacity={0.4}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-primary)"
                  stopOpacity={0}
                />
              </linearGradient>

              <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-success)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-success)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <XAxis
              dataKey="t"
              tickLine={false}
              axisLine={false}
              fontSize={11}
              stroke="#9aa89a"
              interval={3}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              fontSize={11}
              stroke="#9aa89a"
              width={28}
            />

            <Tooltip
              contentStyle={{
                background: "var(--color-popover)",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />

            <Area
              type="monotone"
              dataKey="submissions"
              stroke="var(--color-primary)"
              strokeWidth={2}
              fill="url(#g1)"
            />

            <Area
              type="monotone"
              dataKey="accepted"
              stroke="var(--color-success)"
              strokeWidth={2}
              fill="url(#g2)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </>
  ) : active.status === "upcoming" ? (
    <div className="flex h-[280px] flex-col items-center justify-center text-center">
      <Activity className="mb-4 h-12 w-12 text-primary" />

      <h3 className="text-2xl font-semibold">
        Contest hasn't started yet
      </h3>

      <p className="mt-3 max-w-md text-muted-foreground">
        Live submission analytics will automatically appear once the contest
        begins.
      </p>

      <Badge className="mt-6 bg-primary/10 text-primary">
        Waiting for Contest Start
      </Badge>
    </div>
  ) : (
    <div className="flex h-[280px] flex-col items-center justify-center text-center">
      <Flag className="mb-4 h-12 w-12 text-success" />

      <h3 className="text-2xl font-semibold">
        Contest Completed
      </h3>

      <p className="mt-3 max-w-md text-muted-foreground">
        Final analytics have been generated. You can review the contest
        performance and export reports.
      </p>

      <Badge className="mt-6 bg-success/10 text-success">
        Final Report Ready
      </Badge>
    </div>
  )}
</div>

        {/* Live feed */}
       {/* Live feed */}
<div className="glass-card flex flex-col p-5">

  <div className="flex items-center justify-between">
    <div className="text-lg font-medium">
      {active.status === "upcoming"
        ? "Contest Preparation"
        : active.status === "ended"
        ? "Contest Summary"
        : "Live Operations"}
    </div>

    <Link
      to="/operations"
      className="text-xs text-muted-foreground hover:text-foreground"
    >
      Open center →
    </Link>
  </div>

  {active.status === "upcoming" ? (

    <div className="mt-5 space-y-4">

      {[
        "Registration Open",
        "Problems Verified",
        "Judges Assigned",
        "Servers Ready",
        "Waiting for Contest Start",
      ].map((item) => (

        <div key={item} className="flex items-center gap-3">

          <CircleDot className="h-3.5 w-3.5 text-primary" />

          <span className="text-sm">
            {item}
          </span>

        </div>

      ))}

    </div>

  ) : active.status === "ended" ? (

    <div className="mt-5 space-y-4">

      {[
        "Contest Finished",
        "Final Standings Published",
        "Reports Generated",
        "Certificates Processing",
        "Contest Archived",
      ].map((item) => (

        <div key={item} className="flex items-center gap-3">

          <CircleDot className="h-3.5 w-3.5 text-success" />

          <span className="text-sm">
            {item}
          </span>

        </div>

      ))}

    </div>

  ) : (

    <div className="mt-4 -mr-2 max-h-[260px] flex-1 space-y-3 overflow-auto pr-2">

      {data.ops.slice(0, 10).map((e) => (

        <div key={e.id} className="flex gap-3 text-sm">

          <CircleDot
            className={cn(
              "mt-0.5 h-3.5 w-3.5 shrink-0",
              e.kind === "freeze" && "text-warning",
              e.kind === "rejudge" && "text-primary",
              e.kind === "submission" && "text-success",
              e.kind === "system" && "text-muted-foreground",
              e.kind === "judge" && "text-primary",
              e.kind === "admin" && "text-muted-foreground"
            )}
          />

          <div className="min-w-0 flex-1">

            <div className="truncate text-[13px]">
              {e.message}
            </div>

            <div className="text-[11px] text-muted-foreground">
              {e.ts}
            </div>

          </div>

        </div>

      ))}

    </div>

  )}

</div>
      </section>

      {/* Leaderboard preview + Submissions preview */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-lg font-medium">Leaderboard</div>
            <Link to="/leaderboard" className="text-xs text-muted-foreground hover:text-foreground">View full →</Link>
          </div>
          {active.status === "upcoming" ? (
  <div className="flex h-56 flex-col items-center justify-center text-center">
    <Flag className="mb-4 h-10 w-10 text-warning" />

    <h3 className="text-lg font-semibold">
      Leaderboard unavailable
    </h3>

    <p className="mt-2 text-sm text-muted-foreground">
      The leaderboard will be available once the contest starts.
    </p>
  </div>
) : (
  <div className="space-y-2">
    {data.participants.slice(0, 5).map((p) => (
      <div
        key={p.id}
        className="flex items-center gap-3 rounded-lg border border-transparent px-2 py-2 hover:border-border/60 hover:bg-foreground/3"
      >
        <div className="grid h-7 w-7 place-items-center rounded-md bg-foreground/5 font-mono text-[12px] text-muted-foreground">
          {p.rank}
        </div>

        <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
          {p.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium">
            {p.name}
          </div>

          <div className="truncate text-[11px] text-muted-foreground">
            {p.institution}
          </div>
        </div>

        <div className="text-right font-mono text-sm">
          <div>
            {p.solved}
            <span className="text-muted-foreground">
              /{active.problems}
            </span>
          </div>

          <div className="text-[11px] text-muted-foreground">
            {p.penalty}p
          </div>
        </div>
      </div>
    ))}
  </div>
)}
        </div>

        <div className="glass-card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div className="text-lg font-medium">Recent submissions</div>
            <Link to="/submissions" className="text-xs text-muted-foreground hover:text-foreground">Open monitor →</Link>
          </div>
         {active.status === "upcoming" ? (
  <div className="flex h-56 flex-col items-center justify-center text-center">
    <Send className="mb-4 h-10 w-10 text-primary" />

    <h3 className="text-lg font-semibold">
      No submissions yet
    </h3>

    <p className="mt-2 text-sm text-muted-foreground">
      The contest hasn't started. Submissions will appear here after launch.
    </p>
  </div>
) : (
  <div className="divide-y divide-border/60">
    {data.submissions.slice(0, 6).map((s) => (
      <div
        key={s.id}
        className="grid grid-cols-[1fr_auto] items-center gap-3 py-2.5"
      >
        <div className="min-w-0">
          <div className="truncate text-sm">
            <span className="text-muted-foreground">
              @{s.participantHandle}
            </span>{" "}
            ·{" "}
            <span className="font-mono text-xs">
              {s.problemCode}
            </span>
          </div>

          <div className="truncate text-[11px] text-muted-foreground">
            {s.language} · {s.submittedAt}
          </div>
        </div>

        <VerdictBadge verdict={s.verdict} />
      </div>
    ))}
  </div>
)}
        </div>
      </section>

      {/* Contest timeline */}
      <section className="glass-card p-5">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="text-lg font-medium">Contest timeline</div>
            <div className="text-xs text-muted-foreground">Switch the active contest — the entire workspace updates.</div>
          </div>
          <Flag className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="-mx-1 flex gap-3 overflow-x-auto pb-1">
          {CONTESTS.map((c) => {
            const sel = c.id === active.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={cn(
                  "group relative w-[260px] shrink-0 rounded-xl border p-4 text-left transition-all",
                  sel ? "border-primary/50 bg-primary/8" : "border-border/60 bg-card/40 hover:border-border hover:bg-card/70",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                    c.status === "live" && "bg-success/15 text-success",
                    c.status === "upcoming" && "bg-warning/15 text-warning",
                    c.status === "ended" && "bg-foreground/10 text-muted-foreground",
                  )}>{c.status}</span>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
                </div>
                <div className="mt-3 text-sm font-medium leading-snug">{c.name}</div>
                <div className="mt-1 text-[11px] text-muted-foreground">{c.type} · {c.participants.toLocaleString()} participants</div>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-foreground/8">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${c.progress}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, icon: Icon, accent }: { label: string; value: string; icon: any; accent?: boolean }) {
  return (
    <div className={cn(
      "glass-card relative overflow-hidden p-4",
      accent && "ring-1 ring-primary/25",
    )}>
      <div className="flex items-center justify-between text-muted-foreground">
        <span className="text-[11px] uppercase tracking-wider">{label}</span>
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="mt-2 font-mono text-2xl tabular-nums tracking-tight">{value}</div>
    </div>
  );
}

export function VerdictBadge({ verdict }: { verdict: string }) {
  const map: Record<string, string> = {
    Accepted: "bg-success/15 text-success ring-success/30",
    "Wrong Answer": "bg-danger/15 text-danger ring-danger/30",
    "Time Limit Exceeded": "bg-warning/15 text-warning ring-warning/30",
    "Runtime Error": "bg-danger/15 text-danger ring-danger/30",
    Running: "bg-primary/15 text-primary ring-primary/30",
    Pending: "bg-foreground/10 text-muted-foreground ring-border",
  };
  return (
    <span className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium ring-1", map[verdict] ?? map.Pending)}>
      {verdict}
    </span>
  );
}
