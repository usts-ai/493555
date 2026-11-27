import React from 'react';
import { motion } from 'framer-motion';
import { FOOTER_LINKS, SOCIALS } from '../data/mock';

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-[#001a38] text-white">
      <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[#FF6600]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#00C9FF]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6600] to-[#FF5252] text-sm font-bold">
                N
              </span>
              <span
                className="text-2xl font-bold"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                NEXORA
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/70">
              Marketplace en pré-lancement. Acquisition digitale, communautés et
              campagnes pour une ouverture impactante début 2027.
            </p>
          </div>

          <div>
            <h3
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#00C9FF]"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Légal
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group relative inline-block text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#FF6600] transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#00C9FF]"
              style={{ fontFamily: 'Syne, sans-serif' }}
            >
              Réseaux
            </h3>
            <div className="flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/80 transition-colors hover:border-[#FF6600] hover:bg-[#FF6600]/20 hover:text-white"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/50">
              Collecte conforme RGPD. Consentement explicite pour chaque
              inscription.
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-white/50">
            © 2026 NEXORA — Tous droits réservés
          </p>
          <motion.a
            href="#top"
            whileHover={{ scale: 1.05 }}
            className="text-xs font-medium text-[#FF6600] hover:text-[#ff8533]"
          >
            Retour en haut ↑
          </motion.a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
