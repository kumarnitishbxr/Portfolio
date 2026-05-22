import AnimatedCounter from "./AnimatedCounter";
import GlassCard from "./GlassCard";

export default function StatCard({ value, label, suffix }) {
  return (
    <GlassCard className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/15 via-transparent to-accent-cyan/10" />
      <div className="relative">
        <p className="font-display text-3xl font-semibold text-white">
          <AnimatedCounter value={value} suffix={suffix} />
        </p>
        <p className="mt-2 text-sm uppercase tracking-[0.24em] text-white/50">{label}</p>
      </div>
    </GlassCard>
  );
}
