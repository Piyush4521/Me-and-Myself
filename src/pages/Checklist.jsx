import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { CheckCheck, Clock3, Plus, Search, Target, Zap } from "lucide-react";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import {
  checklistTracks,
  priorityOptions,
  roadmapMonths,
} from "../data/constants";
import db from "../firebase/firestore";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import { getRoadmapStats } from "../utils/liveData";

const summaryIcons = {
  completed: CheckCheck,
  focus: Target,
  speed: Zap,
  queue: Clock3,
};

function Checklist() {
  const [task, setTask] = useState("");
  const [track, setTrack] = useState("Custom");
  const [priority, setPriority] = useState(priorityOptions[1]);
  const [plannedMonth, setPlannedMonth] = useState("October");
  const [activeMonth, setActiveMonth] = useState("All");
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [updatingTaskId, setUpdatingTaskId] = useState("");
  const [error, setError] = useState("");

  const { data: roadmapItems, loading } = useFirestoreCollection("roadmapItems", {
    fallback: [],
  });

  const filteredItems = useMemo(() => {
    return roadmapItems.filter((item) => {
      const monthMatch = activeMonth === "All" || item.plannedMonth === activeMonth;
      const queryMatch =
        query.trim() === "" ||
        `${item.title} ${item.moduleTitle} ${item.levelTitle}`.toLowerCase().includes(query.toLowerCase());

      return monthMatch && queryMatch;
    });
  }, [activeMonth, query, roadmapItems]);

  const groupedItems = useMemo(() => {
    const groups = new Map();

    filteredItems.forEach((item) => {
      const levelKey = `${item.levelNumber}-${item.levelTitle}`;

      if (!groups.has(levelKey)) {
        groups.set(levelKey, {
          levelNumber: item.levelNumber,
          levelTitle: item.levelTitle,
          plannedMonth: item.plannedMonth,
          modules: new Map(),
        });
      }

      const currentLevel = groups.get(levelKey);

      if (!currentLevel.modules.has(item.moduleTitle)) {
        currentLevel.modules.set(item.moduleTitle, []);
      }

      currentLevel.modules.get(item.moduleTitle).push(item);
    });

    return Array.from(groups.values()).sort((left, right) => left.levelNumber - right.levelNumber);
  }, [filteredItems]);

  const roadmapStats = getRoadmapStats(roadmapItems);
  const activeItems = roadmapItems.filter((item) => !item.completed);
  const criticalItems = activeItems.filter((item) => item.priority === "Critical").length;
  const thisMonthItems =
    activeMonth === "All"
      ? roadmapItems.length
      : roadmapItems.filter((item) => item.plannedMonth === activeMonth).length;

  const summaryCards = [
    {
      title: "Completed Nodes",
      value: String(roadmapStats.completed),
      detail: "Finished items across your real June to October roadmap.",
      change: `${roadmapStats.completionRate}% total completion`,
      icon: summaryIcons.completed,
    },
    {
      title: "Active Queue",
      value: String(roadmapStats.active),
      detail: "Remaining checklist items still waiting for execution.",
      change: `${criticalItems} critical priorities`,
      icon: summaryIcons.queue,
    },
    {
      title: "Month Filter",
      value: activeMonth,
      detail: "The current board can focus on a single month or the full plan.",
      change: `${thisMonthItems} visible items`,
      icon: summaryIcons.focus,
    },
    {
      title: "Realtime Pulse",
      value: loading ? "Syncing..." : "Live",
      detail: "This board listens directly to the Firestore roadmap collection.",
      change: saving ? "Saving custom roadmap item..." : "Realtime channel healthy",
      icon: summaryIcons.speed,
    },
  ];

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedTask = task.trim();

    if (!trimmedTask || saving) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      await addDoc(collection(db, "roadmapItems"), {
        title: trimmedTask,
        moduleTitle: "Custom Items",
        moduleNumber: 0,
        levelNumber: 99,
        levelTitle: track,
        track,
        plannedMonth,
        plannedWindow: "June 1, 2026 - October 15, 2026",
        priority,
        source: "custom",
        completed: false,
        order: Date.now(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setTask("");
      setTrack("Custom");
      setPriority(priorityOptions[1]);
    } catch (firebaseError) {
      setError(firebaseError.message);
    } finally {
      setSaving(false);
    }
  };

  const toggleTask = async (taskItem) => {
    if (updatingTaskId) {
      return;
    }

    try {
      setUpdatingTaskId(taskItem.id);
      setError("");

      await updateDoc(doc(db, "roadmapItems", taskItem.id), {
        completed: !taskItem.completed,
        updatedAt: serverTimestamp(),
        completedAt: !taskItem.completed ? serverTimestamp() : null,
      });
    } catch (firebaseError) {
      setError(firebaseError.message);
    } finally {
      setUpdatingTaskId("");
    }
  };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Roadmap Core"
        title="June 1 to October 15 master checklist"
        description="Your full study roadmap now lives in Firestore as realtime checklist items, and custom tasks can be added on top without bringing fake demo data back in."
      />

      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
        {summaryCards.map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            detail={card.detail}
            change={card.change}
            icon={card.icon}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_360px]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Add Custom Item"
            title="Extend the roadmap"
            description="Use this for personal additions that are not already in the imported learning plan."
          />

          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-slate-200">Task description</span>
              <input
                type="text"
                placeholder="Add a custom milestone or study item..."
                value={task}
                onChange={(event) => setTask(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
              />
            </label>

            <label>
              <span className="mb-2 block text-sm font-medium text-slate-200">Track</span>
              <select
                value={track}
                onChange={(event) => setTrack(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition focus:border-cyan-200/40 focus:bg-black/30"
              >
                {checklistTracks.map((option) => (
                  <option key={option} value={option} className="bg-slate-950 text-white">
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span className="mb-2 block text-sm font-medium text-slate-200">Priority</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition focus:border-cyan-200/40 focus:bg-black/30"
              >
                {priorityOptions.map((option) => (
                  <option key={option} value={option} className="bg-slate-950 text-white">
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="md:col-span-2">
              <span className="mb-2 block text-sm font-medium text-slate-200">Planned month</span>
              <select
                value={plannedMonth}
                onChange={(event) => setPlannedMonth(event.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition focus:border-cyan-200/40 focus:bg-black/30"
              >
                {roadmapMonths.map((option) => (
                  <option key={option} value={option} className="bg-slate-950 text-white">
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="md:col-span-2 flex items-center justify-center gap-2 rounded-3xl border border-cyan-200/20 bg-cyan-300/12 px-6 py-4 font-semibold text-cyan-50 transition hover:bg-cyan-300/18 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              {saving ? "Saving roadmap item..." : "Add custom roadmap item"}
            </button>
          </form>

          {error ? (
            <div className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
              Firebase error: {error}
            </div>
          ) : null}
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6">
          <SectionHeading
            eyebrow="Board Filters"
            title="Slice the roadmap"
            description="Use the month and search filters to reduce noise while you work."
          />

          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-3xl border border-white/10 bg-black/20 px-4 py-3">
              <Search className="h-4 w-4 text-cyan-200" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by topic, module, or level..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...roadmapMonths].map((month) => (
                <button
                  key={month}
                  type="button"
                  onClick={() => setActiveMonth(month)}
                  className={[
                    "rounded-full px-4 py-2 text-sm transition",
                    activeMonth === month
                      ? "border border-cyan-200/20 bg-cyan-300/12 text-cyan-50"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:text-white",
                  ].join(" ")}
                >
                  {month}
                </button>
              ))}
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel className="rounded-4xl p-6 sm:p-8">
        <SectionHeading
          eyebrow="Realtime Checklist"
          title="Imported roadmap by level and module"
          description="This is the actual Firestore-backed learning plan grouped by level. Click any item to mark it complete."
        />

        {loading ? (
          <p className="text-slate-300">Loading roadmap items...</p>
        ) : groupedItems.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-6 text-slate-300">
            No roadmap items match the current filter.
          </p>
        ) : (
          <div className="space-y-6">
            {groupedItems.map((levelGroup) => (
              <div key={`${levelGroup.levelNumber}-${levelGroup.levelTitle}`} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">
                      {levelGroup.plannedMonth}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      Level {levelGroup.levelNumber} // {levelGroup.levelTitle}
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                    {Array.from(levelGroup.modules.values()).flat().filter((item) => item.completed).length}/
                    {Array.from(levelGroup.modules.values()).flat().length} complete
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {Array.from(levelGroup.modules.entries()).map(([moduleTitle, moduleItems]) => (
                    <div key={moduleTitle} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h4 className="text-lg font-semibold text-white">{moduleTitle}</h4>
                        <span className="text-sm text-slate-300">
                          {moduleItems.filter((item) => item.completed).length}/{moduleItems.length}
                        </span>
                      </div>

                      <motion.ul layout className="space-y-3">
                        <AnimatePresence>
                          {moduleItems.map((taskItem) => (
                            <motion.li
                              key={taskItem.id}
                              layout
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -8 }}
                              className="rounded-2xl border border-white/10 bg-black/20 p-4"
                            >
                              <button
                                type="button"
                                onClick={() => toggleTask(taskItem)}
                                disabled={updatingTaskId === taskItem.id}
                                className="w-full text-left"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <div>
                                    <p
                                      className={[
                                        "text-base font-semibold",
                                        taskItem.completed
                                          ? "text-slate-400 line-through decoration-cyan-300/60"
                                          : "text-white",
                                      ].join(" ")}
                                    >
                                      {taskItem.title}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-2">
                                      <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-100">
                                        {taskItem.priority}
                                      </span>
                                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                                        {taskItem.source === "custom" ? "Custom" : "Imported"}
                                      </span>
                                    </div>
                                  </div>

                                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
                                    {updatingTaskId === taskItem.id
                                      ? "Syncing"
                                      : taskItem.completed
                                        ? "Completed"
                                        : "Tap to complete"}
                                  </span>
                                </div>
                              </button>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </motion.ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassPanel>
    </div>
  );
}

export default Checklist;

