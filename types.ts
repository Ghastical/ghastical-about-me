import { LucideIcon } from 'lucide-react';

export interface StatItem {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  description: string;
  period?: string;
  icon: LucideIcon;
  href?: string;
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: LucideIcon;
  copyable?: boolean;
}