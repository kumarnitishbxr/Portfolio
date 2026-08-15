import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiExternalLink, FiGithub } from "react-icons/fi";
import GlassCard from "../components/GlassCard";
import { projects } from "../data/portfolioData";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((entry) => entry.slug === slug);

  if (!project) {
    return (
      <div className="container-shell flex min-h-screen items-center justify-center pt-28">
        <GlassCard>
          <p className="text-white/70">Project not found.</p>
          <Link to="/" className="mt-4 inline-flex text-accent-cyan">
            Return home
          </Link>
        </GlassCard>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{project.title} | Case Study</title>
        <meta name="description" content={project.headline} />
      </Helmet>
      <section className="section-spacing pt-32">
        <div className="container-shell">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white">
            <FiArrowLeft />
            Back to home
          </Link>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <GlassCard className="overflow-hidden">
              <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-accent-blue/20 via-accent-purple/10 to-accent-cyan/20 p-6">
                <div className="flex min-h-72 items-end rounded-[24px] border border-white/10 bg-base-900/75 p-6">
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">{project.category}</p>
                    <h1 className="mt-3 font-display text-4xl font-semibold text-white">{project.title}</h1>
                    <p className="mt-4 max-w-2xl text-white/70">{project.headline}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Problem</p>
                  <p className="mt-3 text-white/70">{project.problem}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Solution</p>
                  <p className="mt-3 text-white/70">{project.solution}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Architecture</p>
                  <p className="mt-3 text-white/70">{project.architecture}</p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Impact</p>
                  <p className="mt-3 text-white/70">{project.impact}</p>
                </div>
              </div>
            </GlassCard>

            <div className="space-y-6">
              <GlassCard>
                <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Features</p>
                <div className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <div key={feature} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white/70">
                      {feature}
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard>
                <p className="text-sm uppercase tracking-[0.28em] text-accent-cyan/75">Stack</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/75">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-6 space-y-4 text-sm text-white/65">
                  <p>
                    <span className="text-white">Challenge:</span> {project.challenge}
                  </p>
                  <p>
                    <span className="text-white">Learning:</span> {project.learning}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-4">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-accent-cyan transition hover:underline"
                    >
                      <FiExternalLink /> Live demo
                    </a>
                  ) : null}
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-white/70 transition hover:text-white"
                    >
                      <FiGithub /> GitHub Code
                    </a>
                  ) : null}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
