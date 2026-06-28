import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle,
} from "@/components/ui/sheet";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Participant } from "@/lib/mock-data";

export const Route = createFileRoute("/participants")({
  head: () => ({ meta: [{ title: "Participants — CodeChef Control" }] }),
  component: ParticipantsPage,
});

function ParticipantsPage() {
  const { data, active } = useContest();
  const isUpcoming = active.status === "upcoming";
  const [q, setQ] = useState("");
  const [inst, setInst] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortBy, setSortBy] = useState<"rank" | "solved" | "penalty">("rank");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Participant | null>(null);

  const institutions = useMemo(() => Array.from(new Set(data.participants.map((p) => p.institution))).sort(), [data]);

  const filtered = useMemo(() => {
    let r = data.participants.filter(
      (p) =>
        (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.handle.includes(q.toLowerCase())) &&
        (inst === "all" || p.institution === inst) &&
        (status === "all" || p.status === status),
    );
    r = [...r].sort((a, b) => {
      if (sortBy === "rank") return a.rank - b.rank;
      if (sortBy === "solved") return b.solved - a.solved;
      return a.penalty - b.penalty;
    });
    return r;
  }, [data, q, inst, status, sortBy]);

  const perPage = 12;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="People"
        title="Participants"
        description={`${data.participants.length.toLocaleString()} contestants tracked across ${active.shortName}.`}
        visual="participants"
      />

      {isUpcoming ? (

<div className="glass-card flex h-[520px] flex-col items-center justify-center rounded-xl">

<Search className="mb-5 h-12 w-12 text-primary" />

<h2 className="text-2xl font-semibold">

Registration Open

</h2>

<p className="mt-3 max-w-lg text-center text-muted-foreground">

Participants have registered successfully.

Performance statistics, rankings and solved counts
will appear once the contest starts.

</p>

<div className="mt-8 rounded-lg border border-primary/20 bg-primary/10 px-6 py-3">

<div className="text-center">

<div className="text-3xl font-bold">

{data.participants.length}

</div>

<div className="text-sm text-muted-foreground">

Registered Participants

</div>

</div>

</div>

</div>

) : (

<div className="glass-card overflow-hidden">
        <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-border/60 p-3 sm:flex sm:flex-wrap">
          <div className="relative min-w-0 sm:w-72">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name or handle…" className="h-9 pl-8" />
          </div>
          <Select value={inst} onValueChange={setInst}>
            <SelectTrigger className="h-9 w-[180px]"><SelectValue placeholder="Institution" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All institutions</SelectItem>
              {institutions.map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Any status</SelectItem>
              <SelectItem value="online">Online</SelectItem>
              <SelectItem value="idle">Idle</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
            <SelectTrigger className="h-9 w-[150px]"><SelectValue placeholder="Sort" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="rank">Sort: Rank</SelectItem>
              <SelectItem value="solved">Sort: Solved</SelectItem>
              <SelectItem value="penalty">Sort: Penalty</SelectItem>
            </SelectContent>
          </Select>
          <div className="ml-auto text-xs text-muted-foreground">{filtered.length} results</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border/60">
                <th className="px-4 py-3 font-medium">Rank</th>
                <th className="px-4 py-3 font-medium">Participant</th>
                <th className="px-4 py-3 font-medium">Institution</th>
                <th className="px-4 py-3 text-right font-medium">Solved</th>
                <th className="px-4 py-3 text-right font-medium">Penalty</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {slice.map((p) => (
                <tr
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="cursor-pointer transition-colors hover:bg-foreground/3"
                >
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">#{p.rank}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                        {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <div className="min-w-0">
                        <div className="truncate font-medium">{p.name}</div>
                        <div className="truncate text-[11px] text-muted-foreground">@{p.handle} · {p.country}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-muted-foreground">{p.institution}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums">{p.solved}<span className="text-muted-foreground">/{active.problems}</span></td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-muted-foreground">{p.penalty}</td>
                  <td className="px-4 py-3">
                    <span className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] ring-1",
                      p.status === "online" && "bg-success/10 text-success ring-success/30",
                      p.status === "idle" && "bg-warning/10 text-warning ring-warning/30",
                      p.status === "offline" && "bg-foreground/5 text-muted-foreground ring-border",
                    )}>
                      <span className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        p.status === "online" && "bg-success",
                        p.status === "idle" && "bg-warning",
                        p.status === "offline" && "bg-muted-foreground",
                      )} />
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border/60 px-4 py-3 text-xs text-muted-foreground">
          <div>Page {page} of {pages}</div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>Prev</Button>
            <Button variant="outline" size="sm" disabled={page === pages} onClick={() => setPage((p) => p + 1)}>Next</Button>
          </div>
        </div>
      </div>

)}

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent className="w-[420px] sm:max-w-md">
          {selected && (
            <>
              <SheetHeader>
                <SheetTitle>{selected.name}</SheetTitle>
                <SheetDescription>@{selected.handle} · {selected.institution}</SheetDescription>
              </SheetHeader>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <KV label="Rank" value={`#${selected.rank}`} />
                <KV label="Previous rank" value={`#${selected.prevRank}`} />
                <KV label="Solved" value={`${selected.solved}/${active.problems}`} />
                <KV label="Penalty" value={String(selected.penalty)} />
                <KV label="Country" value={selected.country} />
                <KV label="Status" value={selected.status} />
              </div>
              <div className="mt-6">
                <div className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground">Recent submissions</div>
                <div className="divide-y divide-border/60 rounded-lg border border-border/60">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center justify-between p-3 text-sm">
                      <span className="font-mono text-xs">PROB{i}</span>
                      <span className="text-[11px] text-muted-foreground">{i * 4}m ago</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

function KV({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-3">
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-mono text-sm">{value}</div>
    </div>
  );
}
