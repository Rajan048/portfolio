import Reveal from '../ui/Reveal.jsx';
import ProjectSection from './ProjectSection.jsx';

export default function TechStack({ groups }) {
  const entries = Object.entries(groups).filter(([, items]) => items.length > 0);

  return (
    <ProjectSection
      id="tech-stack"
      eyebrow="Technologies"
      title="Technology Stack"
      subtitle="Technologies and services used in this project, grouped by role."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {entries.map(([group, items], i) => (
          <Reveal key={group} delay={i * 0.05} className="h-full">
            <div className="surface-card h-full p-6">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-light/10">
                <h3 className="text-base font-semibold tracking-tight text-accent">
                  {group}
                </h3>
                <span className="font-mono text-[11px] text-muted/60">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-light/10 bg-secondary/80 px-2.5 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </ProjectSection>
  );
}
