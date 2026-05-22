import SectionHeading from "../components/SectionHeading";
import TimelineCard from "../components/TimelineCard";
import { timeline } from "../data/portfolioData";

export default function JourneySection() {
  return (
    <section id="journey" className="section-spacing">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Visual Journey"
          title="An evolving timeline of learning, pressure, risk, and the moments that turned interest into identity."
          description="The journey is presented as an emotional map: not just what happened, but how each stage changed the builder behind the work."
        />

        <div className="space-y-8">
          {timeline.map((item) => (
            <TimelineCard key={`${item.year}-${item.title}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
