import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { certifications } from "../data/portfolioData";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Certifications"
          title="Formal learning milestones that strengthened the practical work."
          description="Presented as a horizontal-feeling showcase with room for real certificate thumbnails and verification links."
        />
        <div className="grid gap-6 xl:grid-cols-3">
          {certifications.map((item) => (
            <GlassCard key={item.title}>
              <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-accent-blue/20 to-accent-cyan/10 p-5">
                <div className="h-40 rounded-[20px] border border-white/10 bg-base-900/80" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/55">
                {item.issuer} • {item.date}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                    {skill}
                  </span>
                ))}
              </div>
              <a href={item.link} className="mt-5 inline-flex text-sm font-semibold text-accent-cyan">
                Verification link
              </a>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
