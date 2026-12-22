import { motion, useReducedMotion } from 'framer-motion';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { ArrowRightIcon } from './ui/Icons.jsx';

const categories = [
  {
    name: "Frontend",
    skills: [
      "React.js",
      "JavaScript",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Bootstrap CSS",
    ],
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "JWT Authentication",
      "MVC Architecture"
    ]
  },
  {
    name: "Database",
    skills: ["SQL", "MongoDB", "PostgreSQL", "SQLite"],
  },
  {
    name: "DevOps / Cloud",
    skills: [
      "Vercel",
      "Render"
    ]
  },
  {
    name: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Hoppscotch",
      "VS Code"
    ]
  },
  {
    name: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "OOPs",
      "DBMS",
      "Operating Systems",
      "Computer Networks"
    ]
  }
];

const Skills = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-padding bg-primary">
      <div className="container-custom">
        <SectionHeading
          id="skills-heading"
          eyebrow="Expertise"
          title="Technical Skills"
          subtitle="Technologies and fundamentals I work with across the stack."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, i) => (
            <Reveal key={category.name} delay={i * 0.05} className="h-full">
              <motion.div
                whileHover={reduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="surface-card flex h-full flex-col p-6 hover:border-light/25 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300"
              >
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-light/10">
                  <h3 className="text-base font-semibold tracking-tight text-accent">
                    {category.name}
                  </h3>
                  <span className="font-mono text-[11px] text-muted/60">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-light/10 bg-secondary/80 px-2.5 py-1.5 text-xs text-muted hover:border-brand/40 hover:text-accent transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 surface-card p-6 md:p-8">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-accent">
                Ready to collaborate?
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                Let's discuss how my skills can help your project.
              </p>
            </div>
            <a href="#contact" className="btn btn-primary group whitespace-nowrap self-start sm:self-auto">
              Get in Touch
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
