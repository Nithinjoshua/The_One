export type SocialLink = {
  label: string;
  href: string;
  kind: string;
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Project = {
  name: string;
  year: string;
  role: string;
  stack: string[];
  metric: string;
  description: string;
};

export type Education = {
  institution: string;
  program: string;
  period: string;
  detail: string;
};

export type Achievement = {
  label: string;
  value: number;
  suffix: string;
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  description: string;
  bullets: string[];
};

export type ResumeData = {
  sourceFile: string;
  rawText: string;
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  socials: SocialLink[];
  summary: string;
  highlights: string[];
  skills: SkillGroup[];
  projects: Project[];
  education: Education[];
  certifications: string[];
  achievements: Achievement[];
  experience: Experience[];
  testimonials: { quote: string; name: string; role: string }[];
};
