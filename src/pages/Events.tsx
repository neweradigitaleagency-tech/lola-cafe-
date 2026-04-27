import { motion } from 'motion/react';
import { Calendar, Users, Trophy, Music } from 'lucide-react';

const EVENTS = [
  {
    title: 'Soirée Jazz',
    description: 'Venez profiter d\'une soirée musicale exceptionnelle avec des musicians locaux.',
    date: '15 Mai 2026',
    time: '20h - 23h',
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a3bf117e0?w=600&h=400&fit=crop',
    type: 'music',
  },
  {
    title: 'Concours de Pâtisserie',
    description: 'Participez à notre concours de pâtisser ie et gagnez des prizes exclusifs!',
    date: '22 Mai 2026',
    time: '14h - 18h',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop',
    type: 'contest',
  },
  {
    title: 'Brunch Familial',
    description: 'Un brunch spécial pour toute la famille avec animations pour les enfants.',
    date: '每一周日',
    time: '11h - 15h',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    type: 'family',
  },
  {
    title: 'Dégustation Café',
    description: 'Découvrez les secrets du café avec notre barista expert.',
    date: '10 Juin 2026',
    time: '16h - 18h',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd08e3?w=600&h=400&fit=crop',
    type: 'workshop',
  },
];

const EVENT_ICONS: Record<string, React.ReactNode> = {
  music: <Music size={24} />,
  contest: <Trophy size={24} />,
  family: <Users size={24} />,
  workshop: <Calendar size={24} />,
};

export default function Events() {
  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Événements</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-black text-white mb-4">
            Événements & Actualités
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Join us for special events, contest and unforgettable moments at Lola Café.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {EVENTS.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#1f1f1f] rounded-2xl overflow-hidden group"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-[#EBC03F] mb-3">
                  {EVENT_ICONS[event.type]}
                  <span className="text-sm font-bold uppercase tracking-wider">{event.type}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                <p className="text-white/60 mb-4">{event.description}</p>
                <div className="flex items-center gap-6 text-sm text-white/40">
                  <span>{event.date}</span>
                  <span>{event.time}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-12 rounded-3xl bg-gradient-to-br from-[#EBC03F]/20 to-[#EBC03F]/5 border border-[#EBC03F]/20 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">Organisez votre événement chez Lola</h3>
          <p className="text-white/60 mb-6">
            Anniversaires, événements professionnels, meetings privés...
            Nous faisons de votre événement un moment inoubliable.
          </p>
          <a 
            href="/contact" 
            className="inline-flex px-8 py-4 bg-[#EBC03F] text-black font-bold uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Nous contacter
          </a>
        </motion.div>
      </div>
    </div>
  );
}