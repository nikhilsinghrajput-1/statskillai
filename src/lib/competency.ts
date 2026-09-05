import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import {
  domains,
  domainScoreOf,
  frameworkSkills,
  prioritisedGapsOf,
  radarDataOf,
  type DomainKey,
  type Skill,
} from "@/data/competencies";
import type { Level } from "@/data/profile";

export function useSkillLevels() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["skill-levels", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("skill_levels")
        .select("skill_id, current_level, updated_at")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useSetSkillLevel() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ skillId, level }: { skillId: string; level: number }) => {
      const { error } = await supabase.from("skill_levels").upsert(
        {
          user_id: user!.id,
          skill_id: skillId,
          current_level: level,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,skill_id" },
      );
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["skill-levels", user?.id] });
      qc.invalidateQueries({ queryKey: ["gap-narrative", user?.id] });
    },
  });
}

/** Framework skills merged with the levels this learner has saved. */
export function useCompetency() {
  const { data: rows = [], isLoading } = useSkillLevels();

  return useMemo(() => {
    const levels = new Map(rows.map((r) => [r.skill_id, r.current_level]));
    const skills: Skill[] = frameworkSkills.map((s) => ({
      ...s,
      current: (Math.max(0, Math.min(5, levels.get(s.id) ?? 0)) as Level),
    }));
    const assessed = skills.filter((s) => levels.has(s.id)).length;
    const gaps = prioritisedGapsOf(skills);
    const scores = (Object.keys(domains) as DomainKey[]).map((k) => ({
      key: k,
      ...domainScoreOf(skills, k),
    }));
    const totalCurrent = skills.reduce((a, s) => a + s.current, 0);
    const totalRequired = skills.reduce((a, s) => a + s.required, 0);

    return {
      isLoading,
      skills,
      levels,
      assessed,
      total: skills.length,
      hasAssessment: assessed > 0,
      gaps,
      criticalCount: gaps.filter((g) => g.gap >= 3).length,
      scores,
      radar: radarDataOf(skills),
      /** Overall readiness: assessed level as a share of what the role requires. */
      index: totalRequired ? Math.round((totalCurrent / totalRequired) * 100) : 0,
    };
  }, [rows, isLoading]);
}
