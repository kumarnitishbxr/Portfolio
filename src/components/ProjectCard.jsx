import { Link } from "react-router-dom";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import GlassCard from "./GlassCard";

export default function ProjectCard({ project }) {
  return (
    <GlassCard className="group h-full overflow-hidden">
      <div className="mb-5 rounded-[22px] border border-white/10 bg-gradient-to-br from-accent-blue/20 via-white/5 to-accent-cyan/10 p-6">
        <div className="flex min-h-40 items-end rounded-[18px] border border-white/10 bg-base-900/70 p-5">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-accent-cyan/75">{project.category}</p>
            <p className="mt-3 font-display text-2xl font-semibold text-white">{project.image}</p>
          </div>
        </div>
      </div>
      <p className="text-sm uppercase tracking-[0.28em] text-white/45">{project.category}</p>
      <h3 className="mt-3 font-display text-2xl font-semibold text-white">{project.title}</h3>
      <p className="mt-3 text-white/65">{project.headline}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.map((item) => (
          <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70">
            {item}
          </span>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-cyan transition hover:underline">
          View case study <FiArrowUpRight />
        </Link>
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/60 transition hover:text-white"
          >
            <FiGithub /> Repo
          </a>
        ) : null}
      </div>
    </GlassCard>
  );
}
