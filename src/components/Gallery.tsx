import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import Lightbox from './Lightbox';

interface ImageData {
  url: string;
  title: string;
  category: string;
}

const images: ImageData[] = [
  {
    url: "https://images.pexels.com/photos/20782024/pexels-photo-20782024.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Urban Midnight",
    category: "Street"
  },
  {
    url: "https://images.pexels.com/photos/36455649/pexels-photo-36455649.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Silhouettes",
    category: "Portrait"
  },
  {
    url: "https://images.pexels.com/photos/35042071/pexels-photo-35042071.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "City Dusk",
    category: "Landscape"
  },
  {
    url: "https://images.pexels.com/photos/30125223/pexels-photo-30125223.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "The Vendor",
    category: "Documentary"
  },
  {
    url: "https://images.pexels.com/photos/30933293/pexels-photo-30933293.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Winter Walk",
    category: "Street"
  },
  {
    url: "https://images.pexels.com/photos/32260694/pexels-photo-32260694.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Neon Glow",
    category: "Creative"
  },
  {
    url: "https://images.pexels.com/photos/37851575/pexels-photo-37851575.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Geometric Light",
    category: "Minimal"
  },
  {
    url: "https://images.pexels.com/photos/15790325/pexels-photo-15790325.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Disconnected",
    category: "Street"
  },
  {
    url: "https://images.pexels.com/photos/33714925/pexels-photo-33714925.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Red Studio",
    category: "Portrait"
  },
  {
    url: "https://images.pexels.com/photos/17945059/pexels-photo-17945059.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Monochrome Mood",
    category: "Portrait"
  },
  {
    url: "https://images.pexels.com/photos/33852945/pexels-photo-33852945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
    title: "Avant Garde",
    category: "Creative"
  }
];

const categories = ['All', 'Street', 'Portrait', 'Creative', 'Documentary', 'Minimal', 'Landscape'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const isOpen = lightboxIndex >= 0;

  const filteredImages = activeFilter === 'All' 
    ? images 
    : images.filter(img => img.category === activeFilter);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(-1);
  }, []);

  const goPrev = useCallback(() => {
    setLightboxIndex(prev => prev > 0 ? prev - 1 : filteredImages.length - 1);
  }, [filteredImages.length]);

  const goNext = useCallback(() => {
    setLightboxIndex(prev => prev < filteredImages.length - 1 ? prev + 1 : 0);
  }, [filteredImages.length]);

  return (
    <section id="gallery" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Selected Work</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            A curated collection of moments frozen in time — from the streets to the studio.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-white text-black'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => (
              <motion.div
                key={img.title}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative aspect-[3/4] overflow-hidden bg-zinc-900 rounded-xl cursor-pointer"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                  <div className="flex justify-end">
                    <div className="p-2 bg-white/10 backdrop-blur-md rounded-full">
                      <Expand className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-1">{img.category}</p>
                    <h3 className="text-lg font-semibold text-white">{img.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <a
            href="https://www.instagram.com/saleem.jpeg/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white hover:text-black transition-all duration-300 font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            See More on Instagram
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        images={filteredImages}
        currentIndex={lightboxIndex >= 0 ? lightboxIndex : 0}
        isOpen={isOpen}
        onClose={closeLightbox}
        onPrev={goPrev}
        onNext={goNext}
        onGoTo={openLightbox}
      />
    </section>
  );
};

export default Gallery;
