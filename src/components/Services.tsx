import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SERVICES } from '../data/mock';

const Services: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="strategie" className="bg-[#F7F9FC] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-2xl md:mb-16"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#FF6600]">
            Stratégie marketing
          </p>
          <h2
            className="mb-4 text-3xl font-bold text-[#003366] sm:text-4xl md:text-5xl"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            Six leviers pour remplir la marketplace
          </h2>
          <p className="text-base text-[#333]/80 md:text-lg">
            De l&apos;audit personas aux campagnes payantes, chaque action
            prépare une ouverture avec des acheteurs déjà engagés.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {SERVICES.map((service, i) => (
              <motion.button
                key={service.title}
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                whileHover={{ x: 6 }}
                className={`rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                  active === i
                    ? 'border-[#FF6600] bg-[#003366] text-white shadow-lg shadow-[#003366]/25'
                    : 'border-transparent bg-white text-[#003366] hover:border-[#003366]/15'
                }`}
              >
                <span className="mb-1 block text-xs font-semibold uppercase tracking-widest opacity-60">
                  0{i + 1}
                </span>
                <span
                  className="block text-lg font-bold md:text-xl"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  {service.title}
                </span>
                <span
                  className={`mt-1 block text-sm leading-relaxed ${
                    active === i ? 'text-white/75' : 'text-[#333]/70'
                  }`}
                >
                  {service.text}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-7 lg:min-h-[560px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <img
                  src={SERVICES[active].image}
                  alt={SERVICES[active].title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/90 via-[#003366]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <p
                    className="mb-2 text-2xl font-bold text-white md:text-4xl"
                    style={{ fontFamily: 'Syne, sans-serif' }}
                  >
                    {SERVICES[active].title}
                  </p>
                  <p className="max-w-md text-sm text-white/80 md:text-base">
                    {SERVICES[active].text}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
