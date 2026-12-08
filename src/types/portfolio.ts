export interface ProfileMedia {
  lightVideo: string;
  lightImage: string;
  darkVideo: string;
  darkImage: string;
}

export interface ProfileData {
  name: string;
  location: string;
  role: string;
  email: string;
  cvUrl: string;
  githubUsername: string;
  media: ProfileMedia;
}

export interface AboutData {
  title: string;
  paragraphs: string[];
}

export interface EducationData {
  title: string;
  degree: string;
  period: string;
}

export interface TechStackCategory {
  label: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  type?: "app" | "web";
  tags?: string[];
  tools?: string[];
}

export type SocialIconName = "linkedin" | "github";

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIconName;
}

export interface FooterData {
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  getInTouchLabel: string;
  copyright: string;
  builtWith: string;
  socials: SocialLink[];
}

export type WhatIDoIconName = "globe" | "smartphone" | "database";

export interface WhatIDoItem {
  title: string;
  subtitle: string;
  icon: WhatIDoIconName;
}

export interface WhatIDoData {
  title: string;
  items: WhatIDoItem[];
}

export interface PortfolioData {
  profile: ProfileData;
  about: AboutData;
  education: EducationData;
  techStack: TechStackCategory[];
  whatIDo: WhatIDoData;
  projects: ProjectItem[];
  footer: FooterData;
}
