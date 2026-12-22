import { motion, useReducedMotion } from 'framer-motion';
import Reveal from '../ui/Reveal.jsx';
import ProjectSection from './ProjectSection.jsx';

export default function ProjectFeatures({ features }) {
  const reduceMotion = useReducedMotion();

  return (
    <ProjectSection
      id="features"
      eyebrow="Functionality"
      title="Key Features"
      subtitle="Implemented capabilities that define the application."
      tinted
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 0.05} className="h-full">
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="surface-card flex h-full flex-col p-6 hover:border-light/25 hover:shadow-card-hover transition-[border-color,box-shadow] duration-300"
            >
              <span className="font-mono text-xs text-brand">
                0{i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold tracking-tight text-accent">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </ProjectSection>
  );
}
