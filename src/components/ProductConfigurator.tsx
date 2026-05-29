import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BASE_PRICE,
  sizes,
  colors,
  options,
  BagSize,
  BagColor,
} from '../data/products';

export default function ProductConfigurator() {
  const [size, setSize] = useState<BagSize>('moyen');
  const [color, setColor] = useState<BagColor>('cognac');
  const [selectedOptions, setSelectedOptions] = useState<string[]>(['bandouliere']);

  const currentColor = colors.find((c) => c.id === color)!;
  const sizePrice = sizes.find((s) => s.id === size)?.price ?? 0;
  const optionsPrice = options
    .filter((o) => selectedOptions.includes(o.id))
    .reduce((sum, o) => sum + o.price, 0);
  const total = BASE_PRICE + sizePrice + optionsPrice;

  const toggleOption = (id: string) => {
    setSelectedOptions((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    );
  };

  return (
    <section id="configurateur" className="relative overflow-hidden bg-[#FAFAFA] py-20 sm:py-28">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#FFC0CB]/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-[#4CAF50]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold tracking-[0.2em] text-[#E60023] uppercase">
            Configurateur
          </span>
          <h2 className="mt-3 text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
            Composez votre sac en direct
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-black/60">
            Selectionnez chaque detail et visualisez le resultat instantanement, comme sur votre future boutique Shopify.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/10">
              <div className="absolute left-4 top-4 z-10 rounded-full bg-black/80 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                Apercu en temps reel
              </div>
              <div className="aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#f5f5f5] to-[#e8e8e8]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${color}-${size}`}
                    src={currentColor.image}
                    alt={`Sac ${currentColor.label} taille ${size}`}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between border-t border-black/5 p-4 sm:p-6">
                <div>
                  <p className="text-sm text-black/50">Sac Atelier Lignee</p>
                  <p className="font-semibold text-black">
                    {currentColor.label} · {sizes.find((s) => s.id === size)?.label}
                  </p>
                </div>
                <motion.p
                  key={total}
                  initial={{ scale: 1.2, color: '#E60023' }}
                  animate={{ scale: 1, color: '#000' }}
                  className="text-2xl font-bold"
                >
                  {total} €
                </motion.p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wide text-black/40 uppercase">
                Taille
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {sizes.map((s) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    onClick={() => setSize(s.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`rounded-2xl border-2 px-3 py-4 text-center transition-colors sm:py-5 ${
                      size === s.id
                        ? 'border-[#E60023] bg-[#E60023]/5 text-[#E60023]'
                        : 'border-black/10 bg-white text-black hover:border-black/20'
                    }`}
                  >
                    <span className="block text-sm font-semibold sm:text-base">{s.label}</span>
                    {s.price > 0 && (
                      <span className="mt-1 block text-xs text-black/40">+{s.price} €</span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wide text-black/40 uppercase">
                Couleur
              </h3>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                {colors.map((c) => (
                  <motion.button
                    key={c.id}
                    type="button"
                    onClick={() => setColor(c.id)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-3 rounded-2xl border-2 p-3 transition-colors ${
                      color === c.id
                        ? 'border-[#FF6F00] bg-white shadow-md'
                        : 'border-black/10 bg-white hover:border-black/20'
                    }`}
                  >
                    <span
                      className="h-8 w-8 shrink-0 rounded-full border border-black/10 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span className="text-left text-xs font-medium text-black sm:text-sm">
                      {c.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold tracking-wide text-black/40 uppercase">
                Options
              </h3>
              <div className="flex flex-col gap-2">
                {options.map((opt) => {
                  const active = selectedOptions.includes(opt.id);
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleOption(opt.id)}
                      whileHover={{ x: 4 }}
                      className={`flex items-center justify-between rounded-2xl border-2 px-4 py-4 text-left transition-colors ${
                        active
                          ? 'border-[#4CAF50] bg-[#4CAF50]/5'
                          : 'border-black/10 bg-white hover:border-black/15'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-md border-2 transition-colors ${
                            active
                              ? 'border-[#4CAF50] bg-[#4CAF50] text-white'
                              : 'border-black/20'
                          }`}
                        >
                          {active && (
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                        <span className="text-sm font-medium text-black">{opt.label}</span>
                      </div>
                      <span className="text-sm text-black/50">+{opt.price} €</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02, boxShadow: '0 12px 40px rgba(230,0,35,0.35)' }}
              whileTap={{ scale: 0.98 }}
              className="w-full rounded-full bg-[#E60023] py-4 text-sm font-semibold text-white sm:text-base"
            >
              Ajouter au panier — {total} €
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
