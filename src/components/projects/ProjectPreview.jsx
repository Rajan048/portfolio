import { useState } from 'react';

// Shared preview used on project cards, detail heroes, and gallery items.
// When screenshot assets are not present, renders a clean typographic preview
// rather than a broken image or unrelated stock photo.
export default function ProjectPreview({
  project,
  aspect = 'aspect-[16/10]',
  className = '',
  loading = 'lazy',
}) {
  const [imageError, setImageError] = useState(false);
  const showImage = project.image && !imageError;

  return (
    <div className={`relative ${aspect} overflow-hidden border-b border-light/10 bg-secondary ${className}`}>
      {showImage ? (
        <img
          src={project.image}
          alt={`${project.shortName} preview`}
          loading={loading}
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center dot-grid px-6 text-center">
          <span className="eyebrow mb-3">Project Preview</span>
          <p className="text-lg sm:text-2xl font-semibold tracking-tight text-accent">
            {project.shortName}
          </p>
          <p className="mt-2 font-mono text-[11px] text-muted">
            {project.tech.slice(0, 4).join(' · ')}
          </p>
        </div>
      )}
    </div>
  );
}
