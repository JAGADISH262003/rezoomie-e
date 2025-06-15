
import { Briefcase, Paintbrush, Code, ShieldCheck } from 'lucide-react';

export interface Template {
  id: string;
  name: string;
  type: 'resume' | 'portfolio';
  style: 'Modern' | 'Classic' | 'Minimalist';
  imageUrl: string;
  tags: string[];
  isFeatured: boolean;
  description: string;
}

export const templates: Template[] = [
  {
    id: 'res-1',
    name: 'Modern Resume',
    type: 'resume',
    style: 'Modern',
    imageUrl: 'https://placehold.co/400x565/6366f1/ffffff?text=Modern%0AResume',
    tags: ['Popular', 'Tech'],
    isFeatured: true,
    description: 'A sleek, modern resume template perfect for tech professionals. Features a clean layout and bold typography.'
  },
  {
    id: 'port-1',
    name: 'Creative Portfolio',
    type: 'portfolio',
    style: 'Modern',
    imageUrl: 'https://placehold.co/400x300/ec4899/ffffff?text=Creative%0APortfolio',
    tags: ['New', 'Design'],
    isFeatured: true,
    description: 'A vibrant and creative portfolio to showcase your design work. Big images, bold colors.'
  },
  {
    id: 'res-2',
    name: 'Classic CV',
    type: 'resume',
    style: 'Classic',
    imageUrl: 'https://placehold.co/400x565/10b981/ffffff?text=Classic%0ACV',
    tags: ['Formal'],
    isFeatured: true,
    description: 'A timeless, classic resume layout suitable for corporate and academic roles. Professional and easy to read.'
  },
  {
    id: 'port-2',
    name: 'Minimalist Showcase',
    type: 'portfolio',
    style: 'Minimalist',
    imageUrl: 'https://placehold.co/400x300/6b7280/ffffff?text=Minimalist%0AShowcase',
    tags: [],
    isFeatured: false,
    description: 'A clean and minimalist portfolio that puts all the focus on your work. Less is more.'
  },
  {
    id: 'res-3',
    name: 'Minimalist Resume',
    type: 'resume',
    style: 'Minimalist',
    imageUrl: 'https://placehold.co/400x565/f97316/ffffff?text=Minimalist%0AResume',
    tags: [],
    isFeatured: false,
    description: 'A simple and clean resume that cuts through the noise. Perfect for any industry.'
  },
  {
    id: 'port-3',
    name: 'Developer Hub',
    type: 'portfolio',
    style: 'Modern',
    imageUrl: 'https://placehold.co/400x300/3b82f6/ffffff?text=Developer%0AHub',
    tags: ['Tech'],
    isFeatured: false,
    description: 'A portfolio template designed for developers. Includes sections for projects, skills, and GitHub contributions.'
  },
];

export const templateStyles = ['Modern', 'Classic', 'Minimalist'];

export const templateTypes = [
  { value: 'all', label: 'All', icon: Briefcase },
  { value: 'resume', label: 'Resumes', icon: Briefcase },
  { value: 'portfolio', label: 'Portfolios', icon: Paintbrush },
];
