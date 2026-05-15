import { motion } from 'motion/react';

const stats = [
  { label: 'Projects Completed', value: '04' },
  { label: 'Hackathons', value: '03' },
  { label: 'Certifications', value: '03' },
  { label: 'Years Learning', value: '01' }
];

export default function Achievements() {
  return (
    <section className="section-padding bg-[#0a0a0a] border-y border-white/5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-0 divide-x divide-white/5">
        {stats.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center justify-center text-center px-8 group"
          >
            <span className="text-6xl md:text-8xl font-serif italic mb-4 group-hover:text-white group-hover:not-italic transition-all duration-500">
              {stat.value}
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/30">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
