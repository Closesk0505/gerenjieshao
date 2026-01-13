
import React from 'react';
import { Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[2.5rem] border border-slate-800 p-8 md:p-12 overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Send size={120} className="text-cyan-400" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-tech">让我们开始<br/><span className="text-cyan-400">建立联系</span></h2>
              <p className="text-slate-400 mb-8 leading-relaxed">
                无论是新的项目合作，还是简单的技术探讨，我都非常欢迎。请随时通过以下方式联系我。
              </p>
              
              <div className="flex gap-4">
                {SOCIAL_LINKS.map((social, idx) => (
                  <a 
                    key={idx} 
                    href={social.href} 
                    className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-cyan-500 hover:text-slate-950 transition-all duration-300 transform hover:-translate-y-1"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  type="text" 
                  placeholder="您的姓名" 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-white"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="电子邮箱" 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-white"
                />
              </div>
              <div>
                <textarea 
                  rows={4} 
                  placeholder="您的消息..." 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-6 py-4 focus:outline-none focus:border-cyan-500 transition-colors text-white resize-none"
                ></textarea>
              </div>
              <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2">
                发送消息 <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
