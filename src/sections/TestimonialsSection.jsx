import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import { testimonials } from "../data/portfolioData";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="How mentors, peers, and collaborators describe the way I work."
          description="Designed as a glassmorphism carousel-style strip, with room to plug in a real slider later."
        />
        <div className="overflow-hidden">
          <div className="flex w-[200%] gap-6 animate-marquee">
            {[...testimonials, ...testimonials].map((item, index) => (
              <GlassCard key={`${item.name}-${index}`} className="min-w-[320px] flex-1">
                <p className="text-lg leading-8 text-white/75">“{item.quote}”</p>
                <div className="mt-6">
                  <p className="font-display text-xl font-semibold text-white">{item.name}</p>
                  <p className="mt-1 text-sm uppercase tracking-[0.24em] text-white/45">{item.role}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
