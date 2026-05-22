import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import OrbitSkills from "../components/OrbitSkills";
import { skills } from "../data/portfolioData";

export default function SkillsSection() {
  return (
    <section id="skills" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical breadth, product sensitivity, and a strong preference for shipping real things."
          description="This section is built like a command center rather than a flat skills list."
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <GlassCard className="flex items-center justify-center">
            <OrbitSkills />
          </GlassCard>
          <div className="grid gap-6">
            {skills.map((group) => (
              <GlassCard key={group.category}>
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-accent-blue/15 p-3 text-accent-cyan">
                    <group.icon />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">{group.category}</h3>
                </div>
                <div className="mt-5 space-y-4">
                  {group.items.map((item) => (
                    <div key={item.name}>
                      <div className="mb-2 flex items-center justify-between text-sm text-white/65">
                        <span>{item.name}</span>
                        {/* <span>{item.level}%</span> */}
                      </div>
                      {/* <div className="h-2 rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple"
                          style={{ width: `${item.level}%` }}
                        />
                      </div> */}
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
