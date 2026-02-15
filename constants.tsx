import { Users, Code, Shield, Car, Mail, MessageCircle, History } from 'lucide-react';
import { StatItem, ExperienceItem, ContactLink } from './types';

// NOTE: Replace the avatarUrl with your actual image URL or local import
export const PROFILE = {
  name: "ghastical",
  tagline: "Roblox Developer & Community Manager",
  avatarUrl: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop",
  about: "I develop games on roblox ranging to roughly around 500k+ visits. I've ran discord servers with over 16k+ members combined while helping the community strive. I have done many community management activities."
};

export const STATS: StatItem[] = [
  {
    id: 'visits',
    label: 'Total Visits',
    value: '500K+',
    icon: Code,
    color: 'text-cyan-400'
  },
  {
    id: 'members',
    label: 'Community Members',
    value: '16K+',
    icon: Users,
    color: 'text-violet-400'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'roblox-dev',
    role: 'Roblox Developer',
    organization: 'Independent',
    description: 'Scripted and built games that hit 500k+ visits. specialized in game mechanics and making things work seamlessly.',
    icon: Code
  },
  {
    id: 'admin',
    role: 'Administrator',
    organization: 'goingto2014',
    description: 'Keeping the community safe and operations running smooth. Check out our discord.',
    icon: Shield,
    href: 'https://discord.gg/N5PM9YMzNH'
  },
  {
    id: 'account-ages',
    role: 'Age Ranker',
    organization: 'Account Ages!',
    description: 'Ranking members based on their join dates and helping manage the group.',
    icon: History,
    href: 'https://www.roblox.com/communities/7430962/Account-Ages#!/about'
  },
  {
    id: 'erlc',
    role: 'High Rank',
    organization: 'ERLC Private Servers',
    description: 'Held high ranks in Liberty County private servers. Ran serious roleplay scenarios and managed enforcement.',
    icon: Car
  },
  {
    id: 'discord',
    role: 'Community Owner',
    organization: 'Discord Communities',
    description: 'Founded multiple servers totaling 16k+ members. Managed moderation teams, events, and engagement.',
    icon: Users
  }
];

export const CONTACT: ContactLink[] = [
  {
    id: 'discord',
    label: 'Discord',
    value: 'ghastical.',
    icon: MessageCircle,
    copyable: true
  },
  {
    id: 'email',
    label: 'Email',
    value: 'ghastical@gmail.com',
    href: 'mailto:ghastical@gmail.com',
    icon: Mail,
    copyable: false
  }
];