import { useMemo, useState } from "react";
import { Globe2, GraduationCap, MapPin, Save } from "lucide-react";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import { defaultProfile } from "../data/constants";
import db from "../firebase/firestore";
import { useFirestoreDocument } from "../hooks/useFirestoreDocument";

function Profile() {
  const { data: liveProfile } = useFirestoreDocument("profiles", "main", defaultProfile);
  const [profileBuffer, setProfileBuffer] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formState = useMemo(
    () =>
      profileBuffer ?? {
        ...defaultProfile,
        ...liveProfile,
        skills: (liveProfile?.skills || []).join(", "),
        highlights: (liveProfile?.highlights || []).join("\n"),
        achievements: (liveProfile?.achievements || []).join("\n"),
        socials: (liveProfile?.socials || []).join("\n"),
      },
    [liveProfile, profileBuffer],
  );

  const updateField = (field, value) => {
    setProfileBuffer((current) => ({
      ...(current ?? formState),
      [field]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setError("");

      await setDoc(
        doc(db, "profiles", "main"),
        {
          name: formState.name.trim(),
          role: formState.role.trim(),
          location: formState.location.trim(),
          mission: formState.mission.trim(),
          education: formState.education.trim(),
          ambition: formState.ambition.trim(),
          skills: formState.skills
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),
          highlights: formState.highlights
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          achievements: formState.achievements
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          socials: formState.socials
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      setProfileBuffer(null);
    } catch (firebaseError) {
      setError(firebaseError.message);
    } finally {
      setSaving(false);
    }
  };

  const previewSkills = (liveProfile?.skills || []).slice(0, 12);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Digital Identity"
        title="Real profile data stored in Firestore"
        description="This page no longer shows a fake portfolio card. Edit the fields below and the live preview updates from the Firestore profile document."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.05fr)_420px]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Profile Editor"
            title="Save your actual details"
            description="Use one line per highlight, achievement, or social link."
          />

          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              value={formState.name || ""}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder="Name"
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <input
              type="text"
              value={formState.role || ""}
              onChange={(event) => updateField("role", event.target.value)}
              placeholder="Role"
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <input
              type="text"
              value={formState.location || ""}
              onChange={(event) => updateField("location", event.target.value)}
              placeholder="Location"
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <input
              type="text"
              value={formState.education || ""}
              onChange={(event) => updateField("education", event.target.value)}
              placeholder="Education"
              className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.mission || ""}
              onChange={(event) => updateField("mission", event.target.value)}
              placeholder="Mission"
              className="md:col-span-2 h-28 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.ambition || ""}
              onChange={(event) => updateField("ambition", event.target.value)}
              placeholder="Long-term ambition"
              className="md:col-span-2 h-28 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.skills || ""}
              onChange={(event) => updateField("skills", event.target.value)}
              placeholder="Skills separated by commas"
              className="md:col-span-2 h-24 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.highlights || ""}
              onChange={(event) => updateField("highlights", event.target.value)}
              placeholder="One highlight per line"
              className="h-36 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.achievements || ""}
              onChange={(event) => updateField("achievements", event.target.value)}
              placeholder="One achievement per line"
              className="h-36 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
            <textarea
              value={formState.socials || ""}
              onChange={(event) => updateField("socials", event.target.value)}
              placeholder="One social or link per line"
              className="md:col-span-2 h-24 rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="mt-4 flex items-center gap-2 rounded-3xl border border-cyan-200/20 bg-cyan-300/12 px-5 py-3 font-semibold text-cyan-50 transition hover:bg-cyan-300/18 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving profile..." : "Save profile"}
          </button>

          {error ? (
            <div className="mt-4 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
              Firebase error: {error}
            </div>
          ) : null}
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-8 sm:p-10" hover>
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-cyan-200/70">
            Live Preview
          </p>

          <div className="mt-6 flex flex-col gap-6">
            <div className="flex h-28 w-28 items-center justify-center rounded-4xl border border-cyan-200/20 bg-[linear-gradient(145deg,rgba(34,211,238,0.18),rgba(192,132,252,0.16))] text-4xl font-bold text-white shadow-[0_0_50px_rgba(34,211,238,0.18)]">
              {(liveProfile?.name || "?").slice(0, 1).toUpperCase()}
            </div>

            <div>
              <h1 className="font-['Space_Grotesk'] text-4xl font-bold text-white sm:text-5xl">
                {liveProfile?.name || "Add your name"}
              </h1>
              <p className="mt-3 text-xl text-cyan-100">{liveProfile?.role || "Add your role"}</p>
              <p className="mt-5 text-base leading-8 text-slate-300">
                {liveProfile?.mission || "Add your mission statement to turn this into your real identity card."}
              </p>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <MapPin className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">Base</p>
                <p className="mt-2 text-lg font-semibold text-white">{liveProfile?.location || "Add location"}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <GraduationCap className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">Education</p>
                <p className="mt-2 text-lg font-semibold text-white">{liveProfile?.education || "Add education"}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                <Globe2 className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-sm uppercase tracking-[0.25em] text-slate-400">Ambition</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {liveProfile?.ambition || "Add your long-term goal here."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {previewSkills.length === 0 ? (
                <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  No skills saved yet
                </span>
              ) : (
                previewSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-cyan-200/18 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-50"
                  >
                    {skill}
                  </span>
                ))
              )}
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

export default Profile;

