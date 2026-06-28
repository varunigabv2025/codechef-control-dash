import { createFileRoute } from "@tanstack/react-router";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";
import { Button } from "@/components/ui/button";
import { Pause, Play, Power, Snowflake, Cpu, ServerCog, AlertTriangle, ListChecks } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/operations")({
  head: () => ({ meta: [{ title: "Operations Center — CodeChef Control" }] }),
  component: OperationsPage,
});

function OperationsPage() {
  const {
  data,
  freeze,
  setFreeze,
  active,
} = useContest();

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Run Book"
        title="Operations Center"
        description="Live contest controls, judge queue and system health for the engineering team on the floor."
        visual="operations"
      />

      <section className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        {/* Timeline */}
        <div className="glass-card flex flex-col p-5">
          <div className="flex items-center justify-between">
            <div className="text-lg font-medium">Live timeline</div>
            <span className="text-[11px] text-muted-foreground">{data.ops.length} events</span>
          </div>
          <div className="relative mt-5 max-h-[480px] overflow-auto pr-2">
            <div className="absolute left-[10px] top-2 bottom-2 w-px bg-border/60" />
            <div className="space-y-4">
              {data.ops.map((e) => (
                <div key={e.id} className="relative pl-7">
                  <div className={cn(
                    "absolute left-[5px] top-1.5 h-3 w-3 rounded-full ring-2 ring-background",
                    e.kind === "freeze" && "bg-warning",
                    e.kind === "rejudge" && "bg-primary",
                    e.kind === "submission" && "bg-success",
                    e.kind === "system" && "bg-muted-foreground",
                    e.kind === "judge" && "bg-primary",
                    e.kind === "admin" && "bg-foreground/40",
                  )} />
                  <div className="text-[13px]">{e.message}</div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="rounded-md bg-foreground/5 px-1.5 py-0.5 font-mono uppercase">{e.kind}</span>
                    <span>{e.ts}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Controls */}
          <div className="glass-card p-5">
            <div className="text-lg font-medium">Contest controls</div>
            <div className="mt-1 text-[12px] text-muted-foreground">Operational actions for {active.shortName}.</div>
            <div className="mt-4 grid grid-cols-2 gap-2">
             
    <Button
                variant="outline"
                className={cn("col-span-2 gap-2", freeze && "border-warning/40 bg-warning/10 text-warning")}
                onClick={() => { setFreeze(!freeze); toast(freeze ? "Freeze disabled" : "Freeze enabled"); }}
              >
                <Snowflake className="h-4 w-4" /> {freeze ? "Resume leaderboard" : "Freeze leaderboard"}
              </Button>
              
            </div>
          </div>

          {/* System health */}
          <div className="glass-card p-5">
            <div className="text-lg font-medium">System health</div>
            <div className="mt-4 space-y-3">
              <Health icon={ServerCog} label="Workers online" value={`${data.stats.workersOnline}/${data.stats.workersTotal}`} pct={(data.stats.workersOnline / data.stats.workersTotal) * 100} tone="success" />
              <Health icon={Cpu} label="Judge queue" value={String(data.stats.judgeQueue)} pct={Math.min(100, data.stats.judgeQueue * 1.5)} tone={data.stats.judgeQueue > 40 ? "warning" : "success"} />
              <Health icon={ListChecks} label="Submission rate" value={`${data.stats.submissionRatePerMin}/m`} pct={Math.min(100, data.stats.submissionRatePerMin / 3)} tone="primary" />
              <Health icon={AlertTriangle} label="Incident pressure" value="Nominal" pct={18} tone="success" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Health({ icon: Icon, label, value, pct, tone }: { icon: any; label: string; value: string; pct: number; tone: "success" | "warning" | "primary" }) {
  const bar = tone === "success" ? "bg-success" : tone === "warning" ? "bg-warning" : "bg-primary";
  return (
    <div>
      <div className="flex items-center justify-between text-[12px]">
        <span className="inline-flex items-center gap-2 text-muted-foreground">
          <Icon className="h-3.5 w-3.5" /> {label}
        </span>
        <span className="font-mono tabular-nums">{value}</span>
      </div>
      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-foreground/8">
        <div className={cn("h-full rounded-full transition-all", bar)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
