import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="px-6 py-12 md:px-12 md:py-16 border-t border-white/5 bg-black">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="font-serif text-3xl font-bold tracking-tighter">KV.</span>
          <p className="font-sans text-[10px] uppercase tracking-widest text-white/30">
            © 2026 Karthic V. All Rights Reserved.
          </p>
        </div>

        <div className="flex gap-12 font-sans text-[10px] uppercase tracking-widest text-white/40">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#" className="hover:text-white transition-colors">Resume</a>
        </div>

        <div className="text-center md:text-right">
          <p className="font-sans text-[10px] uppercase tracking-widest text-white/30 mb-2">Developed with precision</p>
          <div className="flex justify-center md:justify-end gap-2">
            <span className="w-1 h-1 rounded-full bg-white/20" />
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span className="w-1 h-1 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </footer>
  );
}
