import { motion } from "framer-motion";
import { FiAward, FiBookOpen, FiBriefcase, FiCheckCircle, FiDownload, FiFileText, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const icons = [FiBookOpen, FiBriefcase, FiAward, FiCheckCircle, FiMapPin];

export default function RecruiterAtAGlance() {
  return (
    <section className="py-8">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] border border-accent-cyan/30 bg-gradient-to-br from-base-900/90 via-base-950/95 to-base-900/90 p-6 shadow-glow backdrop-blur-xl md:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Left Column: Heading & Availability Badge */}
            <div className="max-w-xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                {profile.availability}
              </div>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Recruiter Quick Scan
              </h2>
              <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                Key candidate qualifications, core tech stack, and background summarized for hiring managers and recruiters.
              </p>
            </div>

            {/* Right Column: CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton href={profile.resumeUrl}>
                <FiDownload className="mr-2" /> Download Resume PDF
              </MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                <FiFileText className="mr-2" /> Contact Candidate
              </a>
            </div>
          </div>

          {/* Grid of Highlight Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {profile.recruiterHighlights.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-accent-cyan/40 hover:bg-white/[0.07]"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div className="rounded-lg bg-accent-blue/20 p-2 text-accent-cyan">
                      <Icon className="text-sm" />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-wider text-white/50">
                      {item.label}
                    </span>
                  </div>
                  <p className="font-display text-base font-semibold text-white">{item.value}</p>
                  <p className="mt-1 text-xs text-white/60">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
