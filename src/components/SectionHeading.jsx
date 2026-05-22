import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7 }}
      className="mb-12 max-w-3xl"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-accent-cyan/80">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg">{description}</p> : null}
    </motion.div>
  );
}
