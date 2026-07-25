import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Tableau de bord', href: '#dashboard' },
  { label: 'Enfants', href: '#enfants' },
  { label: 'Activités', href: '#activites' },
  { label: 'Parents', href: '#parents' },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-teal-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#dashboard" className="flex items-center gap-2 sm:gap-3 group">
            <motion.div
              whileHover={{ rotate: 12, scale: 1.08 }}
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#40E0D0] to-[#7B1FA2] flex items-center justify-center shadow-lg shadow-teal-400/30"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 3c-1.5 2-4 4-4 7a4 4 0 008 0c0-3-2.5-5-4-7z" fill="currentColor" />
                <path d="M8 17c0 2 1.8 4 4 4s4-2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>
            <div>
              <span className="block text-lg sm:text-xl font-bold tracking-tight text-[#0D3B4C] group-hover:text-[#007BFF] transition-colors">
                CrècheFlow
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-[#40E0D0] font-semibold">
                SaaS Gestion
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                whileHover={{ y: -2 }}
                className="relative px-4 py-2 text-sm font-medium text-[#333] hover:text-[#007BFF] transition-colors group"
              >
                {link.label}
                <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-[#40E0D0] to-[#7B1FA2] scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
              </motion.a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-shadow"
            >
              Espace parents
            </motion.button>
          </div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-xl bg-white/80 border border-[#ADD8E6]/60"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-[#0D3B4C] rounded"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="block w-5 h-0.5 bg-[#0D3B4C] rounded"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block w-5 h-0.5 bg-[#0D3B4C] rounded"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-[#ADD8E6]/40"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-[#0D3B4C] font-medium hover:bg-gradient-to-r hover:from-[#E6E6FA]/50 hover:to-[#ADD8E6]/40 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-2 px-4 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]"
              >
                Espace parents
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
