import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import {
  buildAnalyticsMonthly,
  buildInsights,
  buildStatusBreakdown,
  buildTrackDistribution,
} from "../utils/liveData";

const chartTooltipStyle = {
  backgroundColor: "rgba(8, 15, 30, 0.94)",
  border: "1px solid rgba(148, 163, 184, 0.18)",
  borderRadius: "18px",
  color: "#e2e8f0",
  boxShadow: "0 20px 60px rgba(2, 6, 23, 0.35)",
};

function Analytics() {
  const { data: roadmapItems } = useFirestoreCollection("roadmapItems", {
    fallback: [],
  });
  const { data: blogPosts } = useFirestoreCollection("blogPosts", {
    fallback: [],
    orderField: "createdAt",
    orderDirection: "desc",
  });

  const monthlySeries = buildAnalyticsMonthly(roadmapItems, blogPosts);
  const insights = buildInsights(roadmapItems, blogPosts);
  const trackDistribution = buildTrackDistribution(roadmapItems);
  const statusBreakdown = buildStatusBreakdown(roadmapItems);

  const lineSeries = monthlySeries.map((item) => ({
    week: item.month,
    completed: item.completed,
    blogs: item.blogs,
  }));

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Analytics Deck"
        title="Live analytics from your real Firestore roadmap"
        description="All visualizations below are derived from imported roadmap items and actual blog posts instead of fixed demo datasets."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {insights.map((card) => (
          <GlassPanel key={card.title} className="rounded-4xl p-6" hover>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/70">
              {card.title}
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{card.value}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">{card.detail}</p>
          </GlassPanel>
        ))}
      </div>

      <div className="grid gap-6 2xl:grid-cols-2">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Monthly Completion"
            title="Roadmap load vs finished work"
            description="This compares total imported tasks, completed tasks, and blogs by month."
          />

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySeries}>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend />
                <Bar dataKey="total" fill="#1e293b" radius={[12, 12, 0, 0]} />
                <Bar dataKey="completed" fill="#67e8f9" radius={[12, 12, 0, 0]} />
                <Bar dataKey="blogs" fill="#c084fc" radius={[12, 12, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Track Radar"
            title="Completion balance across levels"
            description="Each radar point shows the completion percentage of a major roadmap level."
          />

          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={trackDistribution}>
                <PolarGrid stroke="rgba(148, 163, 184, 0.22)" />
                <PolarAngleAxis dataKey="area" tick={{ fill: "#cbd5e1", fontSize: 12 }} />
                <Radar
                  name="Completion"
                  dataKey="score"
                  stroke="#67e8f9"
                  fill="#67e8f9"
                  fillOpacity={0.28}
                />
                <Tooltip contentStyle={chartTooltipStyle} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Completion Trend"
            title="Completed roadmap items and blogs over time"
            description="A clean line view of how much actual output each month is producing."
          />

          <div className="h-75">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineSeries}>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" strokeDasharray="3 3" />
                <XAxis dataKey="week" stroke="#94a3b8" tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#67e8f9" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="blogs" stroke="#c084fc" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6">
          <SectionHeading
            eyebrow="Status Split"
            title="Checklist state"
            description="A simple completed vs pending breakdown."
          />

          <div className="h-70">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  dataKey="value"
                  innerRadius={68}
                  outerRadius={96}
                  paddingAngle={4}
                >
                  {statusBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip contentStyle={chartTooltipStyle} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

export default Analytics;
