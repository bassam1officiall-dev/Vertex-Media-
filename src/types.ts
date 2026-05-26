export type ActiveView = 'home' | 'services' | 'about';

export interface CaseStudy {
  id: string;
  category: 'restaurants' | 'clinics' | 'shops';
  title: string;
  achievement: string;
  beforeRating: number;
  afterRating: number;
  afterTime: string;
  description: string;
  avatarUrl: string;
  metricLabel: string;
  metricValue: string;
  iconName: string;
  isGold?: boolean;
}

export interface Inquiry {
  id: string;
  clientName: string;
  clientInitials: string;
  service: string;
  status: 'active' | 'pending' | 'completed';
  statusLabel: string;
  date: string;
}

export interface Activity {
  id: string;
  title: string;
  subtitle: string;
  type: 'delivery' | 'warn' | 'join' | 'edit';
  quote?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  features: string[];
  isFeatured?: boolean;
}
