import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Clock, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Contact</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-black text-white mb-4">
            Nous Contacter
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Une question ? Besoin d'informations ? N'hésitez pas à nous écrire.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-[#1f1f1f] p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#EBC03F]/20 rounded-full flex items-center justify-center text-[#EBC03F]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Adresse</h3>
                  <p className="text-white/60">Abidjan, Côte d'Ivoire</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1f1f1f] p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#EBC03F]/20 rounded-full flex items-center justify-center text-[#EBC03F]">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Téléphone</h3>
                  <p className="text-white/60">+225 00 000 0000</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1f1f1f] p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#EBC03F]/20 rounded-full flex items-center justify-center text-[#EBC03F]">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Email</h3>
                  <p className="text-white/60">contact@lolacafe.ci</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1f1f1f] p-8 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#EBC03F]/20 rounded-full flex items-center justify-center text-[#EBC03F]">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Horaires</h3>
                  <p className="text-white/60">8h - 22h, tous les jours</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#1f1f1f] rounded-full flex items-center justify-center hover:bg-[#EBC03F] hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#1f1f1f] rounded-full flex items-center justify-center hover:bg-[#EBC03F] hover:text-black transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#1f1f1f] rounded-3xl p-12 text-center"
              >
                <div className="w-20 h-20 bg-[#EBC03F]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} className="text-[#EBC03F]" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-4">Message envoyé!</h2>
                <p className="text-white/60 mb-6">
                  Merci pour votre message. Nous vous répondrons sous 24h.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#1f1f1f] rounded-3xl p-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-white/60 mb-2">Nom</label>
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
                    <label className="block text-sm font-bold text-white/60 mb-2">Sujet</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F]"
                      placeholder="Sujet de votre message"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/60 mb-2">Message</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-4 py-4 bg-[#2a2a2a] border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-[#EBC03F] resize-none"
                      placeholder="Votre message..."
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#EBC03F] text-black font-bold uppercase tracking-wider rounded-xl hover:scale-[1.02] transition-transform"
                  >
                    Envoyer le message
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}