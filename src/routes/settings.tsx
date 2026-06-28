import { createFileRoute } from "@tanstack/react-router";
import { useContest } from "@/lib/contest-store";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — CodeChef Control" }] }),
  component: SettingsPage,
});
function SettingsPage() {
  const { active, freeze, setFreeze } = useContest();

  const defaults = {
    contestName: active.name,
    penalty: 20,
    scoring: "icpc",
    judgeQueue: true,
    workerOffline: true,
    spikeDetection: false,
    reducedMotion: false,
    compactTables: false,
    freeze: freeze,

  };

  const [contestName, setContestName] = useState(defaults.contestName);
  const [penalty, setPenalty] = useState(defaults.penalty);
  const [scoring, setScoring] = useState(defaults.scoring);

  const [judgeQueue, setJudgeQueue] = useState(defaults.judgeQueue);
  const [workerOffline, setWorkerOffline] = useState(defaults.workerOffline);
  const [spikeDetection, setSpikeDetection] = useState(defaults.spikeDetection);

  const [reducedMotion, setReducedMotion] = useState(defaults.reducedMotion);
  const [compactTables, setCompactTables] = useState(defaults.compactTables);

  const [dirty, setDirty] = useState(false);

  const saveSettings = () => {
    if (penalty < 0 || penalty > 300) {
      toast.error("Penalty must be between 0 and 300.");
      return;
    }

    toast.success("Settings saved successfully.");
    setDirty(false);
  };

  const resetSettings = () => {
    setContestName(defaults.contestName);
    setPenalty(defaults.penalty);
    setScoring(defaults.scoring);

    setJudgeQueue(defaults.judgeQueue);
    setWorkerOffline(defaults.workerOffline);
    setSpikeDetection(defaults.spikeDetection);

    setReducedMotion(defaults.reducedMotion);
    setCompactTables(defaults.compactTables);

    setFreeze(defaults.freeze);

    setDirty(false);

    toast.success("Settings restored to default.");
  };
  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Workspace</div>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 max-w-xl text-[14px] text-muted-foreground">
          Configure the contest environment, notifications and operator preferences.
        </p>
      </div>

      <Section title="Contest configuration" desc={`Applies to ${active.name}.`}>
        <Row label="Contest name" desc="Public display name.">
          <Input
  value={contestName}
  onChange={(e) => {
    setContestName(e.target.value);
    setDirty(true);
  }}
  className="w-full sm:w-80"
/>
        </Row>
        <Row label="Penalty per wrong submission" desc="Minutes added per WA.">
         <Input
  type="number"
  value={penalty}
  onChange={(e) => {
    setPenalty(Number(e.target.value));
    setDirty(true);
  }}
  className="w-32"
/>
        </Row>
        <Row label="Scoring mode" desc="How rank is computed.">
          <Select
  value={scoring}
  onValueChange={(value) => {
    setScoring(value);
    setDirty(true);
  }}
>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="icpc">ICPC style</SelectItem>
              <SelectItem value="ioi">IOI style</SelectItem>
              <SelectItem value="long">Long challenge</SelectItem>
            </SelectContent>
          </Select>
        </Row>
        <Row label="Freeze leaderboard" desc="Hide live standings near the end.">
          <Switch
  checked={freeze}
  onCheckedChange={(checked) => {
    setFreeze(checked);
    setDirty(true);

    toast.success(
      checked
        ? "Leaderboard freeze enabled."
        : "Leaderboard freeze disabled."
    );
  }}
/>
        </Row>
      </Section>

      <Section title="Notifications" desc="What pings the on-call operator.">
        <Row label="Judge queue backpressure" desc="Alert when queue exceeds threshold."><Switch
  checked={judgeQueue}
  onCheckedChange={(checked) => {
    setJudgeQueue(checked);
    setDirty(true);

    toast.success(
      checked
        ? "Judge Queue Alerts Enabled"
        : "Judge Queue Alerts Disabled"
    );
  }}
/></Row>
        <Row label="Worker offline" desc="Slack the SRE channel."><Switch
  checked={workerOffline}
  onCheckedChange={(checked) => {
    setWorkerOffline(checked);
    setDirty(true);

    toast.success(
      checked
        ? "Worker Offline Alerts Enabled"
        : "Worker Offline Alerts Disabled"
    );
  }}
/></Row>
        <Row label="Spike detection" desc="Anomalies in submission rate."><Switch
  checked={spikeDetection}
  onCheckedChange={(checked) => {
    setSpikeDetection(checked);
    setDirty(true);

    toast.success(
      checked
        ? "Spike Detection Enabled"
        : "Spike Detection Disabled"
    );
  }}
/></Row>
      </Section>

      <Section title="Preferences" desc="Display and motion.">
        <Row label="Reduced motion" desc="Minimize transitions."><Switch
  checked={reducedMotion}
  onCheckedChange={(checked) => {
    setReducedMotion(checked);
    setDirty(true);
  }}
/></Row>
        <Row label="Compact tables" desc="Denser rows in monitoring views."><Switch
  checked={compactTables}
  onCheckedChange={(checked) => {
    setCompactTables(checked);
    setDirty(true);
  }}
/></Row>
      </Section>
      {dirty && (
  <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-yellow-500">
    ⚠ You have unsaved changes.
  </div>
)}

     <div className="sticky bottom-5 flex justify-end gap-3">

  <Button
    variant="outline"
    onClick={resetSettings}
  >
    Reset
  </Button>

  <Button
    disabled={!dirty}
    onClick={saveSettings}
    className="bg-primary text-primary-foreground hover:bg-primary/90"
  >
    Save Changes
  </Button>

</div>
    </div>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <section className="glass-card p-5">
      <div className="border-b border-border/60 pb-4">
        <div className="text-base font-medium">{title}</div>
        <div className="text-[12px] text-muted-foreground">{desc}</div>
      </div>
      <div className="divide-y divide-border/60">{children}</div>
    </section>
  );
}

function Row({ label, desc, children }: { label: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 items-center gap-4 py-4 sm:grid-cols-[1fr_auto]">
      <div className="min-w-0">
        <Label className="text-[13px]">{label}</Label>
        <div className="text-[12px] text-muted-foreground">{desc}</div>
      </div>
      <div>{children}</div>
    </div>
  );
}
