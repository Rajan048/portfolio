import Reveal from '../ui/Reveal.jsx';
import ProjectSection from './ProjectSection.jsx';

export default function ProjectOverview({ overview }) {
  const items = [
    { label: 'What it does', text: overview.what },
    { label: 'Why it was built', text: overview.why },
    { label: 'Problem it solves', text: overview.problem },
    { label: 'Who benefits', text: overview.audience },
  ];

  return (
    <ProjectSection
      id="overview"
      eyebrow="Overview"
      title="Project Overview"
      subtitle="Context, purpose, and the problem this application addresses."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.05} className="h-full">
            <div className="surface-card h-full p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                {item.label}
              </p>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </ProjectSection>
  );
}
