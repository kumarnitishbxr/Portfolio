import { motion } from "framer-motion";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import HeroCanvas from "../components/HeroCanvas";
import MagneticButton from "../components/MagneticButton";
import SocialLinks from "../components/SocialLinks";
import { profile } from "../data/portfolioData";
import { useTypewriter } from "../hooks/useTypewriter";

const heroTech = ["React", "OpenAI", "Node.js", "Three.js"];

export default function HeroSection() {
  const typedRole = useTypewriter(profile.roles);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <HeroCanvas />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,5,13,0.2),rgba(4,5,13,0.86)_72%)]" />

      <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-sm font-semibold uppercase tracking-[0.34em] text-accent-cyan/80"
          >
            Digital Identity Platform
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05 }}
            className="font-display text-5xl font-semibold leading-none text-white sm:text-6xl lg:text-8xl"
          >
            {profile.name}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12 }}
            className="mt-6 text-xl font-medium text-white/80 sm:text-2xl"
          >
            <span className="gradient-text">{typedRole}</span>
            <span className="ml-1 inline-block h-7 w-px animate-pulse bg-white/80 align-middle" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18 }}
            className="mt-8 max-w-2xl text-lg leading-8 text-white/65 sm:text-xl"
          >
            {profile.heroBlurb}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton href="#journey">
              Explore My Journey <FiArrowDownRight className="ml-2" />
            </MagneticButton>
            <MagneticButton href={profile.resumeUrl} secondary>
              <FiDownload className="mr-2" />
              Download Resume
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[36px] bg-gradient-to-br from-accent-purple/20 via-accent-blue/10 to-accent-cyan/20 blur-3xl" />
          <div className="glass-panel relative rounded-[36px] p-6 shadow-glow">
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 via-accent-blue/10 to-accent-cyan/10 p-6">
              <div className="absolute -right-8 top-6 h-28 w-28 rounded-full bg-accent-cyan/25 blur-3xl" />
              <div className="absolute -left-8 bottom-0 h-24 w-24 rounded-full bg-accent-purple/30 blur-3xl" />
              <div className="flex flex-col gap-6">
                <div className="rounded-[24px] border border-white/10 bg-base-900/70 p-8">
                  <div className="mx-auto aspect-square max-w-[260px] overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(83,248,255,0.28),rgba(17,20,39,0.9)_58%)] shadow-soft">
                    <img
                      src={profile.image}
                      alt={profile.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {heroTech.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/70"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
