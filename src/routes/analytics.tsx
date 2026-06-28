import { createFileRoute } from "@tanstack/react-router";
import { useContest } from "@/lib/contest-store";
import { PageHeader } from "./contests";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart,
  Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Analytics — CodeChef Control" }] }),
  component: AnalyticsPage,
});

const COLORS = ["#34D399", "#EF4444", "#FACC15", "#1F7D53", "#C9D4C5"];

function AnalyticsPage() {
  const { data, active } = useContest();
  const growth = data.trend.map((t, i) => ({ t: t.t, participants: 200 + i * 40 + (i % 3) * 25 }));

  return (
    <div className="mx-auto w-full max-w-[1480px] space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <PageHeader
        eyebrow="Insights"
        title="Analytics"
        description={`Aggregate behavior across ${active.shortName}. Trend, verdicts, languages and per-problem solve rates.`}
        visual="analytics"
      />

      <section className="grid gap-4 lg:grid-cols-3">
        <Card title="Submission trend" subtitle="Throughput over the contest window" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={data.trend}>
              <defs>
                <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeOpacity={0.06} vertical={false} />
              <XAxis dataKey="t" tickLine={false} axisLine={false} fontSize={11} stroke="#9aa89a" interval={3} />
              <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="#9aa89a" />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="submissions" stroke="var(--color-primary)" fill="url(#a1)" strokeWidth={2} />
              <Area type="monotone" dataKey="accepted" stroke="var(--color-success)" fillOpacity={0.15} fill="var(--color-success)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Verdict distribution" subtitle="All judgements in this contest">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={data.verdictDist} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                {data.verdictDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card title="Language distribution" subtitle="Submissions by language">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.langDist}>
              <CartesianGrid strokeOpacity={0.06} vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" />
              <YAxis tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Problem solve rate" subtitle="Per-problem acceptance">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data.solveRate} layout="vertical">
              <CartesianGrid strokeOpacity={0.06} horizontal={false} />
              <XAxis type="number" tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" />
              <YAxis dataKey="name" type="category" tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" width={70} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="rate" fill="var(--color-success)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Participant growth" subtitle="Active over time">
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={growth}>
              <CartesianGrid strokeOpacity={0.06} vertical={false} />
              <XAxis dataKey="t" tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" interval={3} />
              <YAxis tickLine={false} axisLine={false} fontSize={10} stroke="#9aa89a" />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="participants" stroke="var(--color-primary)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </section>
    </div>
  );
}

const tooltipStyle = {
  background: "var(--color-popover)",
  border: "1px solid var(--color-border)",
  borderRadius: 8,
  fontSize: 12,
};

function Card({ title, subtitle, children, className }: { title: string; subtitle: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass-card p-5 ${className ?? ""}`}>
      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{subtitle}</div>
      <div className="mt-0.5 text-base font-medium">{title}</div>
      <div className="mt-4">{children}</div>
    </div>
  );
}
