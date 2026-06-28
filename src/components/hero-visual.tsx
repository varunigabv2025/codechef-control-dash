import { cn } from "@/lib/utils";

interface Props {
  variant: "overview" | "contests" | "participants" | "problems" | "submissions" | "leaderboard" | "operations" | "analytics";
  className?: string;
}

// Abstract right-side visuals. No people, no stock photos. Pure SVG.
export function HeroVisual({ variant, className }: Props) {
  return (
    <div
      className={cn(
        "relative h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-[color-mix(in_oklab,var(--color-surface-2)_65%,transparent)] to-background grid-bg",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,color-mix(in_oklab,var(--color-primary)_22%,transparent),transparent_55%)]" />
      <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full">
        {variant === "overview" && <Network />}
        {variant === "contests" && <CalendarTimeline />}
        {variant === "participants" && <Workspace />}
        {variant === "problems" && <Algorithm />}
        {variant === "submissions" && <Compile />}
        {variant === "leaderboard" && <RankBars />}
        {variant === "operations" && <Server />}
        {variant === "analytics" && <DataViz />}
      </svg>
    </div>
  );
}

const stroke = "color-mix(in oklab, var(--color-foreground) 18%, transparent)";
const accent = "var(--color-primary)";
const success = "var(--color-success)";

function Network() {
  const nodes = Array.from({ length: 14 }, (_, i) => ({
    x: 40 + (i % 5) * 75 + ((i * 7) % 30),
    y: 40 + Math.floor(i / 5) * 80 + ((i * 11) % 18),
  }));
  return (
    <g>
      {nodes.map((a, i) =>
        nodes.slice(i + 1).map((b, j) =>
          (i + j) % 3 === 0 ? (
            <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={stroke} strokeWidth={0.6} />
          ) : null,
        ),
      )}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={i % 4 === 0 ? 5 : 3} fill={i % 4 === 0 ? accent : "rgba(255,255,255,0.55)"} />
          {i % 4 === 0 && (
            <circle cx={n.x} cy={n.y} r={10} fill="none" stroke={accent} strokeOpacity={0.4}>
              <animate attributeName="r" values="6;16;6" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="2.6s" repeatCount="indefinite" />
            </circle>
          )}
        </g>
      ))}
    </g>
  );
}

function CalendarTimeline() {
  return (
    <g>
      {Array.from({ length: 5 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={30 + c * 48}
            y={30 + r * 40}
            width={40}
            height={32}
            rx={6}
            fill={(r * 7 + c) % 6 === 0 ? accent : "color-mix(in oklab, var(--color-foreground) 6%, transparent)"}
            stroke={stroke}
            strokeWidth={0.6}
            opacity={(r * 7 + c) % 6 === 0 ? 0.9 : 0.5}
          />
        )),
      )}
      <line x1={30} y1={235} x2={370} y2={235} stroke={stroke} />
      {[60, 150, 240, 320].map((x, i) => (
        <circle key={i} cx={x} cy={235} r={4} fill={i === 1 ? success : accent} />
      ))}
    </g>
  );
}

function Workspace() {
  return (
    <g>
      <rect x={30} y={30} width={340} height={200} rx={12} fill="color-mix(in oklab, var(--color-foreground) 4%, transparent)" stroke={stroke} />
      <rect x={30} y={30} width={340} height={26} rx={12} fill="color-mix(in oklab, var(--color-foreground) 6%, transparent)" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={48 + i * 14} cy={43} r={4} fill={i === 0 ? "#ef4444" : i === 1 ? "#facc15" : "#34d399"} opacity={0.7} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <rect
          key={i}
          x={50}
          y={75 + i * 16}
          width={120 + ((i * 31) % 180)}
          height={6}
          rx={3}
          fill={i % 4 === 0 ? accent : "color-mix(in oklab, var(--color-foreground) 18%, transparent)"}
          opacity={i % 4 === 0 ? 0.9 : 0.5}
        />
      ))}
    </g>
  );
}

function Algorithm() {
  const levels = [1, 2, 4, 8];
  return (
    <g>
      {levels.map((count, l) =>
        Array.from({ length: count }, (_, i) => {
          const x = 200 + (i - (count - 1) / 2) * (260 / count);
          const y = 40 + l * 55;
          return (
            <g key={`${l}-${i}`}>
              {l > 0 && (
                <line
                  x1={x}
                  y1={y}
                  x2={200 + (Math.floor(i / 2) - (levels[l - 1] - 1) / 2) * (260 / levels[l - 1])}
                  y2={40 + (l - 1) * 55}
                  stroke={stroke}
                />
              )}
              <circle cx={x} cy={y} r={l === 3 ? 5 : 8} fill={l === 0 ? accent : "color-mix(in oklab, var(--color-foreground) 10%, transparent)"} stroke={stroke} />
            </g>
          );
        }),
      )}
    </g>
  );
}

function Compile() {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={30} y={28 + i * 17} width={14} height={10} rx={2} fill="color-mix(in oklab, var(--color-foreground) 15%, transparent)" />
          <rect
            x={52}
            y={28 + i * 17}
            width={80 + ((i * 37) % 240)}
            height={10}
            rx={2}
            fill={i % 5 === 0 ? success : i % 7 === 0 ? "#facc15" : "color-mix(in oklab, var(--color-foreground) 18%, transparent)"}
            opacity={0.7}
          />
        </g>
      ))}
    </g>
  );
}

function RankBars() {
  const bars = [70, 90, 60, 50, 80, 40, 65, 55, 75, 45, 30, 35];
  return (
    <g>
      {bars.map((h, i) => (
        <g key={i}>
          <rect x={30 + i * 30} y={220 - h * 1.6} width={20} height={h * 1.6} rx={4} fill={i === 1 ? accent : "color-mix(in oklab, var(--color-foreground) 15%, transparent)"} />
          <rect x={30 + i * 30} y={220 - h * 1.6 - 4} width={20} height={2} rx={1} fill={success} opacity={0.7} />
        </g>
      ))}
      <line x1={20} y1={220} x2={380} y2={220} stroke={stroke} />
    </g>
  );
}

function Server() {
  return (
    <g>
      {Array.from({ length: 4 }, (_, r) => (
        <g key={r}>
          <rect x={40} y={30 + r * 50} width={320} height={40} rx={6} fill="color-mix(in oklab, var(--color-foreground) 5%, transparent)" stroke={stroke} />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={60 + i * 22} cy={50 + r * 50} r={3} fill={(r * 14 + i) % 5 === 0 ? success : (r * 14 + i) % 7 === 0 ? "#facc15" : accent} opacity={0.85} />
          ))}
        </g>
      ))}
    </g>
  );
}

function DataViz() {
  const path = Array.from({ length: 40 }, (_, i) => {
    const x = 20 + i * 9;
    const y = 160 - Math.sin(i / 3) * 50 - (i % 6) * 4;
    return `${i === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
  return (
    <g>
      <path d={`${path} L 380 240 L 20 240 Z`} fill={accent} fillOpacity={0.18} />
      <path d={path} fill="none" stroke={accent} strokeWidth={1.5} />
      {Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={20} y1={50 + i * 35} x2={380} y2={50 + i * 35} stroke={stroke} strokeWidth={0.4} />
      ))}
    </g>
  );
}
