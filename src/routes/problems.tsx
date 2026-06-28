import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";
import { Input } from "@/components/ui/input";
import { Search, Clock, Database } from "lucide-react";
import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/problems")({
  head: () => ({ meta: [{ title: "Problems — CodeChef Control" }] }),
  component: ProblemsPage,
});

const diffColor: Record<string, string> = {
  Easy: "bg-success/15 text-success ring-success/30",
  Medium: "bg-warning/15 text-warning ring-warning/30",
  Hard: "bg-danger/15 text-danger ring-danger/30",
  Insane: "bg-primary/15 text-primary ring-primary/30",
};

function ProblemsPage() {
  const { data } = useContest();
  const [q, setQ] = useState("");
  const [diff, setDiff] = useState("all");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => data.problems.filter(
    (p) =>
      (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.code.toLowerCase().includes(q.toLowerCase())) &&
      (diff === "all" || p.difficulty === diff) &&
      (status === "all" || p.status === status),
  ), [data, q, diff, status]);

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Problemset"
        title="Problems"
        description="Every problem in the active contest with live solve telemetry and constraint metadata."
        visual="problems"
      />

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search problems by code or name…" className="h-9 pl-8" />
        </div>
        <Select value={diff} onValueChange={setDiff}>
          <SelectTrigger className="h-9 w-[150px]"><SelectValue placeholder="Difficulty" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All difficulties</SelectItem>
            <SelectItem value="Easy">Easy</SelectItem>
            <SelectItem value="Medium">Medium</SelectItem>
            <SelectItem value="Hard">Hard</SelectItem>
            <SelectItem value="Insane">Insane</SelectItem>
          </SelectContent>
        </Select>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any status</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="frozen">Frozen</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
          </SelectContent>
        </Select>
        <div className="ml-auto text-xs text-muted-foreground">{filtered.length} of {data.problems.length}</div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <div key={p.id} className="glass-card group p-5 transition-all hover:-translate-y-0.5">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">{p.code}</div>
                <div className="mt-1 truncate text-base font-semibold">{p.name}</div>
              </div>
              <span className={cn("rounded-md px-2 py-0.5 text-[11px] font-medium ring-1", diffColor[p.difficulty])}>{p.difficulty}</span>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 text-[11px]">
              <Stat label="Acceptance" value={`${p.acceptance}%`} />
              <Stat label="Solved by" value={String(p.solved)} />
              <Stat label="Status" value={p.status} />
            </div>

            <div className="mt-4 flex gap-4 text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><Clock className="h-3 w-3" /> {p.timeLimit}</span>
              <span className="inline-flex items-center gap-1.5"><Database className="h-3 w-3" /> {p.memoryLimit}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="rounded-md bg-foreground/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-foreground/8">
              <div className="h-full rounded-full bg-primary" style={{ width: `${p.acceptance}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-muted-foreground">{label}</div>
      <div className="mt-0.5 font-mono text-[13px] tabular-nums text-foreground">{value}</div>
    </div>
  );
}
