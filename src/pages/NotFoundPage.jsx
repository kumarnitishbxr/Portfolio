import { Link } from "react-router-dom";
import GlassCard from "../components/GlassCard";

export default function NotFoundPage() {
  return (
    <div className="container-shell flex min-h-screen items-center justify-center pt-28">
      <GlassCard className="max-w-lg text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-accent-cyan/80">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-white">The page drifted out of orbit.</h1>
        <p className="mt-4 text-white/65">Return to the homepage and continue the journey.</p>
        <Link to="/" className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-base-950">
          Go home
        </Link>
      </GlassCard>
    </div>
  );
}
