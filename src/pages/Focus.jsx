import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles } from "lucide-react";
import { doc, increment, runTransaction, serverTimestamp, setDoc } from "firebase/firestore";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import { defaultFocusState, focusPresets, moodOptions } from "../data/constants";
import db from "../firebase/firestore";
import { useFirestoreDocument } from "../hooks/useFirestoreDocument";

function FocusTimerPanel({ completedSessions, onSessionComplete, selectedPreset }) {
  const totalSeconds = (selectedPreset?.minutes ?? 25) * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          setIsRunning(false);
          onSessionComplete();
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, onSessionComplete]);

  const progress = Math.round(((totalSeconds - secondsLeft) / totalSeconds) * 100);
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const resetTimer = () => {
    setSecondsLeft(totalSeconds);
    setIsRunning(false);
  };

  return (
    <GlassPanel className="rounded-4xl p-8 sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">
            Active Timer
          </p>
          <h1 className="mt-4 font-['Space_Grotesk'] text-5xl font-bold text-white sm:text-6xl">
            {minutes}:{seconds}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
            {selectedPreset?.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setIsRunning((current) => !current)}
              className="flex items-center gap-2 rounded-3xl border border-cyan-200/20 bg-cyan-300/12 px-5 py-3 font-semibold text-cyan-50 transition hover:bg-cyan-300/18"
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {isRunning ? "Pause session" : "Start session"}
            </button>

            <button
              type="button"
              onClick={resetTimer}
              className="flex items-center gap-2 rounded-3xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div
            className="flex h-56 w-56 items-center justify-center rounded-full border border-white/10 p-4 shadow-[0_0_50px_rgba(34,211,238,0.12)]"
            style={{
              background: `conic-gradient(#67e8f9 ${progress}%, rgba(15, 23, 42, 0.55) ${progress}% 100%)`,
            }}
          >
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-slate-950/90 text-center">
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Progress</p>
              <p className="mt-3 text-4xl font-semibold text-white">{progress}%</p>
              <p className="mt-2 text-sm text-slate-300">{selectedPreset?.name}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-500">
                {completedSessions} complete today
              </p>
            </div>
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}

function Focus() {
  const { data: liveFocusState } = useFirestoreDocument("focusStates", "main", defaultFocusState);
  const focusDocRef = doc(db, "focusStates", "main");
  const selectedPreset =
    focusPresets.find((preset) => preset.id === liveFocusState?.selectedPresetId) ?? focusPresets[1];

  const saveFocusState = async (partialState) => {
    await setDoc(
      focusDocRef,
      {
        ...partialState,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  };

  const rituals = liveFocusState?.rituals || defaultFocusState.rituals;
  const completedSessions = liveFocusState?.completedSessions ?? 0;
  const currentMood = liveFocusState?.mood ?? defaultFocusState.mood;

  const toggleRitual = (label) => {
    void runTransaction(db, async (transaction) => {
      const snapshot = await transaction.get(focusDocRef);
      const currentState = snapshot.exists() ? snapshot.data() : defaultFocusState;
      const currentRituals = currentState.rituals ?? defaultFocusState.rituals;
      const nextState = currentRituals.map((item) =>
        item.label === label ? { ...item, checked: !item.checked } : item,
      );

      transaction.set(
        focusDocRef,
        {
          rituals: nextState,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    });
  };

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Focus Mode"
        title="Realtime focus state with Firestore persistence"
        description="Mood, ritual checks, selected preset, and completed sessions are now saved in the focus state document instead of being demo-only UI."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_380px]">
        <div className="space-y-4">
          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Preset Lane"
              title="Choose the session profile"
              description="Preset selection is saved to Firestore."
            />

            <div className="flex flex-wrap gap-3">
              {focusPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    void saveFocusState({ selectedPresetId: preset.id });
                  }}
                  className={[
                    "rounded-full px-4 py-2 text-sm transition",
                    selectedPreset?.id === preset.id
                      ? "border border-cyan-200/20 bg-cyan-300/12 text-cyan-50"
                      : "border border-white/10 bg-white/5 text-slate-300 hover:text-white",
                  ].join(" ")}
                >
                  {preset.name} // {preset.minutes}m
                </button>
              ))}
            </div>
          </GlassPanel>

          <FocusTimerPanel
            key={selectedPreset?.id}
            completedSessions={completedSessions}
            onSessionComplete={() => {
              void saveFocusState({ completedSessions: increment(1) });
            }}
            selectedPreset={selectedPreset}
          />
        </div>

        <GlassPanel className="rounded-4xl p-6">
          <SectionHeading
            eyebrow="Session Stats"
            title="Focus telemetry"
            description="These values are all backed by the focus state document."
          />

          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Completed today</p>
              <p className="mt-3 text-3xl font-semibold text-white">{completedSessions}</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Current mood</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {moodOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      void saveFocusState({ mood: option });
                    }}
                    className={[
                      "rounded-full px-3 py-2 text-sm transition",
                      currentMood === option
                        ? "border border-cyan-200/20 bg-cyan-300/12 text-cyan-50"
                        : "border border-white/10 bg-white/5 text-slate-300 hover:text-white",
                    ].join(" ")}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
              <div className="flex items-center gap-2 text-cyan-100">
                <Sparkles className="h-4 w-4" />
                <p className="text-sm font-semibold">Focus mantra</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                {liveFocusState?.mantra || defaultFocusState.mantra}
              </p>
            </div>
          </div>
        </GlassPanel>
      </div>

      <GlassPanel className="rounded-4xl p-6 sm:p-8">
        <SectionHeading
          eyebrow="Pre-Flight Ritual"
          title="Keep the environment clean before deep work"
          description="Each ritual checkbox writes back to Firestore."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {rituals.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => toggleRitual(item.label)}
              className={[
                "rounded-3xl border p-5 text-left transition",
                item.checked
                  ? "border-cyan-200/20 bg-cyan-300/10 text-cyan-50"
                  : "border-white/10 bg-black/20 text-slate-300 hover:text-white",
              ].join(" ")}
            >
              <p className="text-sm font-semibold">{item.label}</p>
              <p className="mt-2 text-xs uppercase tracking-[0.25em]">
                {item.checked ? "Armed" : "Pending"}
              </p>
            </button>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

export default Focus;

