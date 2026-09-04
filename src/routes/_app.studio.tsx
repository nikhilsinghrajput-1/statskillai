import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Check,
  Download,
  FileText,
  Film,
  Loader2,
  Pencil,
  Presentation,
  RefreshCw,
  Send,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import { AiChip, SectionHeading } from "@/components/brand";
import { QuizPlayer } from "@/components/quiz-player";
import { Button } from "@/components/ui/button";
import { generatedQuestions, generationSteps, uploadedFiles, type Question } from "@/data/questions";
import { wait } from "@/lib/mock-ai";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/_app/studio")({
  head: () => ({
    meta: [
      { title: "Assessment Studio · StatSkill AI" },
      {
        name: "description",
        content:
          "Upload manuals, slides or recorded sessions and generate competency-mapped MCQs, true/false and short-answer questions with explanations.",
      },
      { property: "og:title", content: "Assessment Studio · StatSkill AI" },
      {
        property: "og:description",
        content: "Turn any learning material into validated quizzes mapped to the competency framework.",
      },
    ],
  }),
  component: Studio,
});

const kindIcon = { PDF: FileText, Slides: Presentation, Video: Film, Document: FileText } as const;

type Stage = "idle" | "generating" | "ready";

function Studio() {
  const [stage, setStage] = useState<Stage>("idle");
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState(uploadedFiles.slice(0, 3));
  const [questions, setQuestions] = useState<Question[]>([]);
  const [count, setCount] = useState(8);
  const [mix, setMix] = useState<string[]>(["MCQ", "True/False"]);
  const [difficulty, setDifficulty] = useState("Mixed");
  const [dragging, setDragging] = useState(false);
  const [preview, setPreview] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);

  const generate = async () => {
    setStage("generating");
    setQuestions([]);
    for (let i = 0; i < generationSteps.length; i++) {
      setStep(i);
      await wait(620);
    }
    setQuestions(generatedQuestions.slice(0, Math.min(count, generatedQuestions.length)));
    setStage("ready");
  };

  if (preview && questions.length) {
    return (
      <div className="mx-auto max-w-3xl">
        <QuizPlayer questions={questions} title="Preview · Generated quiz" onExit={() => setPreview(false)} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <SectionHeading
        eyebrow="Assessment Studio"
        title="Generate quizzes from your own material"
        subtitle="Drop in a methodology note, a training deck or a recorded session. Karma extracts the concepts, maps them to the competency framework and drafts validated questions with explanations."
      />

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Left: upload + controls */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <p className="text-sm font-bold">1 · Source material</p>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                setFiles(uploadedFiles);
              }}
              className={cn(
                "mt-3 grid place-items-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors",
                dragging ? "border-primary bg-primary/[0.06]" : "border-border bg-surface-2",
              )}
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/12 text-primary">
                <Upload className="size-5" />
              </span>
              <p className="mt-3 text-sm font-semibold">Drop files or click to browse</p>
              <p className="mt-1 text-xs text-muted-foreground">
                PDF, DOCX, PPTX, MP4 · up to 200 MB each
              </p>
              <Button
                variant="secondary"
                className="mt-4 rounded-xl"
                onClick={() => setFiles(uploadedFiles)}
              >
                Add sample material
              </Button>
            </div>

            <div className="mt-4 space-y-2">
              {files.map((f) => {
                const Icon = kindIcon[f.kind as keyof typeof kindIcon] ?? FileText;
                return (
                  <div key={f.name} className="flex items-center gap-3 rounded-xl bg-surface-2 px-3 py-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-card text-primary">
                      <Icon className="size-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{f.name}</p>
                      <p className="text-[11px] text-muted-foreground">
                        {f.size}
                        {f.pages ? ` · ${f.pages} pages` : " · 24 min"} · parsed
                      </p>
                    </div>
                    <button
                      onClick={() => setFiles((prev) => prev.filter((x) => x.name !== f.name))}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                      aria-label={`Remove ${f.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <p className="text-sm font-bold">2 · Generation settings</p>

            <label className="mt-4 block text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Number of questions · {count}
            </label>
            <input
              type="range"
              min={4}
              max={8}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="mt-2 w-full accent-[var(--color-primary)]"
            />

            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Question types
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["MCQ", "True/False", "Short answer"].map((t) => (
                <button
                  key={t}
                  onClick={() =>
                    setMix((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))
                  }
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    mix.includes(t)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-secondary",
                  )}
                >
                  {mix.includes(t) ? <Check className="mr-1 inline size-3" /> : null}
                  {t}
                </button>
              ))}
            </div>

            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Difficulty
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Easy", "Medium", "Hard", "Mixed"].map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    difficulty === d
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:bg-secondary",
                  )}
                >
                  {d}
                </button>
              ))}
            </div>

            <Button
              className="mt-5 w-full rounded-xl"
              disabled={stage === "generating" || files.length === 0}
              onClick={generate}
            >
              {stage === "generating" ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Generating…
                </>
              ) : (
                <>
                  <Wand2 className="size-4" /> Generate questions
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Right: output */}
        <div className="space-y-4">
          {stage === "idle" ? (
            <div className="grid place-items-center rounded-3xl border border-dashed border-border bg-card px-6 py-20 text-center shadow-card">
              <span className="grid size-14 place-items-center rounded-2xl bg-grape/12 text-grape">
                <Sparkles className="size-6" />
              </span>
              <p className="mt-4 font-display text-lg font-bold">No questions yet</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Add material and run generation. Every question comes back with a source citation, a
                competency tag, a Bloom level and a written explanation you can edit before publishing.
              </p>
            </div>
          ) : null}

          {stage === "generating" ? (
            <div className="rounded-3xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold">Karma is working</p>
                <AiChip label="Processing" />
              </div>
              <div className="mt-5 space-y-2.5">
                {generationSteps.map((s, i) => (
                  <div
                    key={s}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-3 transition-colors",
                      i < step ? "bg-mint/[0.08]" : i === step ? "bg-primary/[0.07]" : "opacity-50",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-6 shrink-0 place-items-center rounded-full",
                        i < step
                          ? "bg-mint/25 text-mint-foreground"
                          : i === step
                            ? "bg-primary/15 text-primary"
                            : "bg-secondary text-muted-foreground",
                      )}
                    >
                      {i < step ? (
                        <Check className="size-3.5" />
                      ) : i === step ? (
                        <Loader2 className="size-3.5 animate-spin" />
                      ) : (
                        <span className="text-[10px] font-bold">{i + 1}</span>
                      )}
                    </span>
                    <p className="text-sm font-medium">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {stage === "ready" ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-border bg-card p-5 shadow-card">
                <div>
                  <p className="font-display text-lg font-bold">
                    {questions.length} questions generated
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    From {files.length} source files · {new Set(questions.map((q) => q.competency)).size}{" "}
                    competencies covered
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" className="rounded-xl" onClick={generate}>
                    <RefreshCw className="size-4" /> Regenerate
                  </Button>
                  <Button variant="secondary" className="rounded-xl">
                    <Download className="size-4" /> Export
                  </Button>
                  <Button className="rounded-xl" onClick={() => setPreview(true)}>
                    <Send className="size-4" /> Preview quiz
                  </Button>
                </div>
              </div>

              {questions.map((q, i) => (
                <div key={q.id} className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-lg bg-primary/12 px-2 py-1 text-[10px] font-bold text-primary">
                        Q{i + 1}
                      </span>
                      {[q.type, q.difficulty, `Bloom: ${q.bloom}`, q.competency].map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-secondary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-secondary-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() => setEditing(editing === q.id ? null : q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary"
                    >
                      <Pencil className="size-3.5" /> {editing === q.id ? "Done" : "Edit"}
                    </button>
                  </div>

                  {editing === q.id ? (
                    <textarea
                      defaultValue={q.stem}
                      rows={3}
                      className="mt-4 w-full rounded-xl border border-input bg-surface-2 p-3 text-sm font-semibold outline-none focus:border-primary"
                    />
                  ) : (
                    <p className="mt-4 text-[15px] font-semibold leading-snug">{q.stem}</p>
                  )}

                  <div className="mt-3.5 space-y-2">
                    {q.options.map((o, oi) => (
                      <div
                        key={o}
                        className={cn(
                          "flex items-start gap-3 rounded-xl px-3.5 py-2.5 text-sm",
                          oi === q.answer ? "bg-mint/[0.10] ring-1 ring-inset ring-mint/35" : "bg-surface-2",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-bold",
                            oi === q.answer
                              ? "bg-mint/30 text-mint-foreground"
                              : "bg-card text-muted-foreground",
                          )}
                        >
                          {oi === q.answer ? <Check className="size-3" /> : String.fromCharCode(65 + oi)}
                        </span>
                        <span className="leading-relaxed">{o}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3.5 rounded-xl bg-grape/[0.05] p-3.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-grape">
                      Explanation
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/85">{q.explanation}</p>
                  </div>
                  <p className="mt-3 text-[11px] text-muted-foreground">Source: {q.source}</p>
                </div>
              ))}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
