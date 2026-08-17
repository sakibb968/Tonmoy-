export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'Server-Side Tracking' | 'Google & Meta Ads' | 'Shopify Web Dev' | 'Custom Web Dev' | 'Software Dev' | 'Analytics & GTM';
  year: string;
  tagline: string;
  summary: string;
  thumbnail: string;
  heroImage: string;
  galleryImages: string[];
  metrics: {
    label: string;
    value: string;
    change?: string;
  }[];
  challenge: string;
  solution: string;
  deliverables: string[];
  technologies: string[];
  liveUrl?: string;
  featured: boolean;
  award?: string;
  clientQuote?: {
    text: string;
    author: string;
    role: string;
  };
  demoDetails?: {
    type: 'saas' | 'ecommerce' | 'brand' | 'mobile' | 'tracking';
    primaryColor: string;
    headline: string;
    subheadline: string;
  };
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  avatar: string;
  logo: string;
  rating: number;
  quote: string;
  projectScope: string;
  impactMetric: string;
  verified: boolean;
  date: string;
  videoDuration?: string;
  industry: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  startingPrice: string;
  timeline: string;
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  serviceType: string;
  budgetRange: string;
  timeline: string;
  projectDescription: string;
  attachments?: string[];
  submittedAt: string;
  status: 'received' | 'in_review' | 'contacted';
}

export interface ConsultationBooking {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  date: string;
  timeSlot: string;
  timezone: string;
  topic: string;
  meetLink: string;
  bookedAt: string;
}

export interface ProposalRequest {
  projectName: string;
  clientName: string;
  email: string;
  company?: string;
  industry: string;
  projectType: string;
  primaryGoal: string;
  targetAudience: string;
  budget: string;
  timeline: string;
  featureRequirements: string;
}

export interface GeneratedProposal {
  executiveSummary: string;
  recommendedSolution: string;
  phases: {
    phase: string;
    duration: string;
    deliverables: string[];
  }[];
  recommendedTechStack: string[];
  estimatedCostRange: string;
  estimatedTimeline: string;
  keyRisksAndMitigations: string[];
  projectedROI: string;
}
