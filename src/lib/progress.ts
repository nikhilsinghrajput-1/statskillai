import { useMemo } from "react";
import { trails, type Trail } from "@/data/trails";
import { useUnitProgress } from "@/lib/learner";

export const trailUnitIds = (t: Trail) => t.modules.flatMap((m) => m.units.map((u) => u.id));

/** Percentage of each trail this learner has actually completed, from saved progress. */
export function useTrailProgress() {
  const { data: rows = [] } = useUnitProgress();

  return useMemo(() => {
    const done = new Set(rows.map((r) => r.unit_id));
    const map = new Map<string, number>();
    for (const t of trails) {
      const ids = trailUnitIds(t);
      const completed = ids.filter((id) => done.has(id)).length;
      map.set(t.id, ids.length ? Math.round((completed / ids.length) * 100) : 0);
    }
    return {
      percentOf: (trailId: string) => map.get(trailId) ?? 0,
      map,
      unitsDone: rows.length,
    };
  }, [rows]);
}
