import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/menu', label: 'Menu' },
  { path: '/gallery', label: 'Galerie' },
  { path: '/events', label: 'Événements' },
  { path: '/reservation', label: 'Réservation' },
  { path: '/contact', label: 'Contact' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white font-sans">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#1a1a1a]/95 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className={`flex justify-between items-center transition-all duration-300 ${
            isScrolled ? 'py-4' : 'py-6'
          }`}>
            <Link to="/" className="flex items-center gap-2">
              <span className="text-2xl md:text-3xl font-serif italic font-black text-[#EBC03F]">Lola.</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium uppercase tracking-wider transition-all hover:text-[#EBC03F] ${
                    location.pathname === link.path ? 'text-[#EBC03F]' : 'text-white/70'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed left-4 right-4 top-24 mx-auto z-40 md:hidden"
          >
            <div className="bg-[#252525] border border-white/10 rounded-2xl p-4 shadow-xl">
              <div className="flex flex-col gap-2 text-center">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      location.pathname === link.path 
                        ? 'bg-[#EBC03F] text-black' 
                        : 'text-white/70 hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>{children}</main>

      <footer className="bg-[#111] border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <Link to="/" className="inline-block mb-4">
                <span className="text-3xl font-serif italic font-black text-[#EBC03F]">Lola.</span>
              </Link>
              <p className="text-white/50 text-sm max-w-md leading-relaxed mb-6">
                Café & Bistro d'exception à Abidjan. Une expérience culinaireunique dans une atmosphère chaleure et élégante.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EBC03F] hover:text-black transition-all">
                  <Instagram size={18} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#EBC03F] hover:text-black transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#EBC03F] mb-4">Navigation</h4>
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-[#EBC03F] mb-4">Contact</h4>
              <address className="flex flex-col gap-3 text-sm text-white/50 not-italic">
                <p className="flex items-center gap-2">
                  <MapPin size={16} /> Abidjan, Côte d'Ivoire
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} /> +225 00 000 0000
                </p>
                <p className="flex items-center gap-2">
                  <Clock size={16} /> 8h - 22h
                </p>
              </address>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 mt-12">
            <p className="text-sm text-white/30">© {new Date().getFullYear()} Lola Café. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}