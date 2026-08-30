import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  BarChart3,
  BookText,
  BrainCircuit,
  CircleUserRound,
  Clock3,
  Focus,
  LayoutDashboard,
  Menu,
  Orbit,
  Sparkles,
  Target,
  X,
} from "lucide-react";

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/checklist", label: "Checklist", icon: Target },
  { to: "/profile", label: "Profile", icon: CircleUserRound },
  { to: "/blog", label: "Journal", icon: BookText },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/timeline", label: "Timeline", icon: Orbit },
  { to: "/focus", label: "Focus", icon: Focus },
];

function formatClock(date) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDay(date) {
  return date.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    weekday: "short",
  });
}

function SidebarContent({ now, onNavigate }) {
  return (
    <div className="glass-panel flex h-full flex-col rounded-4xl p-6">
      <div>
        <div className="flex items-center gap-4">
          <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-100 shadow-[0_0_40px_rgba(34,211,238,0.22)]">
            <BrainCircuit className="h-6 w-6" />
          </div>

          <div>
            <p className="text-xl font-semibold tracking-tight text-white">Me & Myself</p>
            <p className="text-sm text-slate-300">Digital life operating system</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">
            Command Clock
          </p>
          <p className="mt-4 text-3xl font-semibold text-white">{formatClock(now)}</p>
          <p className="mt-1 text-sm text-slate-300">{formatDay(now)}</p>
        </div>

        <nav className="mt-8 space-y-2">
          {navigation.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition duration-200",
                  isActive
                    ? "bg-cyan-300/12 text-white shadow-[0_0_30px_rgba(34,211,238,0.12)] ring-1 ring-cyan-200/20"
                    : "text-slate-300 hover:bg-white/6 hover:text-white",
                ].join(" ")
              }
            >
              <span className="rounded-xl border border-white/8 bg-black/20 p-2 text-cyan-100/90">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1">{label}</span>
              <span className="h-2 w-2 rounded-full bg-cyan-300/0 transition group-hover:bg-cyan-300/70" />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-8 space-y-4">
        <div className="rounded-3xl border border-white/10 bg-[linear-gradient(145deg,rgba(14,165,233,0.15),rgba(168,85,247,0.06),rgba(15,23,42,0.65))] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">Today&apos;s Mission</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Ship one visible upgrade and log what it changed.
              </p>
            </div>

            <Sparkles className="h-5 w-5 text-cyan-200" />
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            System Mood
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-lg font-semibold text-white">Focused and building</p>
              <p className="mt-1 text-sm text-slate-300">Cloud sync armed. Creative energy online.</p>
            </div>
            <Clock3 className="h-5 w-5 text-cyan-200" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <div className="mb-4 flex items-center justify-between gap-4 lg:hidden">
        <div className="glass-panel flex flex-1 items-center gap-3 rounded-3xl px-4 py-3">
          <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-2 text-cyan-100">
            <BrainCircuit className="h-5 w-5" />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Me & Myself</p>
            <p className="text-xs text-slate-300">{formatClock(now)}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((current) => !current)}
          className="glass-panel rounded-2xl p-3 text-white"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm lg:hidden"
          aria-label="Close navigation"
        />
      ) : null}

      <div
        className={[
          "fixed inset-y-4 left-4 z-50 w-[min(86vw,320px)] transition duration-300 lg:hidden",
          mobileOpen ? "translate-x-0 opacity-100" : "-translate-x-[120%] opacity-0",
        ].join(" ")}
      >
        <SidebarContent now={now} onNavigate={() => setMobileOpen(false)} />
      </div>

      <aside className="hidden lg:block lg:h-[calc(100vh-2rem)] lg:sticky lg:top-4">
        <SidebarContent now={now} />
      </aside>
    </>
  );
}

export default Sidebar;

