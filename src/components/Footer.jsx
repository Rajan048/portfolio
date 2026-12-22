import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from './ui/Icons.jsx';

const footerLinks = [
  { label: 'Home', section: 'home' },
  { label: 'Projects', section: 'projects' },
  { label: 'Skills', section: 'skills' },
  { label: 'Education', section: 'education' },
  { label: 'Contact', section: 'contact' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-light/10 bg-secondary/50">
      <div className="container-custom py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <Link to="/#home" className="inline-flex items-center group" aria-label="Rajan Saini — Home">
              <div className="w-[2px] h-6 bg-brand mr-2.5" />
              <span className="font-mono text-base font-medium tracking-wider text-accent">Rajan Saini</span>
            </Link>
            <p className="mt-2.5 text-sm text-muted">
              Tech enthusiast building innovative solutions
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
              {footerLinks.map(({ label, section }) => (
                <li key={label}>
                  <Link
                    to={`/#${section}`}
                    className="text-sm text-muted hover:text-accent transition-colors duration-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Rajan048"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-light/15 text-muted hover:text-accent hover:border-brand/40 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/rajansaini01/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-light/15 text-muted hover:text-accent hover:border-brand/40 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-light/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-muted">
            © {currentYear} Rajan Saini. All rights reserved.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted/70">
            Built with React &amp; Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
