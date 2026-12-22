import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/useTheme.js';
import { SunIcon, MoonIcon } from './ui/Icons.jsx';

const navItems = ['Home', 'Projects', 'Skills', 'Education', 'Contact'];

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    location.hash.replace('#', '') || 'home'
  );
  const { theme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(location.pathname.startsWith('/projects/') ? 'projects' : 'home');
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      setActiveSection(location.hash.replace('#', ''));
    }
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash, location.key]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const headerVariants = {
    initial: reduceMotion ? false : { y: -60, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 22 } },
  };

  const navItemVariants = {
    hidden: reduceMotion ? false : { opacity: 0, y: -8 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: reduceMotion ? 0 : i * 0.06 + 0.15, duration: 0.35 },
    }),
  };

  return (
    <motion.header
      variants={headerVariants}
      initial="initial"
      animate="animate"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav border-b border-light/10 py-3 shadow-sm' : 'bg-transparent py-5'
      }`}
    >
      <div className="container-custom relative flex items-center justify-between">
        <Link
          to="/#home"
          aria-label="Rajan Saini — Home"
          className="group flex items-center"
        >
          <div className="w-[2px] h-6 bg-brand mr-2.5 transition-all duration-300 group-hover:h-7" />
          <span className="font-mono text-lg font-medium tracking-wider text-accent">RS</span>
        </Link>

        {/* Desktop Navigation — centered independently of side elements */}
        <nav aria-label="Primary navigation" className="hidden md:block absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-0.5 lg:gap-1.5">
            {navItems.map((item, i) => {
              const id = item.toLowerCase();
              const isActive = activeSection === id;
              return (
                <motion.li
                  key={item}
                  custom={i}
                  variants={navItemVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <Link
                    to={`/#${id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block px-3 py-2 text-sm font-medium rounded-md transition-colors duration-300 ${
                      isActive ? 'text-accent' : 'text-muted hover:text-accent'
                    }`}
                  >
                    {item}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-indicator"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-brand"
                        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          {/* Light / Dark Mode Toggle */}
          <div
            className="flex items-center divide-x divide-light/10 border border-light/20 rounded-md p-0.5 font-mono text-xs"
            role="group"
            aria-label="Theme selection"
          >
            <button
              type="button"
              onClick={() => setTheme('light')}
              aria-label="Light Mode"
              aria-pressed={theme === 'light'}
              title="Light Mode"
              className={`flex items-center gap-1.5 px-2 py-1.5 sm:px-2.5 rounded-l-[5px] transition-all duration-300 focus-visible:outline-none ${
                theme === 'light'
                  ? 'bg-light text-primary'
                  : 'text-muted hover:text-accent'
              }`}
            >
              <SunIcon className="w-3.5 h-3.5 shrink-0" />
              <span>LIGHT</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              aria-label="Dark Mode"
              aria-pressed={theme === 'dark'}
              title="Dark Mode"
              className={`flex items-center gap-1.5 px-2 py-1.5 sm:px-2.5 rounded-r-[5px] transition-all duration-300 focus-visible:outline-none ${
                theme === 'dark'
                  ? 'bg-light text-primary'
                  : 'text-muted hover:text-accent'
              }`}
            >
              <MoonIcon className="w-3.5 h-3.5 shrink-0" />
              <span>DARK</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="md:hidden text-accent p-1.5 rounded-md hover:bg-light/5 transition-colors"
          >
            <div className="w-6 flex flex-col space-y-1.5">
              <motion.div
                className="w-full h-px bg-accent"
                animate={mobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
              />
              <motion.div
                className="w-full h-px bg-accent"
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              />
              <motion.div
                className="w-full h-px bg-accent"
                animate={mobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
              />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Professional Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="md:hidden glass-nav border-b border-light/10"
          >
            <nav aria-label="Mobile navigation" className="container-custom py-4">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const id = item.toLowerCase();
                  const isActive = activeSection === id;
                  return (
                    <li key={item}>
                      <Link
                        to={`/#${id}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-light/5 text-accent'
                            : 'text-muted hover:text-accent hover:bg-light/5'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-1 h-4 rounded-full ${
                              isActive ? 'bg-brand' : 'bg-transparent'
                            }`}
                          />
                          {item}
                        </span>
                        <span className="font-mono text-[10px] text-muted/70 uppercase">
                          {isActive ? 'Current' : 'Go'}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
