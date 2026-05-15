import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    name: 'Likeminded',
    description: 'Connecting people for sports like cricket and tennis. A social platform built for sports enthusiasts to find local teammates instantly.',
    tech: ['ReactJS', 'Tailwind CSS', 'Firebase'],
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200',
    link: '#',
    github: 'https://github.com/karthic15'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="mb-24">
        <h2 className="text-6xl md:text-8xl italic mb-4">Selected <br /><span className="not-italic opacity-40">Works</span></h2>
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-12 bg-white/30" />
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/30">Case Studies</span>
        </div>
      </div>

      <div className="space-y-48">
        {projects.map((project, index) => (
          <motion.div 
            key={project.name}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
          >
            {/* Project Image */}
            <div className="w-full lg:w-3/5 overflow-hidden group relative aspect-video">
              <img 
                src={project.image} 
                alt={project.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-in-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700" />
            </div>

            {/* Project Content */}
            <div className="w-full lg:w-1/3 space-y-6">
              <span className="font-mono text-xs text-white/30">0{index + 1}</span>
              <h3 className="text-4xl md:text-5xl font-serif italic">{project.name}</h3>
              <p className="font-sans text-white/60 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-3">
                {project.tech.map(t => (
                  <span key={t} className="text-[10px] font-sans uppercase tracking-widest border border-white/10 px-3 py-1 rounded-full whitespace-nowrap">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-8 pt-6">
                <a 
                  href={project.link} 
                  className="flex items-center gap-2 group font-sans text-sm tracking-widest uppercase hover:text-white transition-colors"
                >
                  Live Demo <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
                <a 
                  href={project.github}
                  className="flex items-center gap-2 group font-sans text-sm tracking-widest uppercase hover:text-white transition-colors"
                >
                  View Code <Github size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
