import { motion } from 'framer-motion';

const services = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Portrait Sessions",
    description: "From headshots to creative portraits, I capture your personality in every frame. Studio or on-location, natural light or strobe.",
    price: "From $250",
    features: ["1-2 hour session", "20+ edited photos", "Multiple outfits", "Online gallery"]
  },

  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
        <circle cx="8.5" cy="8.5" r="1.5"/>
        <polyline points="21 15 16 10 5 21"/>
      </svg>
    ),
    title: "Brand & Commercial",
    description: "Elevate your brand with striking visual content. From product photography to lifestyle shoots, I create images that convert.",
    price: "From $500",
    features: ["Brand consultation", "10-30 final images", "Social media ready", "Usage license"]
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
    title: "Creative Direction",
    description: "Need help conceptualizing your shoot? I offer full creative direction — from mood boards and styling to location scouting and execution.",
    price: "From $350",
    features: ["Mood board creation", "Location scouting", "Styling guidance", "Shot list planning"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4 block">What I Offer</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">Services</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Every project is unique. Let's collaborate to create visuals that tell your story with authenticity and impact.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-black border border-white/5 rounded-3xl p-8 md:p-10 hover:border-white/20 transition-all duration-500 relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6 group-hover:bg-white group-hover:text-black transition-all duration-500">
                  {service.icon}
                </div>
                
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                  <span className="text-sm font-semibold text-white/60 bg-white/5 px-4 py-2 rounded-full whitespace-nowrap ml-4">
                    {service.price}
                  </span>
                </div>
                
                <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
                      {feature}
                    </div>
                  ))}
                </div>

                <a 
                  href="#contact" 
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-white transition-colors"
                >
                  Book Now
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
