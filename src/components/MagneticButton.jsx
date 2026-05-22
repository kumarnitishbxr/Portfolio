import { motion } from "framer-motion";
import { cn } from "../utils/cn";

export default function MagneticButton({ className, href, children, secondary = false }) {
  const baseClass = secondary
    ? "border border-white/15 bg-white/5 text-white/85"
    : "bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-pink text-base-950";

  return (
    <motion.a
      href={href}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold shadow-glow transition",
        baseClass,
        className
      )}
    >
      {children}
    </motion.a>
  );
}
