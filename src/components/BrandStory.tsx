import { motion } from 'framer-motion';

const stats = [
  { value: '12+', label: 'Ans d expertise' },
  { value: '3 400', label: 'Sacs crees' },
  { value: '98%', label: 'Clients satisfaits' },
  { value: '48h', label: 'Delai express' },
];

const steps = [
  { num: '01', title: 'Selection du cuir', desc: 'Cuirs pleine fleur issus de tanneries europeennes certifiees.' },
  { num: '02', title: 'Decoupe sur mesure', desc: 'Chaque piece est tracee selon vos dimensions et preferences.' },
  { num: '03', title: 'Couture a la main', desc: 'Artisans maroquiniers, points sellier et finitions irreprochables.' },
  { num: '04', title: 'Livraison soignee', desc: 'Emballage premium et suivi commande integre a Shopify.' },
];

export default function BrandStory() {
  return (
    <section id="histoire" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl">
              <img
                src="https://images.unsplash.com/photo-1556905055-336f56e66b5f?w=800&q=80&auto=format&fit=crop"
                alt="Artisan au travail"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-4 max-w-[200px] rounded-2xl bg-[#E60023] p-5 text-white shadow-xl sm:-right-8 sm:max-w-[240px]"
            >
              <p className="text-3xl font-bold">100%</p>
              <p className="mt-1 text-sm text-white/90">Fait main en France</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-[#4CAF50] uppercase">
              Notre histoire
            </span>
            <h2 className="mt-3 text-3xl font-bold text-black sm:text-4xl">
              L art du sac sur mesure, depuis 2012
            </h2>
            <p className="mt-5 text-black/60 leading-relaxed">
              Atelier Lignee est ne d une passion pour la maroquinerie d exception. Notre mission :
              offrir une experience e-commerce fluide ou chaque client sculpte un sac unique, tout en
              preservant le savoir-faire artisanal francais.
            </p>
            <p className="mt-4 text-black/60 leading-relaxed">
              Votre future boutique Shopify integrera notre configurateur, vos options de commande
              et un back-office simplifie pour gerer chaque creation sans application tierce.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center sm:text-left"
                >
                  <p className="text-2xl font-bold text-[#E60023] sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs text-black/50 sm:text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-black/5 bg-[#FAFAFA] p-6 transition-shadow hover:shadow-lg"
            >
              <span className="text-4xl font-bold text-[#FFC0CB]/80">{step.num}</span>
              <h3 className="mt-3 font-semibold text-black">{step.title}</h3>
              <p className="mt-2 text-sm text-black/55">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
