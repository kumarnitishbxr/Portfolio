import { FiGithub, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiTwitter } from "react-icons/fi";
import SectionHeading from "../components/SectionHeading";
import GlassCard from "../components/GlassCard";
import MagneticButton from "../components/MagneticButton";
import { profile } from "../data/portfolioData";

const contactLinks = [
  { label: "Email", value: profile.email, icon: FiMail },
  { label: "LinkedIn", value: "linkedin.com/in/your-profile", icon: FiLinkedin },
  { label: "GitHub", value: "github.com/your-profile", icon: FiGithub },
  { label: "Instagram", value: "instagram.com/your-profile", icon: FiInstagram }
];

export default function ContactSection() {
  return (
    <section id="contact" className="section-spacing pb-28">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Open to ambitious teams, meaningful collaborations, and opportunities that value both craft and momentum."
          description="This final section closes the experience with a premium collaboration surface rather than a plain form."
        />
        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              {profile.availability}
            </div>
            <div className="space-y-3">
              {contactLinks.map((item) => (
                <div key={item.label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                  <div className="rounded-xl bg-accent-blue/15 p-3 text-accent-cyan">
                    <item.icon />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-white/45">{item.label}</p>
                    <p className="mt-1 text-white/75">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-[24px] border border-white/10 bg-[radial-gradient(circle_at_center,rgba(83,248,255,0.18),rgba(255,255,255,0.02)_65%)] p-6">
              <div className="flex items-center gap-3">
                <FiMapPin className="text-accent-cyan" />
                <p className="text-white/65">Interactive map placeholder: {profile.location}</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <form className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  id="name"
                  aria-label="Your name"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-white/30"
                  placeholder="Your name"
                />
                <input
                  id="email"
                  type="email"
                  aria-label="Your email"
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-white/30"
                  placeholder="Your email"
                />
              </div>
              <input
                id="topic"
                aria-label="Opportunity topic"
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-white/30"
                placeholder="Opportunity / collaboration topic"
              />
              <textarea
                id="message"
                rows="6"
                aria-label="Message"
                className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4 text-white outline-none placeholder:text-white/30"
                placeholder="Tell me what you're building, hiring for, or exploring."
              />
              <div className="flex flex-wrap gap-4">
                <MagneticButton href="mailto:nitish@example.com">Start the conversation</MagneticButton>
                <MagneticButton href={profile.resumeUrl} secondary>
                  Download Resume
                </MagneticButton>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
