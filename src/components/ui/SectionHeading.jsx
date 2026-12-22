import Reveal from './Reveal.jsx';

export default function SectionHeading({ eyebrow, title, subtitle, id }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="h-px w-6 bg-brand/70" aria-hidden="true" />
        <p className="eyebrow">{eyebrow}</p>
      </div>
      <h2
        id={id}
        className="text-3xl sm:text-4xl font-semibold tracking-tight text-accent"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
