import GlassCard from "./GlassCard";

export default function TimelineCard({ item }) {
  return (
    <div className="relative grid gap-5 md:grid-cols-[120px_1fr]">
      <div className="relative">
        <div className="absolute left-[11px] top-8 h-full w-px bg-gradient-to-b from-accent-cyan/60 to-transparent" />
        <div className="relative inline-flex h-6 w-6 items-center justify-center rounded-full border border-accent-cyan/50 bg-base-900">
          <div className="h-2.5 w-2.5 rounded-full bg-accent-cyan" />
        </div>
        <p className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-accent-cyan/75">{item.year}</p>
      </div>
      <GlassCard>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-white/45">{item.tag}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">{item.title}</h3>
          </div>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55">Milestone</span>
        </div>
        <p className="mt-4 text-white/75">{item.summary}</p>
        <p className="mt-3 text-sm leading-7 text-white/55">{item.detail}</p>
      </GlassCard>
    </div>
  );
}
