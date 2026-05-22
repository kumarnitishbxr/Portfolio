import { motion } from "framer-motion";
import { cn } from "../utils/cn";

export default function GlassCard({ className, children }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={cn("glass-panel rounded-[28px] p-6 shadow-soft", className)}
    >
      {children}
    </motion.div>
  );
}
