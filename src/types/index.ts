export interface NavLink {
  label: string;
  href: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
  link?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}
