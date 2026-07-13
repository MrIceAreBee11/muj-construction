// Shared navigation / modal types used across App and Navbar
export type PageKey =
  | 'home'
  | 'projects'
  | 'services'
  | 'contact'
  | 'profile'
  | 'gallery'
  | 'video'
  | 'faq';

export type ModalType = 'quote' | 'about' | 'services' | 'projects' | 'contact' | null;

export type AboutTab = 'profile' | 'gallery' | 'video' | 'faq';

export interface Project {
  id: string;
  title: string;
  category: 'Commercial' | 'Residential' | 'Industrial' | 'Infrastructure';
  location: string;
  size: string;
  year: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  iconName: string; // Used to dynamically map Lucide icons
}

export interface QuoteRequest {
  projectType: string;
  size: number; // in sq ft
  quality: 'standard' | 'premium' | 'luxury';
  timeline: 'standard' | 'expedited';
  location: string;
  name: string;
  email: string;
  phone: string;
  notes?: string;
}
