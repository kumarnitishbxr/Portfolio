import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { achievements } from "../data/portfolioData";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Achievement Archive"
          title="Recognition, momentum, and visible proof that the work translates into outcomes."
          description="This blends awards, certifications, and milestone evidence into one premium archive."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {achievements.map((item) => (
            <GlassCard key={item.label}>
              <div className="rounded-2xl bg-accent-blue/10 p-3 text-accent-cyan">
                <item.icon />
              </div>
              <p className="mt-5 font-display text-4xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.26em] text-white/45">{item.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
