// Added React import to fix "Cannot find namespace 'React'" error
import React from 'react';

export interface Skill {
  name: string;
  category: string;
  icon: React.ReactNode;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

export interface NavLink {
  name: string;
  href: string;
}