import { Link } from 'react-router-dom';
import Reveal from '../ui/Reveal.jsx';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, GithubIcon, GlobeIcon } from '../ui/Icons.jsx';

export default function ProjectNavigation({ project, previous, next }) {
  return (
    <section className="border-t border-light/10 bg-secondary/40">
      <div className="container-custom py-12 md:py-16">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="text-lg font-semibold tracking-tight text-accent">
              Explore More
            </h2>
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted hover:text-accent transition-colors self-start sm:self-auto"
            >
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              Back to All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previous && (
              <Link
                to={`/projects/${previous.slug}`}
                className="group surface-card p-5 sm:p-6 hover:border-light/25 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300"
              >
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <ArrowLeftIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
                  Previous Project
                </span>
                <p className="mt-3 text-base font-semibold tracking-tight text-accent group-hover:text-brand transition-colors">
                  {previous.shortName}
                </p>
                <p className="mt-1 text-xs text-muted line-clamp-1">
                  {previous.category}
                </p>
              </Link>
            )}

            {next && (
              <Link
                to={`/projects/${next.slug}`}
                className="group surface-card p-5 sm:p-6 hover:border-light/25 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300 sm:text-right"
              >
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted sm:justify-end">
                  Next Project
                  <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <p className="mt-3 text-base font-semibold tracking-tight text-accent group-hover:text-brand transition-colors">
                  {next.shortName}
                </p>
                <p className="mt-1 text-xs text-muted line-clamp-1">
                  {next.category}
                </p>
              </Link>
            )}
          </div>

          {(project.githubUrl || project.liveUrl) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <GithubIcon className="w-4 h-4" />
                  GitHub
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <GlobeIcon className="w-4 h-4" />
                  Live Demo
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
