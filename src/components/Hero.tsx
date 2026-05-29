import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const words = ['Artisanal', 'Sur mesure', 'Intemporel'];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="accueil" ref={ref} className="relative min-h-screen overflow-hidden bg-black">
      <motion.div style={{ y: yBg }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80&auto=format&fit=crop"
          alt="Atelier de maroquinerie"
          className="h-[120%] w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex min-h-screen flex-col justify-center px-4 pt-28 pb-16 sm:px-8 lg:px-16">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4 inline-block w-fit rounded-full border border-[#4CAF50]/40 bg-[#4CAF50]/10 px-4 py-1.5 text-xs font-medium tracking-widest text-[#4CAF50] uppercase sm:text-sm"
        >
          Maroquinerie artisanale
        </motion.span>

        <h1 className="max-w-4xl text-4xl font-bold leading-[1.1] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="block"
          >
            Votre sac,
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="block bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#FFC0CB] bg-clip-text text-transparent"
          >
            sculpte a la main
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 max-w-xl text-base text-white/70 sm:text-lg"
        >
          Configurez taille, couleur et finitions en temps reel. Une experience boutique Shopify,
          pensee pour reveler l excellence de nos ateliers francais.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <motion.a
            href="#configurateur"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-[#E60023] px-8 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-[#E60023]/30"
          >
            Personnaliser maintenant
          </motion.a>
          <motion.a
            href="#collection"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full border border-white/20 px-8 py-4 text-center text-sm font-semibold text-white backdrop-blur-sm"
          >
            Explorer la collection
          </motion.a>
        </motion.div>

        <div className="mt-14 flex flex-wrap gap-3">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + i * 0.15 }}
              whileHover={{ scale: 1.05, borderColor: '#FF6F00' }}
              className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/80 sm:text-sm"
            >
              {word}
            </motion.span>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs tracking-widest uppercase">Defiler</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
