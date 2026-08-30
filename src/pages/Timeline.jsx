import { CalendarRange, Flag, Rocket, Sparkles } from "lucide-react";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import { roadmapMonths } from "../data/constants";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import { buildTimelineSummary } from "../utils/liveData";

const timelineNotes = [
  {
    title: "Roadmap imported",
    detail: "Your June 1 to October 15 study plan is now the real source of truth for the timeline.",
    icon: Rocket,
  },
  {
    title: "Completion-driven progress",
    detail: "Monthly progress bars update only when actual Firestore checklist items are completed.",
    icon: Flag,
  },
  {
    title: "No fake milestones",
    detail: "Everything on this page is grouped from the real roadmap collection, not from demo cards.",
    icon: Sparkles,
  },
];

function Timeline() {
  const { data: roadmapItems } = useFirestoreCollection("roadmapItems", {
    fallback: [],
  });

  const monthlyJourney = buildTimelineSummary(roadmapItems);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Journey Map"
        title="June 1 to October 15 roadmap timeline"
        description="The timeline now summarizes the actual imported roadmap collection month by month, so completion bars and modules are all based on live Firestore data."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_360px]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <div className="relative space-y-5 before:absolute before:bottom-4 before:left-4.5 before:top-4 before:w-px before:bg-linear-to-b before:from-cyan-300/60 before:via-sky-400/30 before:to-transparent">
            {monthlyJourney.map((stage) => (
              <div key={stage.month} className="relative pl-12">
                <div className="absolute left-0 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-200/20 bg-cyan-300/12 text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.18)]">
                  <CalendarRange className="h-4 w-4" />
                </div>

                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200/70">
                        {stage.month}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">
                        {stage.label || `${stage.month} Roadmap`}
                      </h2>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                      {stage.status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-300">{stage.focus}</p>

                  <div className="mt-5">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>Month Progress</span>
                      <span>{stage.progress}%</span>
                    </div>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-white/6">
                      <div
                        className="h-full rounded-full bg-[linear-gradient(90deg,#67e8f9,#60a5fa,#c084fc)]"
                        style={{ width: `${stage.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {stage.wins.length === 0 ? (
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                        No modules yet
                      </span>
                    ) : (
                      stage.wins.map((win) => (
                        <span
                          key={win}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                        >
                          {win}
                        </span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <div className="space-y-6">
          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Timeline Notes"
              title="What this page means now"
              description="The timeline is no longer a placeholder progression tree."
            />

            <div className="space-y-4">
              {timelineNotes.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="rounded-3xl border border-white/10 bg-black/20 p-4">
                    <Icon className="h-5 w-5 text-cyan-200" />
                    <p className="mt-3 text-lg font-semibold text-white">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </GlassPanel>

          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Month Scope"
              title="Current active months"
              description="The imported roadmap is distributed across the full June to October window."
            />

            <div className="space-y-3">
              {roadmapMonths.map((month) => (
                <div
                  key={month}
                  className="rounded-3xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-slate-300"
                >
                  {month}
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}

export default Timeline;

