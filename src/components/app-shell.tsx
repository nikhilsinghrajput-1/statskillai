import { useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bell,
  Compass,
  Flame,
  LayoutDashboard,
  Menu,
  Route as RouteIcon,
  LogOut,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand";
import { AssistantDock } from "@/components/assistant-dock";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { initials as toInitials, useProfile } from "@/lib/learner";
import { rankFor } from "@/lib/ranks";

const learnerNav = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/competency", label: "Competency profile", icon: Target },
  { to: "/recommendations", label: "Skill gaps & paths", icon: Compass },
  { to: "/trails", label: "Trails", icon: RouteIcon },
  { to: "/studio", label: "Assessment studio", icon: Sparkles },
  { to: "/achievements", label: "Achievements", icon: Trophy },
] as const;

const adminNav = [{ to: "/admin", label: "Workforce analytics", icon: BarChart3 }] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { data: profile } = useProfile();
  const name = profile?.full_name?.trim() || user?.email?.split("@")[0] || "Official";
  const points = profile?.points ?? 0;
  const streak = profile?.streak_days ?? 0;
  const rank = rankFor(points);
  const toNext = rank.toNext;
  const rankPct = rank.pct;

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[264px] flex-col bg-sidebar transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link to="/">
            <Logo />
          </Link>
          <button
            className="rounded-lg p-1.5 text-sidebar-foreground/70 lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-6">
          <NavGroup label="Learning" items={learnerNav} onNavigate={() => setOpen(false)} />
          <NavGroup label="Administration" items={adminNav} onNavigate={() => setOpen(false)} />
        </nav>

        <div className="mx-3 mb-4 rounded-2xl bg-sidebar-accent p-4">
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sidebar-primary">
            <Flame className="size-3.5" /> {streak}-day streak
          </div>
          <p className="mt-2 text-xs leading-relaxed text-sidebar-foreground/80">
            {rank.next ? (
              <>
                {toNext.toLocaleString("en-IN")} points to{" "}
                <span className="font-bold text-sidebar-foreground">{rank.next}</span>
              </>
            ) : (
              <>
                You have reached{" "}
                <span className="font-bold text-sidebar-foreground">{rank.rank}</span>
              </>
            )}
          </p>
          <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-sidebar-border">
            <div
              className="h-full rounded-full bg-ember-gradient transition-[width] duration-500"
              style={{ width: `${rankPct}%` }}
            />
          </div>
        </div>
      </aside>

      {open ? (
        <div
          className="fixed inset-0 z-30 bg-navy/50 lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      {/* Main */}
      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-background/85 px-4 py-3 backdrop-blur-md sm:px-6">
          <button
            className="rounded-xl border border-border p-2 lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-4" />
          </button>

          <label className="relative hidden flex-1 max-w-md items-center sm:flex">
            <Search className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
            <input
              placeholder="Search competencies, trails, iGOT courses…"
              className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/40"
            />
          </label>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-mint/15 px-3 py-1.5 text-[11px] font-bold text-mint-foreground md:inline-flex">
              <ShieldCheck className="size-3.5" /> {profile?.igot_id ? "iGOT linked" : "iGOT not linked"}
            </span>
            <div className="flex rounded-xl border border-border bg-card p-0.5">
              <Link
                to="/dashboard"
                className={cn(
                  "rounded-[10px] px-3 py-1.5 text-xs font-bold transition-colors",
                  !isAdmin ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                Learner
              </Link>
              <Link
                to="/admin"
                className={cn(
                  "rounded-[10px] px-3 py-1.5 text-xs font-bold transition-colors",
                  isAdmin ? "bg-primary text-primary-foreground" : "text-muted-foreground",
                )}
              >
                Admin
              </Link>
            </div>
            <button
              className="relative rounded-xl border border-border bg-card p-2"
              aria-label="Notifications"
            >
              <Bell className="size-4" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-ember" />
            </button>
            <span
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy text-xs font-bold text-navy-foreground"
              title={name}
            >
              {toInitials(name)}
            </span>
            <button
              className="rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Sign out"
              onClick={async () => {
                await signOut();
                navigate({ to: "/auth", search: { next: undefined }, replace: true });
              }}
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        <main className="px-4 pb-24 pt-6 sm:px-6 lg:px-8">{children}</main>
      </div>

      <AssistantDock />
    </div>
  );
}

function NavGroup({
  label,
  items,
  onNavigate,
}: {
  label: string;
  items: readonly { to: string; label: string; icon: React.ComponentType<{ className?: string }> }[];
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-sidebar-foreground/45">
        {label}
      </p>
      <div className="space-y-1">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
            activeProps={{ className: "bg-sidebar-accent text-sidebar-foreground" }}
          >
            <item.icon className="size-4 shrink-0 text-sidebar-primary" />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
