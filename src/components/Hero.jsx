import { motion, useReducedMotion } from 'framer-motion';
import Avatar from './Avatar.jsx';
import { RESUME_URL } from '../constants/resume.js';
import { ArrowRightIcon, DocumentIcon, GithubIcon, LinkedinIcon } from './ui/Icons.jsx';

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/Rajan048',
    icon: GithubIcon,
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/Rajan048/',
    icon: null,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rajansaini01/',
    icon: LinkedinIcon,
  },
];

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: reduceMotion ? false : { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reduceMotion ? 0 : 0.1, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: reduceMotion ? false : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 lg:min-h-screen lg:flex lg:items-center"
    >
      {/* Subtle background visual detail */}
      <div className="pointer-events-none absolute inset-0 dot-grid [mask-image:radial-gradient(ellipse_at_50%_35%,black,transparent_75%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-brand/30 to-transparent" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Left column — introduction */}
          <div className="lg:col-span-7">
            <motion.div variants={item} className="flex items-center gap-3 mb-6">
              <span className="h-px w-7 bg-brand" aria-hidden="true" />
              <span className="eyebrow">Software Developer Portfolio</span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={item}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-accent"
            >
              Rajan Saini
              <span className="block mt-3 text-2xl sm:text-3xl lg:text-4xl font-medium text-muted">
                Full-Stack Developer &amp; CS Student
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-base sm:text-lg text-muted leading-relaxed"
            >
              Computer Science student skilled in Data Structures, Algorithms, and
              Full-Stack Development. I build responsive web applications with clean
              interfaces and reliable backends, and enjoy solving real-world problems
              through thoughtful engineering.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3.5">
              <a href="#projects" className="btn btn-primary group">
                View Projects
                <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="nothing-btn"
              >
                <DocumentIcon className="w-4 h-4" />
                Resume
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted/80">
                Connect
              </span>
              <div className="h-px w-8 bg-light/15" aria-hidden="true" />
              <div className="flex items-center gap-5">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors duration-300"
                  >
                    {Icon ? <Icon className="w-4 h-4" /> : (
                      <img
                        src="https://leetcode.com/_next/static/images/logo-dark-c96c407d175e36c81e236fcfdd682a0b.png"
                        alt=""
                        className="w-4 h-4 object-contain"
                      />
                    )}
                    {label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column — profile visual */}
          <motion.div variants={item} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm surface-card overflow-hidden">
              <div className="dot-grid absolute inset-0 opacity-80" aria-hidden="true" />
              <div className="absolute top-4 left-4 h-4 w-4 border-t border-l border-brand/60" aria-hidden="true" />
              <div className="absolute bottom-4 right-4 h-4 w-4 border-b border-r border-brand/60" aria-hidden="true" />

              <div className="relative flex items-center justify-center pt-10 pb-4">
                <Avatar />
              </div>

              <div className="relative border-t border-light/10 px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-brand">
                    Rajan Saini
                  </p>
                  <p className="text-xs text-muted mt-0.5">Greater Noida, India</p>
                </div>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />
                  Developer
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
