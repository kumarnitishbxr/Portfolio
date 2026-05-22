import { useScrollProgress } from "../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed left-0 top-0 z-[60] h-1 w-full bg-white/5">
      <div
        className="h-full bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-pink transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
