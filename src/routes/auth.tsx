import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { Loader2, LogIn, ShieldCheck, UserPlus } from "lucide-react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    next: typeof search["next"] === "string" ? (search["next"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in · StatSkill AI" },
      {
        name: "description",
        content:
          "Sign in to StatSkill AI to track your competency profile, learning trails and assessments in the Official Statistical System.",
      },
      { property: "og:title", content: "Sign in · StatSkill AI" },
      {
        property: "og:description",
        content: "Access your competency profile, trails and assessments.",
      },
    ],
  }),
  component: AuthPage,
});

const safePath = (p?: string) => (p && p.startsWith("/") && !p.startsWith("//") ? p : "/dashboard");

function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const { next } = useSearch({ from: "/auth" });
  const target = safePath(next);

  useEffect(() => {
    if (!loading && session) navigate({ to: target, replace: true } as never);
  }, [loading, session, navigate, target]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    if (mode === "signin") {
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) setError(err.message);
    } else {
      const { data, error: err } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}${target}`,
          data: { full_name: fullName, designation, department },
        },
      });
      if (err) setError(err.message);
      else if (!data.session)
        setNotice("Check your inbox to confirm your email address, then sign in.");
    }
    setBusy(false);
  };

  const google = async () => {
    setError(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setError("Google sign-in could not be completed. Please try again.");
      return;
    }
    if (result.redirected) return;
    navigate({ to: target, replace: true } as never);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between bg-hero p-10 text-navy-foreground lg:flex">
        <div className="grid-dots absolute inset-0" aria-hidden="true" />
        <Link to="/" className="relative">
          <Logo />
        </Link>
        <div className="relative max-w-md">
          <h1 className="text-3xl font-bold leading-tight">
            Competency intelligence for India's Official Statistical System
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-navy-foreground/75">
            Your profile, gaps, trails, points and assessment results are saved to your account, so
            progress carries across devices and postings.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-navy-foreground/85">
            {[
              "Competency profile scored across four domains",
              "Personalised training recommendations",
              "Trails, badges and checkpoint assessments",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-mint" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-navy-foreground/55">
          Demonstration environment · sample competency framework content
        </p>
      </div>

      <div className="flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          <div className="lg:hidden">
            <Link to="/">
              <Logo tone="dark" />
            </Link>
          </div>
          <div className="mt-8 flex rounded-xl border border-border bg-card p-1 lg:mt-0">
            {(["signin", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError(null);
                  setNotice(null);
                }}
                className={cn(
                  "flex-1 rounded-[10px] px-3 py-2 text-sm font-bold transition-colors",
                  mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                {m === "signin" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <h2 className="mt-7 text-2xl font-bold text-foreground">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {mode === "signin"
              ? "Sign in to continue your learning trails."
              : "Tell us your posting so your competency profile starts in the right place."}
          </p>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" ? (
              <>
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full name</Label>
                  <Input
                    id="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Deshmukh"
                    required
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="designation">Designation</Label>
                    <Input
                      id="designation"
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      placeholder="Deputy Director"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="department">Division</Label>
                    <Input
                      id="department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      placeholder="NSO — Social Statistics"
                    />
                  </div>
                </div>
              </>
            ) : null}
            <div className="space-y-1.5">
              <Label htmlFor="email">Official email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                required
              />
            </div>

            {error ? (
              <p className="rounded-xl bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive">
                {error}
              </p>
            ) : null}
            {notice ? (
              <p className="rounded-xl bg-mint/15 px-3 py-2 text-xs font-semibold text-mint-foreground">
                {notice}
              </p>
            ) : null}

            <Button type="submit" size="lg" className="w-full rounded-xl" disabled={busy}>
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : mode === "signin" ? (
                <LogIn className="size-4" />
              ) : (
                <UserPlus className="size-4" />
              )}
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full rounded-xl"
            onClick={google}
          >
            Continue with Google
          </Button>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            <Link to="/" className="font-semibold text-primary hover:underline">
              Back to the overview
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
