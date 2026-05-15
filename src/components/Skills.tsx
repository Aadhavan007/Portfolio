import { motion } from 'motion/react';

const skills = [
  { name: 'React.js', level: 90 },
  { name: 'Python', level: 85 },
  { name: 'UI/UX', level: 80 },
  { name: 'AI/ML', level: 88 },
  { name: 'Node.js', level: 75 },
  { name: 'Tailwind', level: 95 },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-y border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div className="label-text">Core Expertise</div>
          <div className="space-y-8">
            {skills.slice(0, 3).map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-xs mb-3 font-sans uppercase tracking-widest">
                  <span className="text-white/80">{skill.name}</span>
                  <span className="opacity-40">{skill.level}%</span>
                </div>
                <div className="h-[1px] bg-white/10 w-full relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-white absolute top-0 left-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-10">
          <div className="label-text">Tools & Tech</div>
          <div className="space-y-8">
            {skills.slice(3).map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-xs mb-3 font-sans uppercase tracking-widest">
                  <span className="text-white/80">{skill.name}</span>
                  <span className="opacity-40">{skill.level}%</span>
                </div>
                <div className="h-[1px] bg-white/10 w-full relative">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-white absolute top-0 left-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
