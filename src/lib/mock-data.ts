// Mock data for CodeChef Control
// Per-contest deterministic datasets keyed by contest id.

export type ContestStatus = "live" | "upcoming" | "ended";
export type ContestType = "ICPC" | "Starters" | "CookOff" | "SnackDown" | "Long" | "Lunchtime" | "Practice";

export interface Contest {
  id: string;
  name: string;
  shortName: string;
  type: ContestType;
  status: ContestStatus;
  start: string;
  end: string;
  participants: number;
  problems: number;
  progress: number; // 0-100
  color: string;
}

export const CONTESTS: Contest[] = [
  {
    id: "icpc-regional-finals",
    name: "ICPC Regional Finals 2026",
    shortName: "ICPC Regional",
    type: "ICPC",
    status: "live",
   start: "2026-06-27T09:00:00Z",
end: "2026-07-10T14:00:00Z", // Ends in 3 hours
    participants: 2148,
    problems: 12,
    progress: 62,
    color: "#1F7D53",
  },
  {
    id: "codechef-starters-198",
    name: "CodeChef Starters 198",
    shortName: "Starters 198",
    type: "Starters",
    status: "upcoming",
    start: "2026-06-28T14:30:00Z",
    end: "2026-06-28T17:00:00Z",
    participants: 18540,
    problems: 8,
    progress: 0,
    color: "#34D399",
  },
  {
    id: "june-cookoff",
    name: "June CookOff 2026",
    shortName: "CookOff",
    type: "CookOff",
    status: "upcoming",
    start: "2026-06-30T15:00:00Z",
    end: "2026-06-30T17:30:00Z",
    participants: 12380,
    problems: 6,
    progress: 0,
    color: "#FACC15",
  },
  {
    id: "snackdown-finals",
    name: "SnackDown 2026 Finals",
    shortName: "SnackDown",
    type: "SnackDown",
    status: "ended",
    start: "2026-06-12T09:00:00Z",
    end: "2026-06-12T14:00:00Z",
    participants: 3204,
    problems: 10,
    progress: 100,
    color: "#C9D4C5",
  },
  {
    id: "long-challenge-june",
    name: "Long Challenge — June",
    shortName: "Long Challenge",
    type: "Long",
    status: "ended",
    start: "2026-06-01T00:00:00Z",
    end: "2026-06-10T23:59:00Z",
    participants: 27410,
    problems: 14,
    progress: 100,
    color: "#C9D4C5",
  },
  {
    id: "lunchtime-june",
    name: "Lunchtime — June",
    shortName: "Lunchtime",
    type: "Lunchtime",
    status: "ended",
    start: "2026-06-20T13:30:00Z",
    end: "2026-06-20T16:30:00Z",
    participants: 9210,
    problems: 5,
    progress: 100,
    color: "#C9D4C5",
  },
  {
    id: "weekly-practice-26",
    name: "Weekly Practice #26",
    shortName: "Weekly Practice",
    type: "Practice",
    status: "upcoming",
    start: "2026-07-02T18:00:00Z",
    end: "2026-07-02T20:00:00Z",
    participants: 4820,
    problems: 4,
    progress: 0,
    color: "#1F7D53",
  },
];

// Deterministic pseudo-random per contest
function hashStr(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function rng(seed: number) {
  let s = seed || 1;
  return () => {
    s = Math.imul(48271, s) | 0 % 2147483647;
    return ((s >>> 0) % 100000) / 100000;
  };
}

const FIRST = ["Aarav", "Riya", "Ishaan", "Ananya", "Vihaan", "Saanvi", "Kabir", "Diya", "Arjun", "Myra", "Reyansh", "Anika", "Aditya", "Avani", "Krish", "Pari", "Rohan", "Tara", "Yash", "Zara", "Liu", "Wei", "Hiro", "Sakura", "Mateo", "Sofia"];
const LAST = ["Sharma", "Verma", "Patel", "Iyer", "Khan", "Singh", "Reddy", "Mehta", "Bose", "Joshi", "Kapoor", "Nair", "Rao", "Das", "Gupta", "Chen", "Tanaka", "Garcia", "Müller", "Park"];
const INSTS = ["IIT Bombay", "IIT Delhi", "IIIT Hyderabad", "BITS Pilani", "NIT Trichy", "MIT", "Stanford", "ETH Zürich", "Tsinghua", "Univ. of Tokyo", "Seoul National", "TU München", "NTU Singapore", "DTU"];
const COUNTRIES = ["IN", "US", "CN", "JP", "KR", "DE", "SG", "RU", "BR", "GB"];
const LANGS = ["C++17", "C++20", "Python 3", "Java 17", "Go", "Rust", "Kotlin"];
const VERDICTS = ["Accepted", "Wrong Answer", "Time Limit Exceeded", "Runtime Error", "Running", "Pending"] as const;
const TAGS = ["dp", "graphs", "math", "greedy", "strings", "data-structures", "geometry", "number-theory", "trees", "bitmask", "two-pointers", "binary-search"];

export interface Participant {
  id: string;
  handle: string;
  name: string;
  institution: string;
  country: string;
  rank: number;
  prevRank: number;
  solved: number;
  penalty: number;
  status: "online" | "idle" | "offline";
  avatarSeed: string;
}

export interface Problem {
  id: string;
  code: string;
  name: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  acceptance: number;
  solved: number;
  timeLimit: string;
  memoryLimit: string;
  tags: string[];
  status: "open" | "frozen" | "draft";
}

export interface Submission {
  id: string;
  participant: string;
  participantHandle: string;
  problemCode: string;
  problemName: string;
  language: string;
  verdict: (typeof VERDICTS)[number];
  time: string; // exec time
  memory: string;
  submittedAt: string; // relative
  submittedAtAbs: Date;
}

export interface OpsEvent {
  id: string;
  ts: string;
  kind: "submission" | "system" | "judge" | "rejudge" | "admin" | "freeze";
  message: string;
  meta?: string;
}

export interface ContestDataset {
  participants: Participant[];
  problems: Problem[];
  submissions: Submission[];
  ops: OpsEvent[];
  stats: {
    submissionsTotal: number;
    accepted: number;
    judgeQueue: number;
    workersOnline: number;
    workersTotal: number;
    participantsOnline: number;
    freeze: boolean;
    submissionRatePerMin: number;
  };
  trend: { t: string; submissions: number; accepted: number }[];
  verdictDist: { name: string; value: number }[];
  langDist: { name: string; value: number }[];
  solveRate: { name: string; rate: number }[];
}

function pad(n: number, w = 2) { return String(n).padStart(w, "0"); }

function buildDataset(contest: Contest): ContestDataset {
  const r = rng(hashStr(contest.id));
  const pCount = Math.min(120, Math.max(40, Math.floor(contest.participants / 30)));
  const participants: Participant[] = Array.from({ length: pCount }, (_, i) => {
    const fn = FIRST[Math.floor(r() * FIRST.length)];
    const ln = LAST[Math.floor(r() * LAST.length)];
    const solved = Math.floor(r() * (contest.problems + 1));
    return {
      id: `p-${contest.id}-${i}`,
      handle: `${fn.toLowerCase()}_${Math.floor(r() * 9999)}`,
      name: `${fn} ${ln}`,
      institution: INSTS[Math.floor(r() * INSTS.length)],
      country: COUNTRIES[Math.floor(r() * COUNTRIES.length)],
      rank: i + 1,
      prevRank: i + 1 + Math.floor((r() - 0.5) * 6),
      solved,
      penalty: Math.floor(r() * 800) + solved * 20,
      status: (r() > 0.6 ? "online" : r() > 0.3 ? "idle" : "offline") as Participant["status"],
      avatarSeed: `${fn}${ln}${i}`,
    };
  }).sort((a, b) => b.solved - a.solved || a.penalty - b.penalty).map((p, i) => ({ ...p, rank: i + 1 }));

  const probNames = [
    ["CHEF", "Chef and the Lattice"],
    ["XORSEQ", "XOR Subsequences"],
    ["TREEPATH", "Heaviest Tree Path"],
    ["MODGAME", "Modulo Game"],
    ["CONVEX", "Convex Hull Trick"],
    ["STRINGZ", "String Compression"],
    ["FLOWMAX", "Maximum Flow on Grid"],
    ["DPHARD", "Dynamic Partition"],
    ["BITROT", "Bit Rotations"],
    ["GEOM", "Polygon Intersections"],
    ["SEGTREE", "Segment Range Queries"],
    ["NUMTH", "Prime Factor Sum"],
    ["GRAPHCC", "Graph Components"],
    ["DIVCONQ", "Divide and Conquer"],
  ];
  const problems: Problem[] = Array.from({ length: contest.problems }, (_, i) => {
    const [code, name] = probNames[i % probNames.length];
    const diffIdx = Math.min(3, Math.floor(r() * 4));
    return {
      id: `prob-${contest.id}-${i}`,
      code: code + (i + 1),
      name,
      difficulty: (["Easy", "Medium", "Hard", "Insane"] as const)[diffIdx],
      acceptance: Math.floor(15 + r() * 70),
      solved: Math.floor(r() * pCount),
      timeLimit: `${(1 + Math.floor(r() * 4))}s`,
      memoryLimit: `${256 * (1 + Math.floor(r() * 4))} MB`,
      tags: Array.from(new Set([TAGS[Math.floor(r() * TAGS.length)], TAGS[Math.floor(r() * TAGS.length)], TAGS[Math.floor(r() * TAGS.length)]])),
      status: r() > 0.92 ? "frozen" : "open",
    };
  });

  const subCount = 60;
  const submissions: Submission[] = Array.from({ length: subCount }, (_, i) => {
    const p = participants[Math.floor(r() * participants.length)];
    const pr = problems[Math.floor(r() * problems.length)];
    const v = VERDICTS[Math.floor(r() * VERDICTS.length)];
    const ago = Math.floor(r() * 3600);
    const m = Math.floor(ago / 60);
    const s = ago % 60;
    return {
      id: `sub-${contest.id}-${i}`,
      participant: p.name,
      participantHandle: p.handle,
      problemCode: pr.code,
      problemName: pr.name,
      language: LANGS[Math.floor(r() * LANGS.length)],
      verdict: v,
      time: `${(r() * 1.8).toFixed(2)}s`,
      memory: `${Math.floor(20 + r() * 200)} MB`,
      submittedAt: ago < 60 ? `${ago}s ago` : `${m}m ${pad(s)}s ago`,
      submittedAtAbs: new Date(Date.now() - ago * 1000),
    };
  }).sort((a, b) => b.submittedAtAbs.getTime() - a.submittedAtAbs.getTime());

  const ops: OpsEvent[] = Array.from({ length: 24 }, (_, i) => {
    const kinds: OpsEvent["kind"][] = ["submission", "system", "judge", "rejudge", "admin", "freeze"];
    const k = kinds[Math.floor(r() * kinds.length)];
    const minutes = i * 2 + Math.floor(r() * 2);
    const messages: Record<OpsEvent["kind"], string> = {
      submission: `${participants[Math.floor(r() * participants.length)].handle} submitted ${problems[Math.floor(r() * problems.length)].code}`,
      system: `Worker node ${Math.floor(r() * 24)} rebalanced`,
      judge: `Judge cluster scaled to ${8 + Math.floor(r() * 8)} workers`,
      rejudge: `${problems[Math.floor(r() * problems.length)].code} rejudged — 14 verdicts updated`,
      admin: `Admin updated time limit on ${problems[Math.floor(r() * problems.length)].code}`,
      freeze: r() > 0.5 ? "Leaderboard freeze enabled" : "Leaderboard freeze disabled",
    };
    return {
      id: `ev-${contest.id}-${i}`,
      ts: `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)} ago`,
      kind: k,
      message: messages[k],
    };
  });

  const trend = Array.from({ length: 24 }, (_, i) => {
    const base = 40 + Math.sin(i / 3) * 30 + r() * 40;
    return {
      t: `${pad(i)}:00`,
      submissions: Math.max(0, Math.round(base * (contest.status === "live" ? 1.6 : 0.6))),
      accepted: Math.max(0, Math.round(base * 0.42 * (contest.status === "live" ? 1.4 : 0.5))),
    };
  });

  const verdictDist = [
    { name: "Accepted", value: 42 + Math.floor(r() * 20) },
    { name: "Wrong Answer", value: 22 + Math.floor(r() * 15) },
    { name: "TLE", value: 12 + Math.floor(r() * 8) },
    { name: "Runtime Error", value: 6 + Math.floor(r() * 6) },
    { name: "Pending", value: 4 + Math.floor(r() * 4) },
  ];
  const langDist = LANGS.map((l) => ({ name: l, value: 5 + Math.floor(r() * 60) }));
  const solveRate = problems.map((p) => ({ name: p.code, rate: p.acceptance }));

  return {
    participants,
    problems,
    submissions,
    ops,
    stats: {
    submissionsTotal:
  contest.status === "live"
    ? 4200 + Math.floor(r() * 8000)
    : contest.status === "upcoming"
    ? 0
    : 9500 + Math.floor(r() * 5000),
      accepted:
  contest.status === "live"
    ? 1600 + Math.floor(r() * 3000)
    : contest.status === "upcoming"
    ? 0
    : 6000 + Math.floor(r() * 3000),
      judgeQueue: contest.status === "live" ? 8 + Math.floor(r() * 60) : 0,
workersOnline:
  contest.status === "live"
    ? 20 + Math.floor(r() * 5)
    : contest.status === "upcoming"
    ? 6 + Math.floor(r() * 4)
    : 0,

workersTotal:24,
      participantsOnline:
  contest.status === "live"
    ? Math.floor(contest.participants * 0.42)
    : contest.status === "upcoming"
    ? Math.floor(contest.participants * 0.05)
    : 0,
      freeze: false,
      submissionRatePerMin: contest.status === "live" ? 80 + Math.floor(r() * 220) : 0,
    },
    trend,
    verdictDist,
    langDist,
    solveRate,
  };
}

const cache = new Map<string, ContestDataset>();
export function getDataset(contestId: string): ContestDataset {
  if (!cache.has(contestId)) {
    const c = CONTESTS.find((c) => c.id === contestId)!;
    cache.set(contestId, buildDataset(c));
  }
  return cache.get(contestId)!;
}
