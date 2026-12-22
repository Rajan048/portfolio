import { Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon } from '../components/ui/Icons.jsx';

export default function NotFound({
  code = '404',
  title = 'Page Not Found',
  description = "The page you're looking for doesn't exist or may have moved.",
}) {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden pt-24">
      <div
        className="pointer-events-none absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div className="container-custom relative z-10 text-center">
        <p className="eyebrow">Error {code}</p>
        <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight text-accent">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-muted leading-relaxed">
          {description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn btn-primary group">
            <ArrowLeftIcon className="w-4 h-4" />
            Back to Home
          </Link>
          <Link to="/#projects" className="btn btn-outline group">
            View Projects
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
