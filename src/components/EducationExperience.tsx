import { motion } from 'motion/react';

export default function EducationExperience() {
  const education = [
    {
      college: 'Saveetha Engineering College',
      degree: 'B.Tech - AIML',
      year: 'Year 1',
      cgpa: '9.0',
      details: 'Focusing on foundations of Artificial Intelligence and Mathematical modeling.'
    }
  ];

  const experience = [
    {
      role: 'Photography Website',
      company: 'Freelance Project',
      period: '2025',
      details: 'Designed and developed a premium photography portfolio with custom galleries and smooth animations.'
    },
    {
      role: 'Project Lead',
      company: 'Academic Projects',
      period: 'Present',
      details: 'Leading small teams in developing AIML based solutions for local challenges.'
    }
  ];

  return (
    <section className="section-padding bg-black/40 border-b border-white/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Education */}
        <div>
          <div className="mb-12 border-b border-white/10 pb-6 flex justify-between items-baseline">
            <h2 className="text-3xl italic font-serif lowercase">Education</h2>
            <span className="label-text">Academic Path</span>
          </div>
          
          <div className="space-y-12">
            {education.map((edu, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{edu.college}</h3>
                    <p className="label-text text-white/40">{edu.degree} — {edu.year}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-serif text-3xl italic">{edu.cgpa}</span>
                    <span className="label-text">CGPA</span>
                  </div>
                </div>
                <p className="font-sans text-white/50 leading-relaxed max-w-lg text-sm">
                  {edu.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="mb-12 border-b border-white/10 pb-6 flex justify-between items-baseline">
            <h2 className="text-3xl italic font-serif lowercase">Experience</h2>
            <span className="label-text">Professional Journey</span>
          </div>

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="relative pl-8 border-l border-white/10"
              >
                <div className="absolute -left-[1px] top-2 w-[1px] h-4 bg-white" />
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                    <p className="label-text text-white/40">{exp.company}</p>
                  </div>
                  <span className="label-text opacity-40">{exp.period}</span>
                </div>
                <p className="font-sans text-white/50 leading-relaxed max-w-lg text-sm">
                  {exp.details}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
