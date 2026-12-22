import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import ProjectPreview from './ProjectPreview.jsx';
import { ArrowLeftIcon, ArrowUpRightIcon, GithubIcon, GlobeIcon } from '../ui/Icons.jsx';

export default function ProjectHero({ project }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-28 pb-12 md:pt-36 md:pb-16">
      <div
        className="pointer-events-none absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-accent transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            All Projects
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <span className="eyebrow">{project.category}</span>
            <span className="h-1 w-1 rounded-full bg-light/30" aria-hidden="true" />
            <span className="font-mono text-xs text-muted">
              Case Study {project.number}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.12] text-accent">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
            {project.tagline}
          </p>

          <div className="mt-7 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-light/10 bg-secondary px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary group"
              >
                <GithubIcon className="w-4 h-4" />
                GitHub Repository
                <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline group"
              >
                <GlobeIcon className="w-4 h-4" />
                Live Demo
                <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 surface-card overflow-hidden"
        >
          <ProjectPreview
            project={project}
            aspect="aspect-[16/10] md:aspect-[16/9]"
            loading="eager"
            className="border-b border-light/10"
          />
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-secondary/40">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {project.shortName} — Project Preview
            </span>
            <span className="font-mono text-[11px] text-muted/70">
              {project.category}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
