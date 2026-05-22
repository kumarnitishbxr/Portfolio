import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";

const items = [
  {
    title: "National AI Hackathon",
    result: "Finalist",
    detail: "Built an AI-first prototype under tight time constraints with a cross-functional team."
  },
  {
    title: "Campus Innovation Sprint",
    result: "Top Team",
    detail: "Delivered a polished working demo, pitch, and user flow in a rapid collaboration environment."
  },
  {
    title: "Product Design Challenge",
    result: "Special Mention",
    detail: "Stood out for combining functionality with strong presentation and interface clarity."
  }
];

export default function HackathonsSection() {
  return (
    <section id="hackathons" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Hackathons & Competitions"
          title="Where urgency, collaboration, and execution quality were tested in public."
          description="This section is less about trophies alone and more about how momentum was built under pressure."
        />
        <div className="grid gap-6 xl:grid-cols-3">
          {items.map((item) => (
            <GlassCard key={item.title}>
              <div className="inline-flex rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-accent-cyan">
                {item.result}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 text-white/65">{item.detail}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
