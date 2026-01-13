
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-purple-400 font-tech text-sm tracking-widest mb-4 uppercase">技术栈 / Tech Stack</h3>
          <h2 className="text-3xl md:text-4xl font-bold font-tech">核心技能展示</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {SKILLS.map((skill, index) => (
            <div 
              key={index} 
              className="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 group hover:-translate-y-2 text-center"
            >
              <div className="inline-flex items-center justify-center p-4 rounded-xl bg-slate-800 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors mb-4">
                {skill.icon}
              </div>
              <h4 className="text-white font-medium mb-1">{skill.name}</h4>
              <p className="text-xs text-slate-500 uppercase font-tech tracking-wider">{skill.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
