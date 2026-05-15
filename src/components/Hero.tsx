import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="white" strokeWidth="0.1" />
          <path d="M0,40 Q25,20 50,40 T100,40" fill="none" stroke="white" strokeWidth="0.1" />
          <path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="white" strokeWidth="0.1" />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 px-6 max-w-5xl"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-sans text-xs uppercase tracking-[0.4em] text-white/50 mb-8 block"
        >
          AIML Engineering Student
        </motion.span>
        
        <h1 className="text-7xl md:text-9xl mb-8 leading-[0.9] font-serif italic tracking-tight">
          AIML <span className="not-italic opacity-30">Student</span>
        </h1>
        
        <p className="mt-4 text-white/40 leading-relaxed text-sm max-w-sm mx-auto font-sans tracking-wide">
          Building AI products & modern digital experiences at Saveetha Engineering College.
        </p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 relative"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border border-white/10 p-2 mx-auto flex items-center justify-center bg-white/[0.02]">
            <span className="text-white/10 text-4xl font-serif italic">KV</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-12 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-white/30">Scroll</span>
        <ArrowDown size={16} className="text-white/30" />
      </motion.div>
    </section>
  );
}
