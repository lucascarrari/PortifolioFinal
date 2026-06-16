export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export type SocialLinkType = 'email' | 'linkedin' | 'github' | 'whatsapp';

export interface NavigationItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface NavigationLabels {
  primary: string;
  open: string;
  close: string;
}

export interface HeroAction {
  label: string;
  href: string;
  variant: ButtonVariant;
  download?: boolean;
}

export interface HeroProfile {
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  actions: HeroAction[];
  highlights: string[];
  cardTitle: string;
  cardItems: string[];
}

export interface ProfileStat {
  value: string;
  label: string;
  description: string;
}

export interface SectionCopy {
  eyebrow: string;
  title: string;
  description: string;
}

export interface AboutProfile {
  body: string[];
  imageAlt: string;
  stats: ProfileStat[];
}

export interface ProjectLabels {
  all: string;
  featured: string;
  filters: string;
  filterBy: string;
  github: string;
  demo: string;
  empty: string;
}

export interface ContactLabels {
  channels: string;
  futureFormTitle: string;
  futureFormDescription: string;
}

export interface FooterProfile {
  copyright: string;
  backToTopLabel: string;
}

export interface SeoProfile {
  title: string;
  description: string;
  image: string;
  url: string;
}

export interface Technology {
  name: string;
  icon: string;
  category: string;
  accent: string;
}

export interface TimelineItem {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Profile {
  name: string;
  role: string;
  formation: string;
  mainExperience: string;
  location: string;
  availability: string;
  summary: string;
  profileImage: string;
  resumeUrl: string;
  navigation: NavigationItem[];
  navigationLabels: NavigationLabels;
  hero: HeroProfile;
  sections: {
    about: SectionCopy;
    skills: SectionCopy;
    projects: SectionCopy;
    experience: SectionCopy;
    education: SectionCopy;
    certifications: SectionCopy;
    technologies: SectionCopy;
    timeline: SectionCopy;
    contact: SectionCopy;
  };
  about: AboutProfile;
  projectLabels: ProjectLabels;
  contactLabels: ContactLabels;
  technologies: Technology[];
  timeline: TimelineItem[];
  footer: FooterProfile;
  seo: SeoProfile;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  featured: boolean;
  category: string;
  date: string;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  activities: string[];
  technologies: string[];
}

export interface Education {
  course: string;
  institution: string;
  period: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  status: string;
  date: string;
  credentialUrl?: string;
}

export interface SocialLink {
  type: SocialLinkType;
  label: string;
  value: string;
  url: string;
  iconPath: string;
  iconAlt: string;
}
