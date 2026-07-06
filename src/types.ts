export interface CaseStudy {
  title: string;
  client: string;
  challenge: string;
  approach: string;
  impact: string;
  metrics: string[];
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  capabilities: string[];
  iconName: string;
  caseStudy: CaseStudy;
}

export interface Industry {
  id: string;
  title: string;
  description: string;
  keyInsights: string[];
  bgImage: string;
}

export interface Partner {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  bio: string;
  expertise: string[];
  previousExperience: string[];
  education: string;
  officeLocation: string;
  email: string;
}

export interface Insight {
  id: string;
  title: string;
  category: string;
  readingTime: string;
  author: string;
  authorRole: string;
  date: string;
  summary: string;
  content: string[]; // split in paragraphs
  bgImage: string;
  featured?: boolean;
  tags: string[];
}

export interface CareerJob {
  id: string;
  title: string;
  department: 'Strategy' | 'Digital & Tech' | 'Operations' | 'Sustainability' | 'Corporate Functions';
  location: string;
  type: 'Full-time' | 'Contract';
  description: string;
  responsibilities: string[];
  requirements: string[];
}

export interface Office {
  id: string;
  city: string;
  country: string;
  region: 'Americas' | 'EMEA' | 'APAC';
  address: string;
  phone: string;
  email: string;
  coordinates: { x: number; y: number }; // percentage coords on standard map projection for clean plotting
}
