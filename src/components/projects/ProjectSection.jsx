import Reveal from '../ui/Reveal.jsx';

export default function ProjectSection({
  id,
  eyebrow,
  title,
  subtitle,
  tinted = false,
  children,
}) {
  return (
    <section
      id={id}
      className={`section-padding ${tinted ? 'bg-secondary/60' : 'bg-primary'}`}
    >
      <div className="container-custom">
        <Reveal className="mb-10 md:mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-6 bg-brand/70" aria-hidden="true" />
            <p className="eyebrow">{eyebrow}</p>
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-accent">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
              {subtitle}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
