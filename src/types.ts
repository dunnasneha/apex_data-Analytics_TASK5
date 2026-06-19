export interface Project {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  fullDetails: string;
  tools: string[];
  githubUrl: string;
  stats: { label: string; value: string }[];
  keyInsight: string;
}

export interface Skill {
  name: string;
  category: 'Languages' | 'Databases' | 'BI & Visualization' | 'Methodologies';
  level: number; // 1-5 rating
  description: string;
}

export interface Challenge {
  title: string;
  problem: string;
  solution: string;
  skillGained: string;
  impact: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  skills: string[];
}
