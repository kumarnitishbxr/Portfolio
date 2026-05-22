import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { writings } from "../data/portfolioData";

export default function WritingsSection() {
  return (
    <section id="writings" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Research & Thoughts"
          title="Notes, essays, and reflections that reveal how I think beyond the final code."
          description="This area is ready for markdown-backed blog integration when you add a content pipeline."
        />
        <div className="grid gap-6 xl:grid-cols-3">
          {writings.map((item) => (
            <GlassCard key={item.title}>
              <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">{item.tag}</p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-white/65">{item.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-white/45">
                <span>{item.readTime}</span>
                <span>Reading progress UI ready</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
