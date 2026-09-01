export type ServiceId = 
  | 'music' 
  | 'photo' 
  | 'video' 
  | 'montage' 
  | 'websites' 
  | 'apps' 
  | 'ai';

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceExample {
  title: string;
  subtitle: string;
  mediaType: 'image' | 'audio' | 'video' | 'mockup' | 'before-after';
  mediaUrl: string;
  thumbnail?: string;
  tags?: string[];
  beforeUrl?: string;
  afterUrl?: string;
}

export interface ServiceItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  iconName: string;
  badge: string;
  shortDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  accentColor: 'purple' | 'cyan' | 'pink';
  gradient: string;
  tags: string[];
  whatWeDo: string[];
  targetAudience: string[];
  process: ServiceProcessStep[];
  examples: ServiceExample[];
  ctaText: string;
  telegramMessage: string;
}

export type PortfolioCategory = 'all' | ServiceId;

export type BadgeType = 'concept' | 'demo' | 'ai-concept' | 'release';

export interface AudioTrack {
  title: string;
  author: string;
  duration: string;
  url: string;
  coverUrl: string;
  tags: string[];
  description?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: ServiceId;
  categoryLabel: string;
  badgeType: BadgeType;
  badgeLabel: string;
  description: string;
  details: string[];
  thumbnail: string;
  mediaType: 'audio' | 'video' | 'image' | 'interactive-mockup' | 'before-after';
  mediaUrl: string;
  beforeMediaUrl?: string;
  afterMediaUrl?: string;
  audioTrack?: AudioTrack;
  videoUrl?: string;
  gallery?: string[];
  deviceType?: 'mobile' | 'desktop' | 'dual';
  demoUrl?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  projectType: string;
  comment: string;
  verified: boolean;
  avatarPlaceholder: string;
  date: string;
}
