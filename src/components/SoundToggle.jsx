import { FiMusic, FiVolumeX } from "react-icons/fi";
import { useAmbient } from "../context/AmbientContext";

export default function SoundToggle() {
  const { enabled, toggleAmbient } = useAmbient();

  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={toggleAmbient}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75 backdrop-blur-xl transition hover:text-white"
    >
      {enabled ? <FiMusic /> : <FiVolumeX />}
      {enabled ? "Ambient on" : "Ambient mode"}
    </button>
  );
}
