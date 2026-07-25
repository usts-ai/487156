import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  {
    name: 'LinkedIn',
    href: '#',
    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    name: 'Twitter',
    href: '#',
    path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z',
  },
  {
    name: 'Instagram',
    href: '#',
    path: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.5 2h9A5.5 5.5 0 0122 7.5v9a5.5 5.5 0 01-5.5 5.5h-9A5.5 5.5 0 012 16.5v-9A5.5 5.5 0 017.5 2z',
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-16 sm:mt-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0D3B4C] via-[#134E5E] to-[#0D3B4C]" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#40E0D0]/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[#7B1FA2]/25 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#7B1FA2] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M12 3c-1.5 2-4 4-4 7a4 4 0 008 0c0-3-2.5-5-4-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">CrècheFlow</span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              La plateforme SaaS tout-en-un pour piloter vos crèches, rassurer les parents et simplifier le quotidien des équipes.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Produit</h4>
            <ul className="space-y-2">
              {['Suivi quotidien', 'Dossier enfant', 'Espace parents', 'Multi-structures'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6, color: '#40E0D0' }}
                    className="text-sm text-white/65 hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Légal</h4>
            <ul className="space-y-2">
              {['Mentions légales', 'Politique RGPD', 'CGU', 'Confidentialité'].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 6, color: '#40E0D0' }}
                    className="text-sm text-white/65 hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Réseaux</h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#40E0D0]/20 hover:border-[#40E0D0]/50 transition-colors"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/50">
              Conforme RGPD · Données hébergées en France
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/45">© 2026 CrècheFlow. Tous droits réservés.</p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-xs text-[#40E0D0]"
          >
            Fait pour les crèches qui grandissent
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
