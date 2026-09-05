import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export type Profile = {
  id: string;
  full_name: string;
  designation: string;
  department: string;
  job_role: string;
  cadre: string;
  station: string;
  qualification: string;
  experience_years: number;
  languages: string[];
  points: number;
  streak_days: number;
  learning_hours: number;
  assignment: string;
  igot_id: string;
};


export const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]!.toUpperCase())
    .join("") || "SS";

export function useProfile() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<Profile | null> => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return (data as Profile | null) ?? null;
    },
  });
}

export function useUpdateProfile() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Partial<Profile>) => {
      const { error } = await supabase.from("profiles").update(patch).eq("id", user!.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile", user?.id] }),
  });
}

export function useEnrollments() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["enrollments", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("enrollments")
        .select("course_id, status, progress")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useToggleEnrollment() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, enrolled }: { courseId: string; enrolled: boolean }) => {
      const { error } = await supabase.from("enrollments").upsert(
        {
          user_id: user!.id,
          course_id: courseId,
          status: enrolled ? "dropped" : "enrolled",
        },
        { onConflict: "user_id,course_id" },
      );
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["enrollments", user?.id] }),
  });
}

export function useUnitProgress() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["unit-progress", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("unit_progress")
        .select("trail_id, module_id, unit_id, points, completed_at")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCompleteUnit() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      trailId: string;
      moduleId: string;
      unitId: string;
      points: number;
      minutes?: number;
    }) => {
      const { error } = await supabase.from("unit_progress").upsert(
        {
          user_id: user!.id,
          trail_id: input.trailId,
          module_id: input.moduleId,
          unit_id: input.unitId,
          points: input.points,
        },
        { onConflict: "user_id,unit_id" },
      );
      if (error) throw error;
      const { data: prof } = await supabase
        .from("profiles")
        .select("points, learning_hours")
        .eq("id", user!.id)
        .maybeSingle();
      if (prof) {
        await supabase
          .from("profiles")
          .update({
            points: (prof.points ?? 0) + input.points,
            learning_hours: Number(prof.learning_hours ?? 0) + (input.minutes ?? 20) / 60,
          })
          .eq("id", user!.id);
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["unit-progress", user?.id] });
      qc.invalidateQueries({ queryKey: ["profile", user?.id] });
    },
  });
}

export function useEarnedBadges() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["earned-badges", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("earned_badges")
        .select("badge_id, earned_at")
        .eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useAwardBadge() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (badgeId: string) => {
      const { error } = await supabase
        .from("earned_badges")
        .upsert({ user_id: user!.id, badge_id: badgeId }, { onConflict: "user_id,badge_id" });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["earned-badges", user?.id] }),
  });
}

export function useQuizAttempts() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["quiz-attempts", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_attempts")
        .select("id, source, label, score, total, taken_at")
        .eq("user_id", user!.id)
        .order("taken_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useRecordAttempt() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { source: string; label: string; score: number; total: number }) => {
      if (!user) return;
      const { error } = await supabase.from("quiz_attempts").insert({
        user_id: user.id,
        source: input.source,
        label: input.label,
        score: input.score,
        total: input.total,
      });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["quiz-attempts", user?.id] }),
  });
}

export type PriorTraining = {
  id: string;
  title: string;
  provider: string;
  year: number;
};

export function usePriorTrainings() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["prior-trainings", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<PriorTraining[]> => {
      const { data, error } = await supabase
        .from("prior_trainings")
        .select("id, title, provider, year")
        .eq("user_id", user!.id)
        .order("year", { ascending: false });
      if (error) throw error;
      return (data ?? []) as PriorTraining[];
    },
  });
}

export function useAddPriorTraining() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { title: string; provider: string; year: number }) => {
      const { error } = await supabase.from("prior_trainings").insert({
        user_id: user!.id,
        title: input.title,
        provider: input.provider,
        year: input.year,
      });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["prior-trainings", user?.id] }),
  });
}

export function useRemovePriorTraining() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("prior_trainings").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["prior-trainings", user?.id] }),
  });
}
