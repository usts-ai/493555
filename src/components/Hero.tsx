import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HERO } from '../data/mock';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 180]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.35]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={HERO.image}
          alt="Boutique marketplace moderne"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#003366] via-[#003366]/75 to-[#003366]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/80 via-transparent to-[#FF6600]/20" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{
              width: 180 + i * 140,
              height: 180 + i * 140,
              right: -40 + i * 20,
              top: 80 + i * 40,
            }}
            animate={
              mounted
                ? { rotate: 360, opacity: [0.15, 0.35, 0.15] }
                : undefined
            }
            transition={{
              rotate: { duration: 28 + i * 8, repeat: Infinity, ease: 'linear' },
              opacity: { duration: 4 + i, repeat: Infinity },
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#92FE9D] backdrop-blur-sm"
        >
          Ouverture début 2027
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-3 text-6xl font-bold leading-none tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {HERO.brand}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mb-4 max-w-2xl text-2xl font-semibold text-white sm:text-3xl md:text-4xl"
          style={{ fontFamily: 'Syne, sans-serif' }}
        >
          {HERO.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-10 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          {HERO.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#attente"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#FF6600] px-8 py-4 text-base font-semibold text-white shadow-xl shadow-[#FF6600]/30 transition-transform hover:scale-[1.03]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            {HERO.ctaPrimary}
          </a>
          <a
            href="#strategie"
            className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/5 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white/15"
          >
            {HERO.ctaSecondary}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
