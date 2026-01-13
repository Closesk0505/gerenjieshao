
import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 text-center z-10">
        <div className="mb-8 relative inline-block animate-float">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-2 border-cyan-500/50 p-1 bg-slate-900 neon-border">
            <img 
              src="https://picsum.photos/seed/profile/400" 
              alt="Avatar" 
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-cyan-500 text-slate-950 p-2 rounded-lg font-bold text-xs font-tech uppercase">
            Active
          </div>
        </div>

        <h2 className="text-cyan-400 font-tech tracking-[0.3em] text-sm md:text-base mb-4 uppercase">
          Full Stack Developer & AI Enthusiast
        </h2>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 font-tech leading-tight">
          你好, 我是 <span className="bg-gradient-to-r from-cyan-400 via-white to-purple-500 bg-clip-text text-transparent">智研</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">
          专注于构建现代化的、高性能的 Web 应用程序。将先进的科技设计美学与前沿的 AI 技术结合，打造极致的用户体验。
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#projects" className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-full transition-all duration-300 transform hover:scale-105 neon-border">
            查看项目
          </a>
          <a href="#contact" className="px-8 py-4 border border-slate-700 hover:border-cyan-500 text-white font-bold rounded-full transition-all duration-300 backdrop-blur-sm">
            开始沟通
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-slate-500" />
      </div>
    </section>
  );
};

export default Hero;
