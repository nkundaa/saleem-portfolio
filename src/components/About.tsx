import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
              <img 
                src="https://images.pexels.com/photos/36455649/pexels-photo-36455649.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800" 
                alt="Saleem" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-zinc-900 -z-10 rounded-full blur-3xl opacity-50" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-5xl font-bold text-white tracking-tighter">
              Capturing the <br/>
              <span className="text-zinc-500 underline decoration-zinc-700 underline-offset-8">Unseen Stories</span>
            </h2>
            <p className="text-xl text-gray-400 font-light leading-relaxed">
              I am Saleem, a digital artist and photographer obsessed with the interplay of light and shadow in urban environments. 
              My work explores the quiet moments of chaos, the beauty in the mundane, and the raw emotions of the city.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-white font-bold text-3xl">5+</h4>
                <p className="text-gray-500 text-sm">Years Experience</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-3xl">50k+</h4>
                <p className="text-gray-500 text-sm">Community</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-3xl">200+</h4>
                <p className="text-gray-500 text-sm">Projects Done</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-3xl">12</h4>
                <p className="text-gray-500 text-sm">Exhibitions</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
