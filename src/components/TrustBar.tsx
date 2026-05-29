import { motion } from 'framer-motion';

const items = [
  { label: 'Livraison offerte', sub: 'Des 150 €' },
  { label: 'Retours gratuits', sub: 'Sous 30 jours' },
  { label: 'Paiement securise', sub: 'Shopify Payments' },
  { label: 'Garantie 2 ans', sub: 'Artisanale' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-black/5 bg-white py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-center text-center sm:items-start sm:text-left"
          >
            <span className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#4CAF50]/10 text-[#4CAF50]">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <p className="text-sm font-semibold text-black">{item.label}</p>
            <p className="text-xs text-black/45">{item.sub}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
