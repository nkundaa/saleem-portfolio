import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ImageData {
  url: string;
  title: string;
  category: string;
}

interface LightboxProps {
  images: ImageData[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (index: number) => void;
}

const Lightbox = ({ images, currentIndex, isOpen, onClose, onPrev, onNext, onGoTo }: LightboxProps) => {
  const image = images[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-3 text-white/60 hover:text-white transition-colors bg-white/5 rounded-full hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 md:left-8 z-10 p-3 text-white/60 hover:text-white transition-colors bg-white/5 rounded-full hover:bg-white/10"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="max-w-5xl max-h-[80vh] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image?.url}
              alt={image?.title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <p className="text-xs uppercase tracking-widest text-white/50">{image?.category}</p>
              <h3 className="text-xl font-semibold text-white">{image?.title}</h3>
              <p className="text-sm text-white/40 mt-1">{currentIndex + 1} / {images.length}</p>
            </div>
          </motion.div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 md:right-8 z-10 p-3 text-white/60 hover:text-white transition-colors bg-white/5 rounded-full hover:bg-white/10"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          {/* Thumbnail strip */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); onGoTo(i); }}
                className={`w-12 h-12 rounded-md overflow-hidden transition-all ${
                  i === currentIndex ? 'ring-2 ring-white scale-110' : 'opacity-40 hover:opacity-70'
                }`}
              >
                <img src={images[i].url} alt={images[i].title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
