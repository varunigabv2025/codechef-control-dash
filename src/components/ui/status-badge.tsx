import { cn } from "@/lib/utils";

type Status =
  | "live"
  | "upcoming"
  | "ended"
  | "accepted"
  | "pending"
  | "wrong-answer"
  | "tle"
  | "runtime-error"
  | "online"
  | "offline"
  | "idle"
  | "frozen";

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const styles: Record<Status, string> = {
  live: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",

  upcoming:
    "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",

  ended:
    "bg-zinc-500/15 text-zinc-300 border border-zinc-500/30",

  accepted:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",

  pending:
    "bg-slate-500/15 text-slate-300 border border-slate-500/30",

  "wrong-answer":
    "bg-red-500/15 text-red-400 border border-red-500/30",

  tle:
    "bg-amber-500/15 text-amber-400 border border-amber-500/30",

  "runtime-error":
    "bg-orange-500/15 text-orange-400 border border-orange-500/30",

  online:
    "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",

  offline:
    "bg-slate-500/15 text-slate-300 border border-slate-500/30",

  idle:
    "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",

  frozen:
    "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
};

const labels: Record<Status, string> = {
  live: "LIVE",
  upcoming: "UPCOMING",
  ended: "ENDED",
  accepted: "Accepted",
  pending: "Pending",
  "wrong-answer": "Wrong Answer",
  tle: "Time Limit Exceeded",
  "runtime-error": "Runtime Error",
  online: "Online",
  offline: "Offline",
  idle: "Idle",
  frozen: "Frozen",
};

export function StatusBadge({
  status,
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
        styles[status],
        className
      )}
    >
      {labels[status]}
    </span>
  );
}