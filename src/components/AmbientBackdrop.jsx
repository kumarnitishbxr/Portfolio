import { useAmbient } from "../context/AmbientContext";

export default function AmbientBackdrop() {
  const { enabled } = useAmbient();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-0 transition duration-700 data-[ambient=on]:opacity-100"
      data-ambient={enabled ? "on" : "off"}
    >
      <div className="ambient-aurora ambient-aurora-one" />
      <div className="ambient-aurora ambient-aurora-two" />
      <div className="ambient-grain" />
    </div>
  );
}
