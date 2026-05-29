import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#configurateur', label: 'Configurateur' },
  { href: '#collection', label: 'Collection' },
  { href: '#histoire', label: 'Notre histoire' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [cartHover, setCartHover] = useState(false);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-4 mt-3 sm:mx-6 lg:mx-10">
        <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl sm:px-6">
          <a href="#accueil" className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E60023] text-sm font-bold text-white transition-transform group-hover:scale-110">
              AL
            </span>
            <span className="hidden font-semibold tracking-wide text-white sm:block">
              Atelier <span className="text-[#FF6F00]">Lignee</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm text-white/80 transition-colors hover:text-white"
              >
                <span className="relative z-10">{link.label}</span>
                <motion.span
                  className="absolute inset-0 rounded-lg bg-white/5"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.a
              href="#configurateur"
              className="hidden rounded-full bg-[#E60023] px-4 py-2 text-xs font-semibold text-white sm:block sm:text-sm"
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(230,0,35,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              Creer mon sac
            </motion.a>

            <motion.button
              type="button"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
              onMouseEnter={() => setCartHover(true)}
              onMouseLeave={() => setCartHover(false)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Panier"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
              </svg>
              <motion.span
                animate={cartHover ? { scale: [1, 1.3, 1] } : {}}
                className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF6F00] text-[10px] font-bold"
              >
                2
              </motion.span>
            </motion.button>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-4 mt-2 overflow-hidden rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col p-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 py-3 text-white/90 last:border-0"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#configurateur"
                onClick={() => setOpen(false)}
                className="mt-3 rounded-full bg-[#E60023] py-3 text-center text-sm font-semibold text-white"
              >
                Creer mon sac
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
