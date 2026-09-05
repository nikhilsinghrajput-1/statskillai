import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { suggestedPrompts } from "@/lib/mock-ai";
import { askKarma } from "@/lib/ai.functions";
import { gapsSummary } from "@/lib/ai-context";
import { useCompetency } from "@/lib/competency";
import { useProfile } from "@/lib/learner";

type Msg = { id: number; role: "user" | "ai"; text: string; chips?: string[] | undefined };

export function AssistantDock() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const { data: profile } = useProfile();
  const comp = useCompetency();

  const ask = useServerFn(askKarma);
  const firstName = (profile?.full_name || "").trim().split(" ")[0];
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      id: 0,
      role: "ai",
      text: "I'm Karma, your learning assistant. I can read your competency profile, suggest iGOT Karmayogi and NSSTA TPAC programmes, and build quizzes from your material.",
      chips: suggestedPrompts.slice(0, 3),
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!firstName) return;
    setMsgs((m) =>
      m.length === 1 && m[0]?.id === 0
        ? [{ ...m[0], text: `Namaste ${firstName}. ${m[0].text}` }]
        : m,
    );
  }, [firstName]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, busy]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    setInput("");
    const history = msgs
      .filter((m) => m.id !== 0)
      .slice(-8)
      .map((m) => ({ role: m.role === "ai" ? ("assistant" as const) : ("user" as const), content: m.text }));
    setMsgs((m) => [...m, { id: Date.now(), role: "user", text }]);
    setBusy(true);
    try {
      const res = await ask({ data: { message: text, history, gaps: gapsSummary(comp.skills) } });
      setMsgs((m) => [...m, { id: Date.now() + 1, role: "ai", text: res.text }]);
    } catch (err) {
      setMsgs((m) => [
        ...m,
        {
          id: Date.now() + 1,
          role: "ai",
          text: err instanceof Error ? err.message : "Something went wrong reaching Karma. Please try again.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-bold text-navy-foreground shadow-lift transition-transform hover:-translate-y-0.5"
        >
          <span className="grid size-7 place-items-center rounded-full bg-ember-gradient">
            <Sparkles className="size-4 text-navy" />
          </span>
          Ask Karma
        </button>
      ) : null}

      <div
        className={cn(
          "fixed bottom-5 right-5 z-50 flex w-[min(400px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-lift transition-all duration-300",
          open ? "h-[min(560px,calc(100vh-3rem))] opacity-100" : "pointer-events-none h-0 opacity-0",
        )}
      >
        <div className="flex items-center justify-between gap-3 bg-hero px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-xl bg-ember-gradient">
              <Bot className="size-5 text-navy" />
            </span>
            <div>
              <p className="text-sm font-bold text-navy-foreground">Karma · AI learning assistant</p>
              <p className="text-[11px] text-navy-foreground/65">
                Grounded in your competency profile
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-1.5 text-navy-foreground/70 transition-colors hover:bg-navy-foreground/10 hover:text-navy-foreground"
            aria-label="Close assistant"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-surface-2 px-4 py-4">
          {msgs.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div className="max-w-[88%] space-y-2">
                <div
                  className={cn(
                    "reveal rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed shadow-card",
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-card-foreground",
                  )}
                >
                  {m.text}
                </div>
                {m.chips?.length ? (
                  <div className="flex flex-wrap gap-1.5">
                    {m.chips.map((c) => (
                      <button
                        key={c}
                        onClick={() => send(c)}
                        className="rounded-full border border-primary/30 bg-card px-2.5 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/10"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
          {busy ? (
            <div className="flex items-center gap-1.5 rounded-2xl bg-card px-3.5 py-3 text-xs font-semibold text-muted-foreground shadow-card w-fit">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-bounce rounded-full bg-primary"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              ))}
              Karma is thinking
            </div>
          ) : null}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2 border-t border-border bg-card px-3 py-3"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about gaps, courses, or concepts…"
            className="h-10 rounded-xl"
          />
          <Button type="submit" size="icon" className="size-10 shrink-0 rounded-xl" disabled={busy}>
            <Send className="size-4" />
          </Button>
        </form>
      </div>
    </>
  );
}
