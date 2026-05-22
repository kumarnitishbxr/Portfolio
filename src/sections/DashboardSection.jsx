import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { dashboard } from "../data/portfolioData";

export default function DashboardSection() {
  return (
    <section id="dashboard" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Live Stats"
          title="A dashboard-style snapshot of coding momentum, contribution habits, and learning output."
          description="The current implementation is UI-ready for connecting GitHub, LeetCode, and other live APIs."
        />
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard>
            <div className="grid gap-4 sm:grid-cols-2">
              {dashboard.map((item) => (
                <div key={item.label} className="rounded-[22px] border border-white/10 bg-white/5 p-5">
                  <div className="inline-flex rounded-2xl bg-accent-blue/15 p-3 text-accent-cyan">
                    <item.icon />
                  </div>
                  <p className="mt-4 font-display text-3xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-sm text-white/55">{item.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Visualization Layer</p>
            <div className="mt-6 h-72 rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(95,124,255,0.12),rgba(255,255,255,0.03))] p-6">
              <div className="flex h-full items-end gap-4">
                {[55, 72, 68, 92, 81, 88, 96].map((height, index) => (
                  <div key={height} className="flex-1">
                    <div
                      className="rounded-t-2xl bg-gradient-to-t from-accent-blue to-accent-cyan"
                      style={{ height: `${height}%` }}
                    />
                    <p className="mt-3 text-center text-xs text-white/45">W{index + 1}</p>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
