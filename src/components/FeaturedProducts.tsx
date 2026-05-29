import { motion } from 'framer-motion';
import { featuredProducts } from '../data/products';

export default function FeaturedProducts() {
  return (
    <section id="collection" className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#FF6F00] uppercase">
              Collection
            </span>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Nos creations phares
            </h2>
          </div>
          <motion.a
            href="#configurateur"
            whileHover={{ x: 4 }}
            className="text-sm font-medium text-white/70 underline decoration-[#E60023] underline-offset-4 transition-colors hover:text-white"
          >
            Voir toute la boutique
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-white/5"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 rounded-full bg-[#E60023] px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
                  {product.tag}
                </span>
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-4 left-1/2 w-[calc(100%-2rem)] -translate-x-1/2 rounded-full bg-white py-2.5 text-xs font-semibold text-black opacity-0 transition-opacity group-hover:opacity-100 sm:text-sm"
                >
                  Personnaliser
                </motion.button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white">{product.name}</h3>
                <p className="mt-1 text-[#FF6F00] font-medium">{product.price} €</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
