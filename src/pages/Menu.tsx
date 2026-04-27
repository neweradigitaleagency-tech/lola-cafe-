import { useState } from 'react';
import { motion } from 'motion/react';

const MENU_CATEGORIES = [
  {
    name: 'Petit-déjeuner',
    items: [
      { name: 'Lola Breakfast', price: '8 500', desc: 'Œufs brouillés, bacon grillé, toast, café ou thé', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=400&h=300&fit=crop' },
      { name: 'Pancakes Lola', price: '7 000', desc: 'Pancakes maison, sirop d\'érable, fruits frais', image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop' },
      { name: 'Avocado Toast', price: '6 500', desc: 'Pain grillé, avocat écrasé, œuf poché, établish', image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c4d3?w=400&h=300&fit=crop' },
      { name: 'Bol Bouddha', price: '7 500', desc: 'Granola, yaour t grec, fruits, miel', image: 'https://images.unsplash.com/photo-1511690656952-34342d5c71ec?w=400&h=300&fit=crop' },
    ]
  },
  {
    name: 'Déjeuner',
    items: [
      { name: 'Salade César', price: '8 000', desc: 'Poulet grillé, laitue romaine, parmesan, croutons', image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop' },
      { name: 'Burger Lola', price: '10 000', desc: 'Steakhouse, cheddar, bacon, frites', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
      { name: 'Quinoa Bowl', price: '9 500', desc: 'Quinoa, légumes rôtis, pois chiches, tahini', image: 'https://images.unsplash.com/photo-1512621776951-a5780d422c7e?w=400&h=300&fit=crop' },
      { name: 'Sandwich Panini', price: '7 500', desc: 'Jambon, fromage, légumes, sauce maison', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c8af?w=400&h=300&fit=crop' },
    ]
  },
  {
    name: 'Dîner',
    items: [
      { name: 'Filet de Poisson', price: '18 000', desc: 'Dorade, purée, légumes de saison', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop' },
      { name: 'Steak Frites', price: '22 000', desc: 'Entrecôte, frites, sauce béarnaise', image: 'https://images.unsplash.com/photo-1546842931-4d3f16dd9fad?w=400&h=300&fit=crop' },
      { name: 'Poulet Rôti', price: '15 000', desc: 'Poulet fermier, pommes purée, sauce', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop' },
      { name: 'Risotto', price: '14 000', desc: 'Risotto aux champignons, parmesan', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop' },
    ]
  },
  {
    name: 'Desserts',
    items: [
      { name: 'Tarte Tatin', price: '5 000', desc: 'Tarte tatin, crème anglaise', image: 'https://images.unsplash.com/photo-1562007908-17c67e8786c8?w=400&h=300&fit=crop' },
      { name: 'Crème Brûlée', price: '4 500', desc: 'Crème brûlée à la vanille', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=300&fit=crop' },
      { name: 'Moelleux', price: '5 500', desc: 'Moelleux au chocolat, glace', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476d?w=400&h=300&fit=crop' },
      { name: 'Mille-feuille', price: '5 000', desc: 'Mille-feuille/crème pâtissière', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop' },
    ]
  },
  {
    name: 'Boissons',
    items: [
      { name: 'Café Latte', price: '2 500', desc: 'Café espresso au lait', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop' },
      { name: 'Thé Signature', price: '2 000', desc: 'Thé aux herbes variées', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop' },
      { name: 'Jus	Frais', price: '3 000', desc: 'Jus d\'orange, mangue, ananas', image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop' },
      { name: 'Smoothie', price: '4 000', desc: 'Smoothie fruits rouges', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb69125?w=400&h=300&fit=crop' },
    ]
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Petit-déjeuner');

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Notre Carte</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-black text-white mb-4">
            Le Menu
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Découvrez notre sélection de plats préparés avec des ingrédients frais et locaux.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all ${
                activeCategory === category.name
                  ? 'bg-[#EBC03F] text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_CATEGORIES
            .find(c => c.name === activeCategory)
            ?.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-[#1f1f1f] rounded-2xl overflow-hidden group"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold text-white">{item.name}</h3>
                    <span className="text-[#EBC03F] font-bold">{item.price} F</span>
                  </div>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}