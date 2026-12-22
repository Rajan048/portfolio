import { motion, useReducedMotion } from 'framer-motion';

const Loader = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-primary">
      <div className="flex flex-col items-center">
        <div className="grid grid-cols-5 gap-2 mb-6" aria-hidden="true">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-brand"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: reduceMotion ? 0.6 : (i % 3 === 0 ? 0.9 : 0.2) }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.1,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      delay: i * 0.04,
                    }
              }
            />
          ))}
        </div>

        <div className="w-16 h-px bg-light/30 mb-4" aria-hidden="true" />
        <p className="font-mono text-xs tracking-[0.25em] text-muted">RAJAN SAINI</p>
      </div>
    </div>
  );
};

export default Loader;
