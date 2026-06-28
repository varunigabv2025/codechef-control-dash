import { createFileRoute } from "@tanstack/react-router";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";

import {
  Crown,
  Trophy,
  Snowflake,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — CodeChef Control" }] }),
  component: LeaderboardPage,
});

const medalColor = ["text-warning", "text-muted-foreground", "text-[#d4a574]"];

function LeaderboardPage() {
  const { data, active, freeze } = useContest();
  const sortedParticipants = [...data.participants].sort(
  (a, b) => a.rank - b.rank
);

const top3 = sortedParticipants.slice(0, 3);
const rest = sortedParticipants.slice(3);
  const isUpcoming = active.status === "upcoming";
const isEnded = active.status === "ended";

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
     <PageHeader
  eyebrow="Standings"
  title="Leaderboard"
  description={
    isUpcoming
      ? "Leaderboard will become available once the contest begins."
      : isEnded
      ? "Final standings after the contest has ended."
      : "Dynamic ranking by problems solved and accumulated penalty. Updates the moment verdicts arrive."
  }
  visual="leaderboard"
/>

      {freeze && (
        <div className="flex items-center gap-3 rounded-xl border border-warning/30 bg-warning/8 p-4 text-sm">
          <Snowflake className="h-4 w-4 text-warning" />
          <div className="min-w-0">
            <div className="font-medium text-warning">Leaderboard is frozen</div>
            <div className="text-[12px] text-muted-foreground">Submissions are still being judged in the background. Final standings will reveal when freeze ends.</div>
          </div>
        </div>
      )}

      {isUpcoming ? (
  <div className="glass-card flex h-[320px] flex-col items-center justify-center rounded-xl">
   <Trophy className="mb-4 h-12 w-12 text-warning" />

    <h2 className="text-2xl font-semibold">
      Leaderboard unavailable
    </h2>

    <p className="mt-3 max-w-md text-center text-muted-foreground">
      This contest hasn't started yet.
      <br />
      The leaderboard will become available once submissions begin.
    </p>
  </div>
) : (
  <section className="grid gap-4 md:grid-cols-3">
    {top3.map((p, i) => (
      <div
        key={p.id}
        className={cn(
          "glass-card relative overflow-hidden p-6",
          i === 0 && "ring-1 ring-warning/30"
        )}
      >
        <div className="flex items-center justify-between">
          <Crown className={cn("h-5 w-5", medalColor[i])} />
          <span className="font-mono text-[11px] text-muted-foreground">
            {freeze ? `🔒 #${p.rank}` : `#${p.rank}`}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-primary/15 text-base font-semibold text-primary">
            {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </div>

          <div className="min-w-0">
            <div className="truncate text-base font-semibold">
              {p.name}
            </div>

            <div className="truncate text-[11px] text-muted-foreground">
              {p.institution} · {p.country}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Stat label="Solved" value={`${p.solved}/${active.problems}`} />
          <Stat label="Penalty" value={String(p.penalty)} />
        </div>
      </div>
    ))}
  </section>
)}
{!isUpcoming && (
  <div className="glass-card overflow-hidden">
    <div className="border-b border-border/60 px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground">
      Full ranking
    </div>

    <div className="divide-y divide-border/60">
      {rest.map((p) => {
        const delta = p.prevRank - p.rank;

        return (
          <div
            key={p.id}
            className="grid grid-cols-[auto_1fr_auto_auto] items-center gap-4 px-5 py-3"
          >
            <div className="grid h-8 w-8 place-items-center rounded-md bg-foreground/5 font-mono text-[12px] text-muted-foreground">
              {p.rank}
            </div>

            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                {p.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)}
              </div>

              <div className="min-w-0">
                <div className="truncate text-sm font-medium">
                  {p.name}
                </div>

                <div className="truncate text-[11px] text-muted-foreground">
                  {p.institution} · {p.country}
                </div>
              </div>
            </div>

            <div className="text-right font-mono text-sm tabular-nums">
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

            <div
              className={cn(
                "inline-flex w-12 items-center justify-end gap-1 font-mono text-[11px]",
                delta > 0
                  ? "text-success"
                  : delta < 0
                  ? "text-danger"
                  : "text-muted-foreground"
              )}
            >
              {delta > 0 ? (
                <ArrowUp className="h-3 w-3" />
              ) : delta < 0 ? (
                <ArrowDown className="h-3 w-3" />
              ) : (
                <Minus className="h-3 w-3" />
              )}

              {Math.abs(delta) || "—"}
            </div>
          </div>
        );
      })}
    </div>
  </div>
)}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-3">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-mono text-base tabular-nums">{value}</div>
    </div>
  );
}
