import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS } from '../data/mock';

const AnimatedNumber: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const formatted =
    value >= 1000
      ? display.toLocaleString('fr-FR')
      : String(display);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="relative z-10 -mt-8 bg-transparent px-5 md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-white/10 bg-[#003366] p-5 text-white shadow-xl shadow-[#003366]/30 md:p-7"
          >
            <p
              className="mb-2 text-3xl font-bold md:text-4xl lg:text-5xl"
              style={{ fontFamily: 'Syne, sans-serif', color: stat.accent }}
            >
              <AnimatedNumber value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="text-xs leading-snug text-white/70 md:text-sm">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
