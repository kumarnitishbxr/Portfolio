import { motion } from "framer-motion";

const orbitItems = ["React", "Node", "OpenAI", "Python", "MongoDB", "Tailwind"];

export default function OrbitSkills() {
  return (
    <div className="relative mx-auto h-72 w-72">
      <div className="absolute inset-0 rounded-full border border-white/10" />
      <div className="absolute inset-8 rounded-full border border-accent-blue/20" />
      <div className="absolute inset-16 rounded-full border border-accent-cyan/20" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        {orbitItems.map((item, index) => {
          const angle = (index / orbitItems.length) * Math.PI * 2;
          const x = 50 + Math.cos(angle) * 42;
          const y = 50 + Math.sin(angle) * 42;

          return (
            <div
              key={item}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-base-900/90 px-3 py-1 text-xs text-white/75"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              {item}
            </div>
          );
        })}
      </motion.div>
      <div className="absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-accent-purple/60 to-accent-cyan/60 font-display text-lg font-semibold text-white shadow-glow">
        Stack
      </div>
    </div>
  );
}
