import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

export default function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    const message = `Bonjour! Je souhaiterais réserver une table pour ${formData.guests} personnes le ${formData.date} à ${formData.time}. Nom: ${formData.name}. Téléphone: ${formData.phone}`;
    window.open(`https://wa.me/22500000000?text=${encodeURIComponent(message)}`, '_blank');
  };

  const times = ['12:00', '12:30', '13:00', '13:30', '14:00', '19:00', '19:30', '20:00', '20:30', '21:00'];
  const guestCounts = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'];

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Réservation</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-black text-white mb-4">
            Réservez Votre Table
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Réservez votre table et venez vivre l'expérience Lola.
          </p>
        </motion.div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1f1f1f] rounded-3xl p-12 text-center"
          >
            <div className="w-20 h-20 bg-[#EBC03F]/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-[#EBC03F]" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Merci pour votre demande!</h2>
            <p className="text-white/60 mb-6">
              Nous avons envoyé votre demande par WhatsApp. Nous vous confirmerons sous peu.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors"
            >
              Faire une autre réservation
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-[#1f1f1f] rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Nom complet</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F]"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F]"
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Téléphone</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F]"
                  placeholder="+225 00 000 0000"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Nombre de personnes</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#EBC03F]"
                >
                  {guestCounts.map((count) => (
                    <option key={count} value={count} className="bg-[#2a2a2a]">{count} personne{count === '1' ? '' : 's'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Date</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#EBC03F]"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-white/60 mb-2">Heure</label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#EBC03F]"
                >
                  <option value="" className="bg-[#2a2a2a]">Sélectionner une heure</option>
                  {times.map((time) => (
                    <option key={time} value={time} className="bg-[#2a2a2a]">{time}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mb-8">
              <label className="block text-sm font-bold text-white/60 mb-2">Message (optionnel)</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F] resize-none"
                placeholder="Informations supplémentaires..."
              />
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-[#EBC03F] text-black font-bold uppercase tracking-wider rounded-xl hover:scale-[1.02] transition-transform"
            >
              Réserver via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}