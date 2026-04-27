import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd08e3?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1501339847302-ac426a4a44c7?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1498804103079-a6351b050e91?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1453614512568-c4024d6c6ca1?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1509042234760-864c17fc2c01?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1497935586351-b67a49eecbf3?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1445116572660-236099f1bcd6?w=800&h=600&fit=crop',
  'https://images.unsplash.com/photo-1504633339198-7f56236e84a4?w=800&h=600&fit=crop',
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-[#EBC03F] text-sm font-bold uppercase tracking-widest mb-4 block">Souvenirs</span>
          <h1 className="text-4xl md:text-6xl font-serif italic font-black text-white mb-4">
            Galerie
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
           Découvrez l'ambiance独一无二的 de Lola Café en images.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="aspect-square overflow-hidden rounded-2xl cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              <img 
                src={image} 
                alt={`Lola Café ${i + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors text-2xl"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={selectedImage}
              alt="Selected"
              className="max-w-full max-h-[90vh] rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}