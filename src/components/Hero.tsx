import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { useState } from 'react';

const Hero = () => {
  const [showReel, setShowReel] = useState(false);

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/20782024/pexels-photo-20782024.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'grayscale(0.6) contrast(1.15)'
          }}
        />
      </motion.div>
      
      {/* Multiple gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-10" />

      {/* Grain texture overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
      }} />

      {/* Side text decorations */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-6 items-center">
        <div className="w-[1px] h-24 bg-white/20" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30" style={{ writingMode: 'vertical-rl' }}>
          @saleem.jpeg
        </span>
        <div className="w-[1px] h-24 bg-white/20" />
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20 hidden lg:flex flex-col gap-6 items-center">
        <div className="w-[1px] h-24 bg-white/20" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/30" style={{ writingMode: 'vertical-rl' }}>
          Visual Storyteller
        </span>
        <div className="w-[1px] h-24 bg-white/20" />
      </div>

      {/* Main content */}
      <div className="relative z-20 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span 
            className="text-xs md:text-sm uppercase tracking-[0.5em] text-white/40 mb-6 block"
            initial={{ letterSpacing: '0.1em' }}
            animate={{ letterSpacing: '0.5em' }}
            transition={{ delay: 0.5, duration: 1.5 }}
          >
            Photographer & Visual Artist
          </motion.span>
          
          <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-black text-white tracking-tighter mb-8 leading-[0.85]">
            SALEEM
            <span className="text-white/15">.JPEG</span>
          </h1>
          
          <p className="text-base md:text-lg text-white/50 max-w-xl mx-auto font-light leading-relaxed mb-12">
            Capturing the raw essence of urban life and human emotion 
            through a cinematic lens. Based in the streets, inspired by the light.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#gallery"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 transition-all hover:scale-105"
          >
            Explore Work
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </a>
          <button 
            onClick={() => setShowReel(!showReel)}
            className="group inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white rounded-full hover:bg-white/5 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Play className="w-3 h-3 fill-white text-white ml-0.5" />
            </div>
            Watch Reel
          </button>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="flex items-center justify-center gap-8 md:gap-16 mt-16"
        >
          {[
            { value: '200+', label: 'Projects' },
            { value: '50k+', label: 'Community' },
            { value: '5+', label: 'Years' }
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-xl md:text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/20">Scroll</span>
        <div className="w-[1px] h-8 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-full h-1/2 bg-white/60"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
