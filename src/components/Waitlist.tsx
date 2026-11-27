import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Waitlist: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="attente"
      className="relative overflow-hidden bg-[#003366] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#FF6600]/25 blur-3xl" />
        <div className="absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-[#00C9FF]/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#92FE9D]">
            Accès prioritaire
          </p>
          <h2
            className="mb-4 text-3xl font-bold text-white sm:text-4xl md:text-5xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Réservez votre place avant l&apos;ouverture
          </h2>
          <p className="mb-6 max-w-md text-base text-white/75 md:text-lg">
            Inscrivez-vous à la liste d&apos;attente NEXORA. Recevez le teasing,
            les exclusivités vendeurs et une alerte le jour du lancement.
          </p>
          <ul className="space-y-3 text-sm text-white/80">
            {[
              'Accès anticipé aux meilleures offres',
              'Contenus exclusifs issus du catalogue',
              'Respect total du RGPD et désinscription simple',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF6600] text-xs font-bold text-white">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md md:p-8"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/70">
                    Prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Alex"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#FF6600]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/70">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="alex@email.com"
                    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-white/40 outline-none transition focus:border-[#FF6600]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-white/70">
                    Centres d&apos;intérêt
                  </label>
                  <select className="w-full rounded-xl border border-white/20 bg-[#003366] px-4 py-3 text-white outline-none transition focus:border-[#FF6600]">
                    <option>Mode & accessoires</option>
                    <option>Maison & déco</option>
                    <option>Tech & lifestyle</option>
                    <option>Beauté & bien-être</option>
                    <option>Tout découvrir</option>
                  </select>
                </div>
                <label className="flex items-start gap-3 text-xs text-white/65">
                  <input
                    type="checkbox"
                    className="mt-0.5 accent-[#FF6600]"
                    defaultChecked
                  />
                  J&apos;accepte de recevoir des communications NEXORA et
                  confirme avoir lu la politique de confidentialité.
                </label>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-full bg-[#FF6600] py-4 text-base font-semibold text-white shadow-lg shadow-[#FF6600]/35 transition hover:bg-[#ff8533]"
                >
                  Rejoindre la liste d&apos;attente
                </motion.button>
              </motion.form>
            ) : (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[320px] flex-col items-center justify-center text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] text-2xl font-bold text-[#003366]">
                  ✓
                </div>
                <h3
                  className="mb-2 text-2xl font-bold text-white"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  Vous êtes sur la liste !
                </h3>
                <p className="max-w-xs text-sm text-white/70">
                  Merci. Nous vous préviendrons dès les prochaines étapes du
                  pré-lancement NEXORA.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Waitlist;
