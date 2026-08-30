function ProgressCard({ skill, progress, domain, xp }) {
  return (
    <div className="rounded-3xl border border-white/8 bg-black/20 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-white">{skill}</p>
          {domain ? <p className="mt-1 text-sm text-slate-300">{domain}</p> : null}
        </div>

        <div className="text-right">
          <p className="text-base font-semibold text-cyan-200">{progress}%</p>
          {xp ? <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-400">{xp}</p> : null}
        </div>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/6">
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,rgba(103,232,249,0.95),rgba(96,165,250,0.9),rgba(192,132,252,0.9))] shadow-[0_0_24px_rgba(103,232,249,0.35)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default ProgressCard;
