import { useEffect, useMemo, useRef, useState } from "react";
import { Clock3, NotebookPen, Plus, Search, Tag } from "lucide-react";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import GlassPanel from "../components/GlassPanel";
import SectionHeading from "../components/SectionHeading";
import { defaultBlogDraft } from "../data/constants";
import db from "../firebase/firestore";
import { useFirestoreCollection } from "../hooks/useFirestoreCollection";
import { useFirestoreDocument } from "../hooks/useFirestoreDocument";
import { formatDateLabel } from "../utils/liveData";

function Blog() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [draftBuffer, setDraftBuffer] = useState(null);
  const draftSaveTimeoutRef = useRef(null);
  const draftSaveVersionRef = useRef(0);
  const draftSnapshotRef = useRef(defaultBlogDraft);
  const { data: blogPosts } = useFirestoreCollection("blogPosts", {
    fallback: [],
    orderField: "createdAt",
    orderDirection: "desc",
  });
  const { data: blogDraft } = useFirestoreDocument("drafts", "blog", defaultBlogDraft);

  const draft = draftBuffer ?? blogDraft ?? defaultBlogDraft;

  useEffect(() => {
    draftSnapshotRef.current = draft;
  }, [draft]);

  useEffect(() => {
    if (draftBuffer === null) {
      return undefined;
    }

    const saveVersion = ++draftSaveVersionRef.current;

    if (draftSaveTimeoutRef.current) {
      window.clearTimeout(draftSaveTimeoutRef.current);
    }

    draftSaveTimeoutRef.current = window.setTimeout(() => {
      if (draftSaveVersionRef.current !== saveVersion) {
        return;
      }

      void setDoc(
        doc(db, "drafts", "blog"),
        {
          ...draftSnapshotRef.current,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    }, 400);

    return () => {
      if (draftSaveTimeoutRef.current) {
        window.clearTimeout(draftSaveTimeoutRef.current);
      }
    };
  }, [draftBuffer]);

  const categories = useMemo(
    () => ["All", ...new Set(blogPosts.map((entry) => entry.category).filter(Boolean))],
    [blogPosts],
  );

  const filteredEntries = blogPosts.filter((entry) => {
    const categoryMatch = activeCategory === "All" || entry.category === activeCategory;
    const queryMatch =
      query.trim() === "" ||
      `${entry.title} ${entry.content} ${(entry.tags || []).join(" ")}`.toLowerCase().includes(query.toLowerCase());

    return categoryMatch && queryMatch;
  });

  const handleDraftChange = (field, value) => {
    setDraftBuffer({
      ...draft,
      [field]: value,
    });
  };

  const handlePublish = async () => {
    const title = draft.title?.trim();
    const content = draft.content?.trim();

    if (!title || !content || saving) {
      return;
    }

    try {
      draftSaveVersionRef.current += 1;
      if (draftSaveTimeoutRef.current) {
        window.clearTimeout(draftSaveTimeoutRef.current);
        draftSaveTimeoutRef.current = null;
      }

      setSaving(true);
      setError("");

      const tags = (draft.tagsText || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      await addDoc(collection(db, "blogPosts"), {
        title,
        category: draft.category?.trim() || "Dev Log",
        content,
        tags,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      await setDoc(
        doc(db, "drafts", "blog"),
        {
          ...defaultBlogDraft,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );

      setDraftBuffer(defaultBlogDraft);
    } catch (firebaseError) {
      setError(firebaseError.message);
    } finally {
      setSaving(false);
    }
  };

  const totalWords = draft.content?.trim() ? draft.content.trim().split(/\s+/).length : 0;
  const uniqueTags = Array.from(new Set(blogPosts.flatMap((entry) => entry.tags || [])));
  const featuredEntry = filteredEntries[0];

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Developer Journal"
        title="Write, save drafts, and publish real blog posts"
        description="This page now works only with live Firestore blog data. Drafts are auto-saved and the publish button creates real blog documents."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_380px]">
        <GlassPanel className="rounded-4xl p-8 sm:p-10" hover>
          {featuredEntry ? (
            <>
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-cyan-200/80">
                <span>{featuredEntry.category}</span>
                <span className="text-slate-500">{formatDateLabel(featuredEntry.createdAt)}</span>
                <span className="text-slate-500">
                  {Math.max(1, Math.ceil((featuredEntry.content?.split(/\s+/).length || 0) / 180))} min read
                </span>
              </div>

              <h1 className="mt-5 font-['Space_Grotesk'] text-4xl font-bold leading-tight text-white sm:text-5xl">
                {featuredEntry.title}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-300">
                {featuredEntry.content?.slice(0, 220) || "No content yet."}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(featuredEntry.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-6 text-slate-300">
              No published blogs yet. Use the editor on the right to create your first post.
            </div>
          )}
        </GlassPanel>

        <GlassPanel className="rounded-4xl p-6">
          <SectionHeading
            eyebrow="Editor"
            title="Create a new blog"
            description="Title, category, tags, and content are stored in Firestore."
          />

          <div className="space-y-4">
            <input
              type="text"
              value={draft.title || ""}
              onChange={(event) => handleDraftChange("title", event.target.value)}
              placeholder="Blog title"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />

            <input
              type="text"
              value={draft.category || ""}
              onChange={(event) => handleDraftChange("category", event.target.value)}
              placeholder="Category"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />

            <input
              type="text"
              value={draft.tagsText || ""}
              onChange={(event) => handleDraftChange("tagsText", event.target.value)}
              placeholder="Tags separated by commas"
              className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
            />

            <textarea
              value={draft.content || ""}
              onChange={(event) => handleDraftChange("content", event.target.value)}
              className="h-56 w-full rounded-3xl border border-white/10 bg-black/20 p-4 text-sm leading-7 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-200/40 focus:bg-black/30"
              placeholder="Write your progress reflection, dev log, or technical note..."
            />

            <button
              type="button"
              onClick={handlePublish}
              disabled={saving}
              className="flex w-full items-center justify-center gap-2 rounded-3xl border border-cyan-200/20 bg-cyan-300/12 px-5 py-3 font-semibold text-cyan-50 transition hover:bg-cyan-300/18 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              {saving ? "Publishing..." : "Publish new blog"}
            </button>

            {error ? (
              <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100">
                Firebase error: {error}
              </div>
            ) : null}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Words</p>
              <p className="mt-2 text-lg font-semibold text-white">{totalWords}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Posts</p>
              <p className="mt-2 text-lg font-semibold text-white">{blogPosts.length}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Draft</p>
              <p className="mt-2 text-lg font-semibold text-white">Auto-saved</p>
            </div>
          </div>
        </GlassPanel>
      </div>

        <GlassPanel className="rounded-4xl p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 items-center gap-3 rounded-3xl border border-white/10 bg-black/20 px-4 py-3">
              <Search className="h-4 w-4 text-cyan-200" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title, content, or tag..."
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
              />
            </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={[
                  "rounded-full px-4 py-2 text-sm transition",
                  activeCategory === category
                    ? "border border-cyan-200/20 bg-cyan-300/12 text-cyan-50"
                    : "border border-white/10 bg-white/5 text-slate-300 hover:text-white",
                ].join(" ")}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </GlassPanel>

      <div className="grid gap-6 2xl:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <GlassPanel className="rounded-4xl p-6 sm:p-8">
          <SectionHeading
            eyebrow="Published Posts"
            title="Realtime blog archive"
            description="Only published Firestore posts appear here."
          />

          <div className="grid gap-4">
            {filteredEntries.length === 0 ? (
              <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-5 text-slate-300">
                No blog posts match the current filter.
              </p>
            ) : (
              filteredEntries.map((entry) => (
                <div key={entry.id} className="rounded-3xl border border-white/10 bg-black/20 p-5">
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.25em] text-slate-400">
                    <span className="text-cyan-200/80">{entry.category}</span>
                    <span>{formatDateLabel(entry.createdAt)}</span>
                    <span>{Math.max(1, Math.ceil((entry.content?.split(/\s+/).length || 0) / 180))} min</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-white">{entry.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{entry.content}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(entry.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </GlassPanel>

        <div className="space-y-6">
          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Journal Stats"
              title="Live writing metrics"
              description="These cards are driven by the current Firestore blog collection."
            />

            <div className="space-y-4">
              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <NotebookPen className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-lg font-semibold text-white">{blogPosts.length} total posts</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Publish developer logs, project reflections, and technical notes from one place.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
                <Clock3 className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-lg font-semibold text-white">
                  {blogPosts.length > 0 ? formatDateLabel(blogPosts[0].createdAt) : "No posts yet"}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Latest publication timestamp from the live collection.
                </p>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="rounded-4xl p-6">
            <SectionHeading
              eyebrow="Tag Cluster"
              title="Live tags"
              description="Built directly from published posts."
            />

            <div className="flex flex-wrap gap-3">
              {uniqueTags.length === 0 ? (
                <p className="rounded-3xl border border-dashed border-white/12 bg-black/10 p-4 text-sm text-slate-300">
                  Add tags when publishing blogs and they will appear here.
                </p>
              ) : (
                uniqueTags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-2 rounded-full border border-cyan-200/18 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-50"
                  >
                    <Tag className="h-3.5 w-3.5" />
                    {tag}
                  </span>
                ))
              )}
            </div>
          </GlassPanel>
        </div>
      </div>
    </div>
  );
}

export default Blog;

