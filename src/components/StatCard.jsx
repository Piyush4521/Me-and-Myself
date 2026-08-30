import { motion } from "framer-motion";

function StatCard({ title, value, detail, change, icon: Icon }) {
  return (
    <motion.div
      className="glass-panel relative overflow-hidden rounded-3xl p-6"
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-x-8 top-0 h-24 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-300">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {value}
          </p>
        </div>

        {Icon ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.16)]">
            <Icon className="h-5 w-5" />
          </div>
        ) : null}
      </div>

      {detail ? <p className="relative mt-4 text-sm leading-6 text-slate-300">{detail}</p> : null}
      {change ? (
        <p className="relative mt-3 text-xs font-medium uppercase tracking-[0.25em] text-cyan-200/80">
          {change}
        </p>
      ) : null}
    </motion.div>
  );
}

export default StatCard;
