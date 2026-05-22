import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const media = window.matchMedia("(pointer:fine)");
    if (!media.matches) {
      return undefined;
    }

    const update = (event) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", update);
    return () => window.removeEventListener("mousemove", update);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[70] hidden h-4 w-4 rounded-full bg-accent-cyan/80 mix-blend-screen md:block"
        animate={{ x: position.x - 8, y: position.y - 8 }}
        transition={{ type: "spring", stiffness: 500, damping: 35, mass: 0.2 }}
      />
      <motion.div
        className="pointer-events-none fixed z-[69] hidden h-12 w-12 rounded-full border border-accent-blue/50 md:block"
        animate={{ x: position.x - 24, y: position.y - 24 }}
        transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.5 }}
      />
    </>
  );
}
