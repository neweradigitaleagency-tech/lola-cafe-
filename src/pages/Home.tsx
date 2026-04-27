import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { UtensilsCrossed, ArrowRight, Star, Clock, MapPin } from 'lucide-react';

const FEATURED_MENUS = [
  {
    name: 'Petit-déjeuner',
    description: 'Pancakes, œufs, cafés artisanaux',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=400&fit=crop',
    price: '3 500 - 8 000'
  },
  {
    name: 'Déjeuner',
    description: 'Salades, sandwiches, bowls',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop',
    price: '5 000 - 12 000'
  },
  {
    name: 'Dîner',
    description: 'Plats mijotés, grillades',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    price: '8 000 - 25 000'
  },
];

const TESTIMONIALS = [
  {
    name: 'Marie D.',
    text: ' Ambiente exceptionnel! Le meilleur café de la ville. Je recommande sincèrement.',
    rating: 5,
  },
  {
    name: 'Jean K.',
    text: 'Une vraie perle cachée à Abidjan. Les pâtisseries sont divines.',
    rating: 5,
  },
  {
    name: 'Sarah B.',
    text: 'Parfait pour les rendez-vous professionnels. Cadre élégant et서비스 impeccable.',
    rating: 5,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&h=1080&fit=crop" 
            alt="Lola Café Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">
              Café & Bistro
            </span>
            <h1 className="text-5xl md:text-7xl font-serif italic font-black text-white mb-6 leading-tight">
              L'excellence<br />
              <span className="text-[#EBC03F]">goutte</span> ici.
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-lg">
              Bienvenue chez Lola, où chaque tasse est préparee avec passion et chaque plat raconte une histoire.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/reservation" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#EBC03F] text-black font-bold uppercase tracking-wider hover:scale-105 transition-transform"
              >
                Réserver une table
                <ArrowRight size={20} />
              </Link>
              <Link 
                to="/menu" 
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-colors"
              >
                Voir le menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/*Info Bar */}
      <section className="bg-[#EBC03F] py-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <Clock size={24} className="text-black" />
            <div>
              <p className="font-bold text-black">Ouvert</p>
              <p className="text-sm text-black/70">8h - 22h, tous les jours</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin size={24} className="text-black" />
            <div>
              <p className="font-bold text-black">Adresse</p>
              <p className="text-sm text-black/70">Abidjan, Côte d'Ivoire</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <UtensilsCrossed size={24} className="text-black" />
            <div>
              <p className="font-bold text-black">Cuisine</p>
              <p className="text-sm text-black/70">Française & Ivoirienne</p>
            </div>
          </div>
        </div>
      </section>

      {/* Menus Preview */}
      <section className="py-24 px-6 bg-[#1a1a1a]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Nos Menus</span>
            <h2 className="text-4xl md:text-5xl font-serif italic font-black text-white">
              Une expérience<br />pour chaque moment
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {FEATURED_MENUS.map((menu, i) => (
              <motion.div
                key={menu.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3]">
                  <img 
                    src={menu.image} 
                    alt={menu.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors" />
                </div>
                <h3 className="text-2xl font-serif italic text-white mb-1">{menu.name}</h3>
                <p className="text-white/60 mb-2">{menu.description}</p>
                <p className="text-[#EBC03F] font-bold">{menu.price} F CFA</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/menu" 
              className="inline-flex items-center gap-2 text-[#EBC03F] font-bold uppercase tracking-wider hover:gap-4 transition-all"
            >
              Voir tout le menu <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-[#151515]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Témoignages</span>
            <h2 className="text-4xl md:text-5xl font-serif italic font-black text-white">
              Ce qu'ils disent
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, i) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#1f1f1f] p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, r) => (
                    <Star key={r} size={16} className="fill-[#EBC03F] text-[#EBC03F]" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <p className="text-[#EBC03F] font-bold">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-[#1a1a1a]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl bg-gradient-to-br from-[#EBC03F]/20 to-[#EBC03F]/5 border border-[#EBC03F]/20"
          >
            <h2 className="text-3xl md:text-4xl font-serif italic font-black text-white mb-4">
              Prêt à vivre l'expérience Lola ?
            </h2>
            <p className="text-white/60 mb-8">
              Réservez votre table maintenant et laissez-vous tenter par nos délices.
            </p>
            <Link 
              to="/reservation" 
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#EBC03F] text-black font-bold uppercase tracking-wider hover:scale-105 transition-transform"
            >
              Réserver maintenant
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}