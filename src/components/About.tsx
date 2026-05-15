import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="section-padding grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <span className="label-text absolute -top-12 left-0 -rotate-90 origin-left">
            Philosophy
          </span>
          <h2 className="text-5xl md:text-6xl font-serif italic leading-[0.9]">
            AIML <br />
            <span className="not-italic opacity-30">Student</span> 
          </h2>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6 text-white/70 font-sans text-lg leading-relaxed max-w-xl"
        >
          <p>
            I am an AIML Student at Saveetha Engineering College, driven by the challenge of building intelligent systems that feel natural and intuitive.
          </p>
          <p>
            My current focus lies at the intersection of Machine Learning and Computer Vision, where I explore how machines can perceive and interpret the world with human-like precision.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 lg:pt-0">
        {[
          { label: 'College', value: 'Saveetha Engineering College' },
          { label: 'Career Goal', value: 'AIML Engineer' },
          { label: 'Interests', value: 'Machine Learning, Computer Vision' },
          { label: 'Current Focus', value: 'Scalable AI Architectures' },
        ].map((item, index) => (
          <motion.div 
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * index }}
            className="border-l border-white/10 pl-6 py-4"
          >
            <span className="label-text block mb-2">{item.label}</span>
            <span className="font-serif text-xl italic">{item.value}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
