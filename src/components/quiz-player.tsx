import { useState } from "react";
import { Check, ChevronRight, RotateCcw, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/stat-card";
import { cn } from "@/lib/utils";
import type { Question } from "@/data/questions";

export function QuizPlayer({
  questions,
  title = "Quiz",
  onExit,
  onComplete,
}: {
  questions: Question[];
  title?: string;
  onExit?: () => void;
  onComplete?: (result: { correct: number; total: number }) => void;
}) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);

  const q = questions[index]!;
  const revealed = picked !== null;
  const correctCount = answers.filter(Boolean).length;

  const submit = (i: number) => {
    if (revealed) return;
    setPicked(i);
    setAnswers((a) => [...a, i === q.answer]);
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setDone(true);
      onComplete?.({ correct: answers.filter(Boolean).length, total: questions.length });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  };

  if (done) {
    const score = Math.round((correctCount / questions.length) * 100);
    const verdict =
      score >= 80
        ? "Practitioner level demonstrated — this competency will be updated on your profile."
        : score >= 50
          ? "Working level. Revisit the flagged concepts, then retake to move to Practitioner."
          : "Awareness level. Karma has added a foundation module to your learning path.";
    return (
      <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Result</p>
        <h3 className="mt-1 font-display text-2xl font-bold">{title}</h3>
        <div className="mt-6 flex flex-wrap items-center gap-8">
          <div className="badge-pop grid size-28 place-items-center rounded-full bg-ember-gradient text-navy">
            <div className="text-center">
              <p className="font-display text-3xl font-bold leading-none">{score}%</p>
              <p className="text-[10px] font-bold uppercase tracking-wide">score</p>
            </div>
          </div>
          <div className="min-w-[220px] flex-1">
            <p className="text-sm font-semibold">
              {correctCount} of {questions.length} correct · {correctCount * 50} points earned
            </p>
            <ProgressBar value={score} className="mt-2.5" tone={score >= 80 ? "mint" : "ember"} />
            <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-grape" />
              {verdict}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {questions.map((item, i) => (
            <div key={item.id} className="flex items-start gap-3 rounded-xl bg-surface-2 px-3.5 py-3">
              <span
                className={cn(
                  "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                  answers[i] ? "bg-mint/25 text-mint-foreground" : "bg-destructive/15 text-destructive",
                )}
              >
                {answers[i] ? <Check className="size-3" /> : <X className="size-3" />}
              </span>
              <div>
                <p className="text-sm font-semibold leading-snug">{item.stem}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.competency}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          <Button className="rounded-xl" onClick={restart}>
            <RotateCcw className="size-4" /> Retake
          </Button>
          {onExit ? (
            <Button variant="ghost" className="rounded-xl" onClick={onExit}>
              Back to question bank
            </Button>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Question {index + 1} of {questions.length} · {q.competency}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Tag>{q.type}</Tag>
          <Tag>{q.difficulty}</Tag>
          <Tag>Bloom: {q.bloom}</Tag>
        </div>
      </div>

      <ProgressBar value={(index / questions.length) * 100} className="mt-4" />

      <h3 className="mt-6 font-display text-lg font-bold leading-snug sm:text-xl">{q.stem}</h3>
      <p className="mt-1.5 text-xs text-muted-foreground">Source: {q.source}</p>

      <div className="mt-5 space-y-2.5">
        {q.options.map((opt, i) => {
          const isAnswer = i === q.answer;
          const isPicked = i === picked;
          return (
            <button
              key={opt}
              onClick={() => submit(i)}
              disabled={revealed}
              className={cn(
                "flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition-all",
                !revealed && "border-border hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-card",
                revealed && isAnswer && "border-mint bg-mint/10",
                revealed && isPicked && !isAnswer && "border-destructive bg-destructive/8",
                revealed && !isAnswer && !isPicked && "border-border opacity-60",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold",
                  revealed && isAnswer
                    ? "bg-mint/25 text-mint-foreground"
                    : revealed && isPicked
                      ? "bg-destructive/15 text-destructive"
                      : "bg-secondary text-secondary-foreground",
                )}
              >
                {revealed && isAnswer ? (
                  <Check className="size-3.5" />
                ) : revealed && isPicked ? (
                  <X className="size-3.5" />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </span>
              <span className="font-medium leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {revealed ? (
        <div className="reveal mt-5 rounded-2xl border border-grape/25 bg-grape/[0.05] p-4">
          <p className="flex items-center gap-2 text-sm font-bold">
            <Sparkles className="size-4 text-grape" />
            {picked === q.answer ? "Correct" : "Not quite"} — here's why
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground/85">{q.explanation}</p>
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {answers.length ? `${correctCount}/${answers.length} correct so far` : "Instant evaluation after each answer"}
        </p>
        <Button className="rounded-xl" disabled={!revealed} onClick={next}>
          {index + 1 >= questions.length ? "Finish" : "Next question"} <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-secondary-foreground">
      {children}
    </span>
  );
}
