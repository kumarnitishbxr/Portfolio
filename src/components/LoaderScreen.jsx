import { motion } from "framer-motion";

export default function LoaderScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel rounded-3xl px-8 py-6 shadow-glow"
      >
        <p className="font-display text-2xl font-semibold gradient-text">Loading the story...</p>
      </motion.div>
    </div>
  );
}
