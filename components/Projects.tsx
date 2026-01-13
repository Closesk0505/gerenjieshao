
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h3 className="text-cyan-400 font-tech text-sm tracking-widest mb-4 uppercase">个人作品 / Portfolio</h3>
            <h2 className="text-3xl md:text-4xl font-bold font-tech">精选项目案例</h2>
          </div>
          <p className="text-slate-400 max-w-md text-right hidden md:block">
            这里展示了我最近参与的一些极具挑战性的项目，涵盖了数据可视化、人工智能以及区块链应用。
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={index} 
              className="group bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all shadow-xl"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-slate-800/80 backdrop-blur-sm text-cyan-400 px-2 py-1 rounded uppercase font-tech border border-cyan-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{project.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <a 
                  href={project.link} 
                  className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-cyan-400 transition-colors"
                >
                  了解更多 <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
