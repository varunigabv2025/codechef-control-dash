import { createFileRoute } from "@tanstack/react-router";
import { CONTESTS } from "@/lib/mock-data";
import { useContest } from "@/lib/contest-store";
import { HeroVisual } from "@/components/hero-visual";
import { cn } from "@/lib/utils";
import { Calendar, Clock, Trophy, Users } from "lucide-react";

export const Route = createFileRoute("/contests")({
  head: () => ({ meta: [{ title: "Contests — CodeChef Control" }] }),
  component: ContestsPage,
});

function ContestsPage() {
  const { active, setActiveId } = useContest();

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Workspace"
        title="Contests"
        description="Every contest your team runs — calendar, status and operational state in one place."
        visual="contests"
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CONTESTS.map((c) => {
          const sel = c.id === active.id;
          return (
            <button
              key={c.id}
              onClick={() => setActiveId(c.id)}
              className={cn(
                "glass-card group relative overflow-hidden p-5 text-left transition-all hover:-translate-y-0.5",
                sel && "ring-1 ring-primary/40",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                  c.status === "live" && "bg-success/15 text-success",
                  c.status === "upcoming" && "bg-warning/15 text-warning",
                  c.status === "ended" && "bg-foreground/10 text-muted-foreground",
                )}>{c.status}</span>
                <Trophy className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
              <div className="mt-4 text-lg font-semibold leading-tight">{c.name}</div>
              <div className="mt-1 text-[12px] text-muted-foreground">{c.type}</div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-[11px]">
                <Meta icon={Calendar} label="Start" value={new Date(c.start).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })} />
                <Meta icon={Clock} label="End" value={new Date(c.end).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })} />
                <Meta icon={Users} label="Participants" value={c.participants.toLocaleString()} />
                <Meta icon={Trophy} label="Problems" value={String(c.problems)} />
              </div>

              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>Progress</span>
                  <span className="font-mono text-foreground">{c.progress}%</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-foreground/8">
                  <div className="h-full rounded-full bg-primary transition-all duration-500" style={{ width: `${c.progress}%` }} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Meta({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className="mt-0.5 truncate text-[13px] text-foreground">{value}</div>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  visual,
}: {
  eyebrow: string;
  title: string;
  description: string;
  visual: "contests" | "participants" | "problems" | "submissions" | "leaderboard" | "operations" | "analytics";
}) {
  return (
    <section className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="glass-card p-6 sm:p-8">
        <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">{eyebrow}</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <HeroVisual variant={visual} className="min-h-[200px]" />
    </section>
  );
}
