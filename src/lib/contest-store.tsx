import {
  createContext,
  useContext,
  useMemo,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import {
  CONTESTS,
  getDataset,
  type Contest,
  type ContestDataset,
} from "./mock-data";

interface Ctx {
  contests: Contest[];
  active: Contest;
  setActiveId: (id: string) => void;
  data: ContestDataset;
 freeze: boolean;
setFreeze: (v: boolean) => void;

paused: boolean;
setPaused: (v: boolean) => void;
}

const ContestCtx = createContext<Ctx | null>(null);

export function ContestProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeId, setActiveId] = useState(CONTESTS[0].id);
  const [freeze, setFreeze] = useState(false);
const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  const active = useMemo(
    () =>
      CONTESTS.find((c) => c.id === activeId) ?? CONTESTS[0],
    [activeId]
  );

  useEffect(() => {
  if (active.status !== "live") return;

  if (freeze || paused) return;

  const interval = setInterval(() => {
    setTick((t) => t + 1);
  }, 3000);

  return () => clearInterval(interval);
}, [active.status, freeze, paused]);

  const data = useMemo(() => {
    const d = getDataset(active.id);
    const participants = [...d.participants];

if (active.status === "live" && !freeze && !paused && tick > 0) {

  const winner = participants[0];

  const middle = [...participants.slice(1, 6)];

  middle.sort(() => Math.random() - 0.5);

  participants.splice(
    0,
    participants.length,
    winner,
    ...middle,
    ...participants.slice(6)
  );

  participants.forEach((p, index) => {
    p.prevRank = p.rank;
    p.rank = index + 1;
  });
}
    if (active.status !== "live") {
      return {
  ...d,

  participants,

  stats: {
          ...d.stats,
          freeze,
        },
      };
    }

    return {
  ...d,

  participants,

  stats: {
    ...d.stats,

    freeze,

    judgeQueue: Math.max(
      0,
      d.stats.judgeQueue + Math.floor(Math.random() * 7) - 3
    ),

    participantsOnline: Math.max(
      0,
      d.stats.participantsOnline +
        Math.floor(Math.random() * 9) -
        4
    ),

    submissionRatePerMin: Math.max(
      0,
      d.stats.submissionRatePerMin +
        Math.floor(Math.random() * 15) -
        7
    ),

    workersOnline: Math.min(
      d.stats.workersTotal,
      Math.max(
        18,
        d.stats.workersOnline +
          Math.floor(Math.random() * 3) -
          1
      )
    ),

    submissionsTotal:
      d.stats.submissionsTotal +
      tick * (5 + Math.floor(Math.random() * 5)),

    accepted:
      d.stats.accepted +
      tick * (2 + Math.floor(Math.random() * 3)),
  },
};
  }, [active.id, freeze, paused, tick]);

  return (
    <ContestCtx.Provider
 value={{
  contests: CONTESTS,
  active,
  setActiveId,
  data,
  freeze,
  setFreeze,
  paused,
  setPaused,
}}
>
      {children}
    </ContestCtx.Provider>
  );
}

export function useContest() {
  const ctx = useContext(ContestCtx);

  if (!ctx) {
    throw new Error(
      "useContest must be inside ContestProvider"
    );
  }

  return ctx;
}