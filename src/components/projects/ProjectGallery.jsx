import Reveal from '../ui/Reveal.jsx';
import ProjectPreview from './ProjectPreview.jsx';
import ProjectSection from './ProjectSection.jsx';
import { ArrowUpRightIcon } from '../ui/Icons.jsx';

export default function ProjectGallery({ project, screenshots = [] }) {
  return (
    <ProjectSection
      id="gallery"
      eyebrow="Visuals"
      title="Screenshots / Gallery"
      subtitle="Application visuals from the project's own assets."
      tinted
    >
      {screenshots.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {screenshots.map((src, i) => (
            <Reveal key={src} delay={i * 0.06} className="h-full">
              <div className="surface-card group overflow-hidden h-full">
                <ProjectPreview
                  project={{ ...project, image: src }}
                  aspect="aspect-[16/10]"
                />
                <div className="px-5 py-3.5 bg-secondary/40 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {project.shortName} — View 0{i + 1}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <Reveal>
          <div className="surface-card dot-grid px-6 py-12 sm:py-16 text-center">
            <span className="eyebrow">Visual Assets</span>
            <p className="mt-3 text-base font-medium text-accent">
              Additional screenshots are not available yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Explore the source code or live application to see {project.shortName} in action.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  GitHub Repository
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
                  Live Demo
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      )}
    </ProjectSection>
  );
}
