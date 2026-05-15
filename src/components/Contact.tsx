import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-24">
      <div className="space-y-12">
        <div className="space-y-4 text-center lg:text-left">
          <span className="label-text">Connect</span>
          <h2 className="text-6xl md:text-8xl italic leading-tight">Get in <br /><span className="not-italic opacity-30">Touch</span></h2>
        </div>

        <div className="space-y-8 flex flex-col items-center lg:items-start">
          <div className="flex items-center gap-6 group cursor-pointer">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <Mail size={18} />
            </div>
            <div>
              <span className="block label-text mb-1">Email</span>
              <a href="mailto:karthicvasu15@gmail.com" className="text-xl font-serif italic lowercase">karthicvasu15@gmail.com</a>
            </div>
          </div>

          <div className="flex items-center gap-6 group cursor-pointer">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
              <Phone size={18} />
            </div>
            <div>
              <span className="block label-text mb-1">Phone</span>
              <a href="tel:7200180268" className="text-xl font-serif italic lowercase">+91 7200180268</a>
            </div>
          </div>

          <div className="flex gap-4 pt-8">
            <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="font-sans text-[10px] uppercase tracking-widest text-white/50">Available for projects</span>
            </div>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass p-8 md:p-12 rounded-3xl"
      >
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="font-sans text-[10px] uppercase tracking-widest text-white/30">Name</label>
              <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-white focus:outline-none transition-colors font-serif text-lg" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="font-sans text-[10px] uppercase tracking-widest text-white/30">Email</label>
              <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 focus:border-white focus:outline-none transition-colors font-serif text-lg" placeholder="john@example.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="font-sans text-[10px] uppercase tracking-widest text-white/30">Message</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 focus:border-white focus:outline-none transition-colors font-serif text-lg resize-none" placeholder="Let's build something beautiful..." />
          </div>
          <button className="w-full py-6 bg-white text-black font-sans font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-white/90 transition-opacity active:scale-[0.98] transition-transform">
            Send Message <Send size={16} />
          </button>
        </form>
      </motion.div>
    </section>
  );
}
