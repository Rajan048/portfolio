import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ResumeRedirect from './components/ResumeRedirect.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';
import ProjectDetailsPage from './pages/ProjectDetailsPage.jsx';
import NotFound from './pages/NotFound.jsx';
import { getProjectBySlug } from './data/projects.js';

function RouteEffects() {
  const location = useLocation();

  useEffect(() => {
    const slug = location.pathname.startsWith('/projects/')
      ? location.pathname.slice('/projects/'.length)
      : null;
    const project = slug ? getProjectBySlug(slug) : null;

    document.title = project
      ? `${project.shortName} | Rajan Saini`
      : 'Rajan Saini | Portfolio';

    if (location.hash) {
      const frame = requestAnimationFrame(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash, location.key]);

  return null;
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <RouteEffects />
      <AnimatePresence>
        {loading ? (
          <Loader key="loader" />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-primary text-accent min-h-screen overflow-x-hidden"
          >
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[rgb(var(--color-on-brand))]"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/resume" element={<ResumeRedirect />} />
                <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
