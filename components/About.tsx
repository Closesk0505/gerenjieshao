
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <img 
              src="https://picsum.photos/seed/workspace/800/600" 
              alt="My Workspace" 
              className="relative z-10 rounded-3xl border border-slate-800 w-full object-cover aspect-video shadow-2xl"
            />
          </div>
          
          <div>
            <h3 className="text-cyan-400 font-tech text-sm tracking-widest mb-4 uppercase">个人简介 / Bio</h3>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-tech">构建未来的数字景观</h2>
            
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                我是一名拥有 5 年经验的高级前端工程师。在快节奏的互联网环境中，我始终保持着对新技术的好奇心。我不仅关注代码的稳定性，更注重界面的科技感与交互的流畅度。
              </p>
              <p>
                我的职业背景涵盖了从初创公司到大型科技企业的多个项目。我擅长使用 React 生态系统，并对 AI 集成（如 Gemini、OpenAI）有着深刻的理解。
              </p>
              <p>
                闲暇之余，我喜欢探索生成式艺术、研究最新的科幻电影，以及在各种开源社区中贡献代码。我坚信科技应该以最优雅的方式服务于人类。
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div>
                <div className="text-2xl font-bold text-white font-tech">50+</div>
                <div className="text-sm text-slate-500 uppercase tracking-tighter">完成项目</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white font-tech">5yr+</div>
                <div className="text-sm text-slate-500 uppercase tracking-tighter">开发经验</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
