import Reveal from '../ui/Reveal.jsx';
import ProjectSection from './ProjectSection.jsx';

export default function ProjectChallenges({ challenges }) {
  return (
    <ProjectSection
      id="challenges"
      eyebrow="Problem Solving"
      title="Challenges & Solutions"
      subtitle="Technical constraints encountered and the approach taken to address them."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {challenges.map((item, i) => (
          <Reveal key={item.challenge} delay={i * 0.05} className="h-full">
            <div className="surface-card h-full p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Challenge 0{i + 1}
              </p>
              <h3 className="mt-3 text-base font-semibold tracking-tight text-accent">
                {item.challenge}
              </h3>
              <div className="mt-4 pt-4 border-t border-light/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                  Solution
                </p>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {item.solution}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </ProjectSection>
  );
}
