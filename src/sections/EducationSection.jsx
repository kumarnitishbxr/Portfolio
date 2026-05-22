import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { education } from "../data/portfolioData";

export default function EducationSection() {
  return (
    <section id="education" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundations that supported the technical journey."
          description="Structured learning provided the theory; projects and competitions turned it into confidence."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          {education.map((item) => (
            <GlassCard key={item.institution}>
              <p className="text-sm uppercase tracking-[0.26em] text-accent-cyan/75">{item.duration}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{item.institution}</h3>
              <p className="mt-2 text-white/70">{item.degree}</p>
              <p className="mt-4 inline-flex rounded-full border border-white/10 px-4 py-2 text-sm text-white/65">
                {item.grade}
              </p>
              <div className="mt-6">
                <p className="text-xs uppercase tracking-[0.28em] text-white/45">Relevant Coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.coursework.map((course) => (
                    <span key={course} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {item.achievements.map((achievement) => (
                  <div key={achievement} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/65">
                    {achievement}
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
