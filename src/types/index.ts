export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  icon: string;
  posterGradient: string;
  glowColor: string;
  githubUrl: string;
  isComingSoon?: boolean;
}

export interface Skill {
  name: string;
  dot?: boolean;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface SkillBar {
  name: string;
  percentage: number;
}

export interface Achievement {
  icon: string;
  category: string;
  title: string;
  detail: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  org: string;
  desc: string;
  color: string;
}

export interface ContactLink {
  icon: string;
  label: string;
  value: string;
  href: string;
  iconStyle: string;
}

export interface NavItem {
  emoji: string;
  label: string;
  href: string;
}
