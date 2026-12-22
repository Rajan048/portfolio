import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const education = [
  {
    institution: 'Noida Institute of Engineering and Technology (NIET)',
    degree: 'B.Tech in Computer Science and Engineering',
    field: '',
    period: '2023-2027',
    score: { value: '8.84', suffix: '/ 10', label: 'CGPA' },
  },
  {
    institution: 'M.G. Public School',
    degree: 'CBSE Class XII',
    field: 'Science (PCM)',
    period: '2022-2023',
    score: { value: '82.2', suffix: '%', label: 'Percentage' },
  },
  {
    institution: 'M.G. Public School',
    degree: 'CBSE Class X',
    field: 'General Studies',
    period: '2020-2021',
    score: { value: '72', suffix: '%', label: 'Percentage' },
  },
];


const achievements = [
  "Solved 850+ coding problems across LeetCode and GeeksforGeeks, demonstrating strong problem-solving skills in Data Structures, Algorithms, and competitive programming.",

  "Qualified for Google Big Code 2026 Round 1, securing a place among the Top 15,000 participants.",

  "Selected as a finalist at RIFT 2026 Hackathon, collaborating to build an AI-powered Autonomous Self-Healing CI/CD Agent within a 24-hour challenge.",

  "Built and deployed full-stack applications integrating React, Node.js, MongoDB, WebRTC, and AI technologies to solve practical problems.",

  "Achieved a 1620 LeetCode contest rating, reflecting consistent performance in timed coding competitions."
];


const Education = () => {
  return (
    <section id="education" aria-labelledby="education-heading" className="section-padding bg-secondary/60">
      <div className="container-custom">
        <SectionHeading
          id="education-heading"
          eyebrow="Background"
          title="Education & Achievements"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Education timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="text-lg font-semibold tracking-tight text-accent mb-7 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
                Education
              </h3>
            </Reveal>

            <div className="relative pl-7 border-l border-light/15 space-y-6">
              {education.map((edu, i) => (
                <Reveal key={`${edu.degree}-${edu.period}`} delay={i * 0.08}>
                  <div className="relative surface-card p-5 sm:p-6">
                    <span
                      className="absolute -left-[35px] top-7 w-3 h-3 rounded-full bg-primary border-2 border-brand"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h4 className="text-base font-semibold tracking-tight text-accent leading-snug">
                            {edu.institution}
                          </h4>
                          <span className="font-mono text-xs text-muted">
                            {edu.period}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-muted">
                          {edu.degree}
                          {edu.field ? ` · ${edu.field}` : ''}
                        </p>
                      </div>

                      <div className="shrink-0 self-start sm:text-right">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                          {edu.score.label}
                        </p>
                        <p className="mt-1 flex items-baseline gap-1 sm:justify-end">
                          <span className="text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-brand tabular-nums">
                            {edu.score.value}
                          </span>
                          <span className="font-mono text-xs text-muted">
                            {edu.score.suffix}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <h3 className="text-lg font-semibold tracking-tight text-accent mb-7 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
                Achievements
              </h3>
            </Reveal>

            <Reveal delay={0.15}>
              <ul className="space-y-4">
                {achievements.map((achievement, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-light/10 bg-surface/60 p-4"
                  >
                    <span className="mt-0.5 font-mono text-xs text-brand" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <span className="text-sm text-muted leading-relaxed">{achievement}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 surface-card p-5">
                <h4 className="text-sm font-semibold text-accent">Continuous Learning</h4>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  Always exploring new technologies and participating in
                  hackathons to expand my knowledge and practical experience.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
