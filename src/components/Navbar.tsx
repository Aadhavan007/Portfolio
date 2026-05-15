import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-12 py-8 border-b border-white/10 bg-[#0A0A0A]/50 backdrop-blur-md"
    >
      <div className="text-xl font-bold tracking-tighter uppercase text-white">Karthic V.</div>
      
      <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-medium">
        {['Home', 'Projects', 'Skills', 'Contact'].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`}
            className="opacity-40 hover:opacity-100 transition-opacity text-white"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="px-4 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-widest text-white/60">
        Available for hire
      </div>
    </motion.nav>
  );
}
