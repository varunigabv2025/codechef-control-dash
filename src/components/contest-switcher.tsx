import { useState } from "react";
import { Check, ChevronsUpDown, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useContest } from "@/lib/contest-store";
import { Input } from "@/components/ui/input";
import type { ContestStatus } from "@/lib/mock-data";

const statusLabel: Record<ContestStatus, string> = { live: "Live", upcoming: "Upcoming", ended: "Ended" };
const statusDot: Record<ContestStatus, string> = {
  live: "bg-success",
  upcoming: "bg-warning",
  ended: "bg-muted-foreground/60",
};

export function ContestSwitcher() {
  const { contests, active, setActiveId } = useContest();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const filtered = contests.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="h-9 gap-2 rounded-md border border-border/70 bg-card/50 px-2.5 text-sm font-medium hover:bg-card"
        >
          <span className={cn("h-1.5 w-1.5 rounded-full", statusDot[active.status])} />
          <span className="max-w-[180px] truncate">{active.shortName}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[340px] p-0">
        <div className="border-b border-border/60 p-2.5">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search contests…"
              className="h-9 pl-8 text-sm"
            />
          </div>
        </div>
        <div className="max-h-[320px] overflow-auto p-1">
          {filtered.map((c) => {
            const sel = c.id === active.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveId(c.id);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-start gap-3 rounded-md p-2.5 text-left transition-colors hover:bg-foreground/5",
                  sel && "bg-foreground/5",
                )}
              >
                <div className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-md bg-primary/12 text-[11px] font-semibold text-primary">
                  {c.type.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="truncate text-sm font-medium">{c.name}</div>
                  </div>
                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className={cn("h-1.5 w-1.5 rounded-full", statusDot[c.status])} />
                    {statusLabel[c.status]} · {c.participants.toLocaleString()} participants · {c.problems} problems
                  </div>
                </div>
                {sel && <Check className="mt-1.5 h-4 w-4 text-primary" />}
              </button>
            );
          })}
        </div>
        <div className="border-t border-border/60 p-1">
          <button className="flex w-full items-center gap-2 rounded-md p-2.5 text-sm text-muted-foreground hover:bg-foreground/5 hover:text-foreground">
            <Plus className="h-4 w-4" /> Create new contest
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
