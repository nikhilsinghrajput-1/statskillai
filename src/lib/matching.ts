import { courses, type Course } from "@/data/courses";
import type { Skill } from "@/data/competencies";

export type MatchedCourse = Course & {
  matchScore: number;
  closesGaps: string[];
  enrolled: boolean;
};

/**
 * Scores the catalogue against the learner's own recorded gaps and enrolments.
 * Nothing here is pre-baked: match is the share of the course's target skills
 * that are still below the level this learner's role requires.
 */
export function matchCourses(skills: Skill[], enrolledIds: Set<string>): MatchedCourse[] {
  const gapBySkill = new Map(skills.map((s) => [s.id, Math.max(s.required - s.current, 0)]));
  const nameBySkill = new Map(skills.map((s) => [s.id, s.name]));

  return courses
    .map((c) => {
      const targeted = c.closes.filter((id) => (gapBySkill.get(id) ?? 0) > 0);
      const severity = targeted.reduce((a, id) => a + (gapBySkill.get(id) ?? 0), 0);
      const maxSeverity = c.closes.length * 5;
      const coverage = c.closes.length ? targeted.length / c.closes.length : 0;
      const matchScore = Math.round(
        Math.min(100, coverage * 60 + (maxSeverity ? (severity / maxSeverity) * 40 : 0) * 2),
      );
      return {
        ...c,
        matchScore,
        closesGaps: targeted.map((id) => nameBySkill.get(id) ?? id),
        enrolled: enrolledIds.has(c.id),
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);
}
