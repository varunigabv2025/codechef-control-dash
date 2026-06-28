import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";
import { Input } from "@/components/ui/input";
import { Search, RotateCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { VerdictBadge } from "./index";
import { toast } from "sonner";

export const Route = createFileRoute("/submissions")({
  head: () => ({ meta: [{ title: "Submissions — CodeChef Control" }] }),
  component: SubmissionsPage,
});

function SubmissionsPage() {
  const { data } = useContest();
  const [q, setQ] = useState("");
  const [prob, setProb] = useState("all");
  const [lang, setLang] = useState("all");
  const [verdict, setVerdict] = useState("all");

  const filtered = useMemo(() => data.submissions.filter(
    (s) =>
      (q === "" || s.participantHandle.includes(q.toLowerCase()) || s.problemCode.toLowerCase().includes(q.toLowerCase())) &&
      (prob === "all" || s.problemCode === prob) &&
      (lang === "all" || s.language === lang) &&
      (verdict === "all" || s.verdict === verdict),
  ), [data, q, prob, lang, verdict]);

  const problems = useMemo(() => Array.from(new Set(data.submissions.map((s) => s.problemCode))).sort(), [data]);
  const langs = useMemo(() => Array.from(new Set(data.submissions.map((s) => s.language))).sort(), [data]);
  const verdicts = useMemo(() => Array.from(new Set(data.submissions.map((s) => s.verdict))), [data]);

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Judge"
        title="Submissions"
        description="Live monitoring of every submission feeding into the contest judge. Rejudge updates leaderboard instantly."
        visual="submissions"
      />

      <div className="glass-card overflow-hidden">
        <div className="flex flex-wrap items-center gap-3 border-b border-border/60 p-3">
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by handle or problem…" className="h-9 pl-8" />
          </div>
          <Select value={prob} onValueChange={setProb}>
            <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder="Problem" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All problems</SelectItem>{problems.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={lang} onValueChange={setLang}>
            <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder="Language" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All languages</SelectItem>{langs.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={verdict} onValueChange={setVerdict}>
            <SelectTrigger className="h-9 w-[160px]"><SelectValue placeholder="Verdict" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All verdicts</SelectItem>{verdicts.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}</SelectContent>
          </Select>
          <div className="ml-auto text-xs text-muted-foreground">{filtered.length} submissions</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-sm">
            <thead className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border/60">
                <th className="px-4 py-3 font-medium">Participant</th>
                <th className="px-4 py-3 font-medium">Problem</th>
                <th className="px-4 py-3 font-medium">Language</th>
                <th className="px-4 py-3 font-medium">Verdict</th>
                <th className="px-4 py-3 text-right font-medium">Time</th>
                <th className="px-4 py-3 text-right font-medium">Memory</th>
                <th className="px-4 py-3 font-medium">Submitted</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-foreground/3">
                  <td className="px-4 py-3">
                    <div className="text-[13px] font-medium">{s.participant}</div>
                    <div className="text-[11px] text-muted-foreground">@{s.participantHandle}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-mono text-xs">{s.problemCode}</div>
                    <div className="truncate text-[11px] text-muted-foreground">{s.problemName}</div>
                  </td>
                  <td className="px-4 py-3 font-mono text-[12px] text-muted-foreground">{s.language}</td>
                  <td className="px-4 py-3"><VerdictBadge verdict={s.verdict} /></td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[12px]">{s.time}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-[12px] text-muted-foreground">{s.memory}</td>
                  <td className="px-4 py-3 text-[12px] text-muted-foreground">{s.submittedAt}</td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                      onClick={() => toast.success("Rejudge queued", { description: `${s.problemCode} for @${s.participantHandle}` })}
                    >
                      <RotateCw className="h-3 w-3" /> Rejudge
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
