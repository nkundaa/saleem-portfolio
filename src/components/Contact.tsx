import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-zinc-900 rounded-[3rem] p-12 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl font-bold text-white mb-6">Let's Create <br/>Something Special.</h2>
              <p className="text-gray-400 mb-12 max-w-md">
                Whether you have a project in mind, want to purchase a print, or just want to say hi, I'd love to hear from you.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span>hello@saleem.jpeg</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span>New York City, NY</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>

            <form className="space-y-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full px-8 py-6 bg-black/50 border border-white/10 rounded-3xl text-white outline-none focus:border-white transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full px-8 py-6 bg-black/50 border border-white/10 rounded-3xl text-white outline-none focus:border-white transition-colors"
              />
              <textarea 
                rows={5} 
                placeholder="Message" 
                className="w-full px-8 py-6 bg-black/50 border border-white/10 rounded-3xl text-white outline-none focus:border-white transition-colors resize-none"
              />
              <button className="w-full py-6 bg-white text-black font-bold rounded-3xl hover:bg-zinc-200 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
