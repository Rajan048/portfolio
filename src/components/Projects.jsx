import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { projects } from '../data/projects.js';
import Reveal from './ui/Reveal.jsx';
import SectionHeading from './ui/SectionHeading.jsx';
import { ArrowRightIcon, ArrowUpRightIcon } from './ui/Icons.jsx';
import ProjectPreview from './projects/ProjectPreview.jsx';

const Projects = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-padding bg-secondary/60">
      <div className="container-custom">
        <SectionHeading
          id="projects-heading"
          eyebrow="Portfolio"
          title="Featured Projects"
          subtitle="Selected full-stack applications built from idea to deployment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.06} className="h-full">
              <motion.article
                whileHover={reduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="group h-full"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`View details for ${project.title}`}
                  className="surface-card flex h-full flex-col overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/70 focus-visible:ring-offset-2 focus-visible:ring-offset-primary hover:border-light/25 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300"
                >
                  <div className="relative">
                    <ProjectPreview project={project} />
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md border border-light/20 bg-primary/90 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
                      View Project
                      <ArrowUpRightIcon className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-semibold tracking-tight leading-snug text-accent group-hover:text-brand transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-light/10 bg-primary/60 px-2.5 py-1 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-6">
                      <div className="flex items-center justify-between border-t border-light/10 pt-5">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-brand">
                          View Project
                          <ArrowRightIcon className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                        <span className="font-mono text-[11px] text-muted/60">
                          {project.number}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
