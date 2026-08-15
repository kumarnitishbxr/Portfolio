import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import MagneticButton from "../components/MagneticButton";
import SocialLinks from "../components/SocialLinks";
import { profile } from "../data/portfolioData";
import { useTypewriter } from "../hooks/useTypewriter";

const HeroCanvas = lazy(() => import("../components/HeroCanvas"));

export default function HeroSection() {
  const typedRole = useTypewriter(profile.roles);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <Suspense fallback={<div className="absolute inset-0 bg-base-950/50" />}>
        <HeroCanvas />
      </Suspense>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(4,5,13,0.2),rgba(4,5,13,0.86)_72%)]" />

      <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-sm font-semibold tracking-[0.34em] text-accent-cyan/80"
          >
            Hi I am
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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[320px] sm:max-w-[360px] overflow-hidden rounded-[32px] border border-white/15 bg-base-900/60 p-3 shadow-glow backdrop-blur-xl">
            <div className="relative aspect-square w-full overflow-hidden rounded-[24px] border border-white/10 bg-base-950">
              <img
                src={profile.image}
                alt={profile.name}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
