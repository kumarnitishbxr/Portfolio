import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import StatCard from "../components/StatCard";
import { about } from "../data/portfolioData";

export default function AboutSection() {
  return (
    <section id="about" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Biography"
          title="A personal story shaped by curiosity, systems thinking, and the need to build meaningful technology."
          description="This section blends the clarity of a modern profile with the depth of a living personal archive."
        />

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <GlassCard className="space-y-6">
            <p className="text-lg leading-8 text-white/75">{about.intro}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Mission</p>
                <p className="mt-2 text-white/65">{about.mission}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Vision</p>
                <p className="mt-2 text-white/65">{about.vision}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Learning Philosophy</p>
                <p className="mt-2 text-white/65">{about.philosophy}</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Mindset Quote</p>
                <p className="mt-2 text-white/65">“{about.quote}”</p>
              </div>
            </div>
          </GlassCard>

          <div className="grid gap-6">
            <GlassCard>
              <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Fun Facts</p>
              <div className="mt-4 grid gap-3">
                {about.funFacts.map((fact) => (
                  <div key={fact} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/70">
                    {fact}
                  </div>
                ))}
              </div>
            </GlassCard>
            <GlassCard>
              <p className="text-sm uppercase tracking-[0.24em] text-accent-cyan/75">Personality Highlights</p>
              <div className="mt-4 space-y-4">
                {about.personality.map((item) => (
                  <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-1 rounded-xl bg-accent-blue/15 p-3 text-accent-cyan">
                        <item.icon />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-white/60">{item.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {about.stats.map((item) => (
            <StatCard key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
