import Reveal from '../ui/Reveal.jsx';
import ProjectSection from './ProjectSection.jsx';

export default function ProjectTechnicalImplementation({ implementation }) {
  return (
    <ProjectSection
      id="implementation"
      eyebrow="Engineering"
      title="Technical Implementation"
      subtitle="Architecture, data flow, and key integrations behind the application."
      tinted
    >
      <div className="relative pl-7 border-l border-light/15 space-y-5">
        {implementation.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <div className="relative surface-card p-6">
              <span
                className="absolute -left-[35px] top-7 w-3 h-3 rounded-full bg-primary border-2 border-brand"
                aria-hidden="true"
              />
              <h3 className="text-base font-semibold tracking-tight text-accent">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </ProjectSection>
  );
}
