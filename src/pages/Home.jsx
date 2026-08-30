import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Flame, NotebookPen, Orbit, Target, Zap } from "lucide-react";

import GlassPanel from "../components/GlassPanel";
import ProgressCard from "../components/ProgressCard";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import {
  buildAnalyticsMonthly,
  getActivityFeed,
  getCurrentStreak,
  getMissionQueue,
  getRecentBlogs,
  getRoadmapProgressByLevel,
  getRoadmapStats,
} from "../utils/liveData";

const chartTooltipStyle = {
  backgroundColor: "rgba(8, 15, 30, 0.94)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  borderRadius: "18px",
  color: "#e2e8f0",
  boxShadow: "0 20px 60px rgba(2, 6, 23, 0.35)",
};

function Home() {
  const { data: roadmapItems } = useFirestoreCollection("roadmapItems", {
    fallback: [],
  });
  const { data: blogPosts } = useFirestoreCollection("blogPosts", {
    fallback: [],
    orderField: "createdAt",
    orderDirection: "desc",
  });

  const roadmapStats = getRoadmapStats(roadmapItems);
  const missionQueue = getMissionQueue(roadmapItems);
  const activityFeed = getActivityFeed(roadmapItems, blogPosts);
  const recentBlogs = getRecentBlogs(blogPosts);
  const roadmapProgress = getRoadmapProgressByLevel(roadmapItems).slice(0, 6);
  const analyticsMonthly = buildAnalyticsMonthly(roadmapItems, blogPosts);
  const currentStreak = getCurrentStreak(roadmapItems, blogPosts);
  const nextMission = missionQueue[0];

  const summaryCards = [
    {
      title: "Roadmap Progress",
      value: `${roadmapStats.completionRate}%`,
      detail: `${roadmapStats.completed} of ${roadmapStats.total} June to October goals finished.`,
      change: `${roadmapStats.active} items still active`,
      icon: Orbit,
    },
    {
      title: "Tasks Completed",
      value: String(roadmapStats.completed),
      detail: "Every finished roadmap item updates the dashboard in realtime.",
      change: `${roadmapStats.total} total imported tasks`,
      icon: Target,
    },
    {
      title: "Current Streak",
      value: `${currentStreak} Days`,
      detail: "Calculated from actual completions and published blogs.",
      change: currentStreak > 0 ? "Live consistency signal" : "Complete a task to begin the streak",
      icon: Flame,
    },
    {
      title: "Published Blogs",
      value: String(blogPosts.length),
      detail: "Saved blog posts from the real Firestore collection.",
      change: recentBlogs.length > 0 ? `${recentBlogs.length} recent posts ready` : "No posts yet",
      icon: NotebookPen,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_380px]">
        <GlassPanel className="overflow-hidden rounded-4xl p-8 sm:p-10" hover>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-200/70">
            Command Center
          </p>

          <h1 className="mt-4 max-w-3xl font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-6xl">
            Build your
            <span className="text-gradient"> real learning operating system </span>
            from June to October.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            The dashboard now runs on your actual Firestore roadmap, blog posts, and focus state instead of demo content.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
              Realtime roadmap progress
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              Blog and completion analytics
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              Clean Firestore-backed state
            </span>
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6" hover>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">
                Today&apos;s Next Mission
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-white">
                {nextMission?.title ?? "No pending roadmap item"}
              </h2>
            </div>

            <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/10 p-3 text-cyan-100">
              <Target className="h-5 w-5" />
            </div>
          </div>

          <p className="mt-4 text-sm leading-7 text-slate-300">
            {nextMission?.detail ?? "Complete the imported roadmap items or add a custom one from the checklist page."}
          </p>

          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Mission Readiness</span>
                <span>{roadmapStats.completionRate}%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/6">
                <div
                  className="h-full rounded-full bg-[linear-gradient(90deg,#67e8f9,#60a5fa,#c084fc)] shadow-[0_0_24px_rgba(34,211,238,0.35)]"
                  style={{ width: `${roadmapStats.completionRate}%` }}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Critical queue</p>
                <p className="mt-2 text-lg font-semibold text-white">
                  {missionQueue.filter((item) => item.status === "Critical").length} critical items
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Live data mode</p>
                <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-white">
                  <Zap className="h-4 w-4 text-cyan-200" />
                  Firestore connected.
                </p>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>

      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {summaryCards.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            detail={stat.detail}
            change={stat.change}
            icon={stat.icon}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_360px]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Monthly Pulse"
            title="Actual roadmap throughput"
            description="This chart is built from the imported checklist grouped by month and updated from live completions."
          />

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsMonthly}>
                <defs>
                  <linearGradient id="completionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.65} />
                    <stop offset="55%" stopColor="#60a5fa" stopOpacity={0.18} />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="completed"
                  stroke="#67e8f9"
                  strokeWidth={3}
                  fill="url(#completionGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6">
          <SectionHeading
            eyebrow="Mission Queue"
            title="Next roadmap items"
            description="The next incomplete items in your actual study sequence."
          />

          <div className="space-y-4">
            {missionQueue.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-4 text-sm text-slate-300">
                No pending roadmap items. The queue will refill when you add custom tasks or reset progress.
              </p>
            ) : (
              missionQueue.map((mission) => (
                <div key={mission.id} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-semibold text-white">{mission.title}</h3>
                    <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100">
                      {mission.status}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{mission.detail}</p>
                </div>
              ))
            )}
          </div>
        </GlassPanel>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Level Progress"
            title="Roadmap by level"
            description="Each card below is calculated from the real imported checklist items inside Firestore."
          />

          <div className="grid gap-4">
            {roadmapProgress.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-6 text-slate-300">
                No roadmap items loaded yet.
              </p>
            ) : (
              roadmapProgress.map((item) => (
                <ProgressCard
                  key={item.skill}
                  skill={item.skill}
                  progress={item.progress}
                  domain={item.domain}
                  xp={item.xp}
                />
              ))
            )}
          </div>
        </GlassPanel>

        <div className="space-y-6">
          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Live Feed"
              title="Recent activity"
              description="Built from recent completions and blog publications."
            />

            <div className="space-y-3">
              {activityFeed.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/12 bg-black/10 p-4 text-sm text-slate-300">
                  Activity appears here when you complete roadmap items or publish blog posts.
                </p>
              ) : (
                activityFeed.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        {item.tag}
                      </span>
                    </div>
                    <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">{item.stamp}</p>
                  </div>
                ))
              )}
            </div>
          </GlassPanel>

          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Recent Blogs"
              title="Published writing"
              description="Only real posts from Firestore are shown here."
            />

            <div className="space-y-4">
              {recentBlogs.length === 0 ? (
                <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-4 text-sm text-slate-300">
                  No blog posts yet. Use the new publish flow on the blog page.
                </p>
              ) : (
                recentBlogs.map((entry) => (
                  <div key={entry.id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-cyan-200/80">
                      <span>{entry.category}</span>
                      <span className="text-slate-500">{entry.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold text-white">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{entry.excerpt}</p>
                  </div>
                ))
              )}
            </div>
          </GlassPanel>
        </div>
      </div>

      <GlassPanel className="rounded-4xl p-6 sm:p-8">
        <SectionHeading
          eyebrow="Roadmap Capacity"
          title="Planned vs completed by month"
          description="A direct comparison between your total monthly roadmap load and your actual completions."
        />

        <div className="h-70">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={analyticsMonthly}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
              <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="total" fill="#1e293b" radius={[12, 12, 0, 0]} />
              <Bar dataKey="completed" fill="#60a5fa" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassPanel>
    </div>
  );
}

export default Home;

