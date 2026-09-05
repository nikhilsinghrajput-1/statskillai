export const rankTiers = [
  { name: "Trail Starter", at: 0 },
  { name: "Trail Explorer", at: 1000 },
  { name: "Trail Ranger", at: 4000 },
  { name: "Statistical Strategist", at: 10000 },
  { name: "Capacity Champion", at: 20000 },
  { name: "System Mentor", at: 35000 },
] as const;

export function rankFor(points: number) {
  let index = 0;
  for (let i = 0; i < rankTiers.length; i += 1) {
    if (points >= rankTiers[i]!.at) index = i;
  }
  const current = rankTiers[index]!;
  const next = rankTiers[index + 1] ?? null;
  const nextAt = next?.at ?? current.at;
  const toNext = next ? Math.max(next.at - points, 0) : 0;
  const span = next ? next.at - current.at : 1;
  const pct = next ? Math.min(Math.round(((points - current.at) / span) * 100), 100) : 100;
  return { rank: current.name, next: next?.name ?? null, nextAt, toNext, pct };
}
