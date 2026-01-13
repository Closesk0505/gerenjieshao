
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-xl font-tech font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent mb-2">
              DEV.PROTO
            </div>
            <p className="text-slate-500 text-sm">
              探索科技与艺术的边界，构建未来的数字体验。
            </p>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-500">
            <a href="#" className="hover:text-cyan-400 transition-colors">隐私政策</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">资源声明</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">开放协议</a>
          </div>
          
          <div className="text-slate-500 text-sm font-tech">
            &copy; {new Date().getFullYear()} ZHENG YAN. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
