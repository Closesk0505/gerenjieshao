
import React from 'react';
import { 
  Code2, 
  Cpu, 
  Database, 
  Globe, 
  Layout, 
  MessageSquare, 
  Github, 
  Twitter, 
  Mail, 
  Linkedin 
} from 'lucide-react';
import { Skill, Project, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: '首页', href: '#home' },
  { name: '关于', href: '#about' },
  { name: '技能', href: '#skills' },
  { name: '项目', href: '#projects' },
  { name: '联系', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'React / Next.js', category: 'Frontend', icon: <Layout className="w-6 h-6" /> },
  { name: 'TypeScript', category: 'Frontend', icon: <Code2 className="w-6 h-6" /> },
  { name: 'Node.js', category: 'Backend', icon: <Cpu className="w-6 h-6" /> },
  { name: 'PostgreSQL', category: 'Database', icon: <Database className="w-6 h-6" /> },
  { name: 'Tailwind CSS', category: 'Styling', icon: <Globe className="w-6 h-6" /> },
  { name: 'LLM Integration', category: 'AI', icon: <MessageSquare className="w-6 h-6" /> },
];

export const PROJECTS: Project[] = [
  {
    title: '星际数据可视化平台',
    description: '一个基于 D3.js 和 React 的实时数据监控系统，采用科幻风格的 UI 设计。',
    tags: ['React', 'D3.js', 'WebSockets'],
    image: 'https://picsum.photos/seed/tech1/600/400',
    link: '#',
  },
  {
    title: 'AI 辅助代码生成器',
    description: '利用 Gemini API 构建的智能开发助手，支持自然语言转代码和自动补全。',
    tags: ['Next.js', 'Gemini API', 'Tailwind'],
    image: 'https://picsum.photos/seed/tech2/600/400',
    link: '#',
  },
  {
    title: '去中心化社交协议',
    description: '基于区块链技术构建的安全社交媒体原型，强调隐私与所有权。',
    tags: ['Web3', 'Solidity', 'Ethers.js'],
    image: 'https://picsum.photos/seed/tech3/600/400',
    link: '#',
  },
];

export const SOCIAL_LINKS = [
  { icon: <Github className="w-5 h-5" />, href: '#', label: 'GitHub' },
  { icon: <Linkedin className="w-5 h-5" />, href: '#', label: 'LinkedIn' },
  { icon: <Twitter className="w-5 h-5" />, href: '#', label: 'Twitter' },
  { icon: <Mail className="w-5 h-5" />, href: 'mailto:contact@example.com', label: 'Email' },
];
