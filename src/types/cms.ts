export interface BrandData {
  name: string;
  subtitle: string;
  logoText: string;
}

export interface TaglineData {
  line1: string;
  line2: string;
}

export interface HeroHeadline {
  line1: string;
  line2: string;
  line3: string;
}

export interface HeroData {
  headline: HeroHeadline;
  description: string;
}

export interface FeatureItem {
  icon: string;
  label: string;
  description: string;
}

export interface PackageCard {
  id: string;
  name: string;
  pageCount: string;
  icon: string;
  price: string;
  isFeatured: boolean;
  promoBadge: string;
  features: string[];
}

export interface PackagesData {
  sectionLabel: string;
  cards: PackageCard[];
}

export interface BottomCTAData {
  text: string;
  buttonText: string;
  buttonLink: string;
}

export interface FooterContact {
  icon: string;
  value: string;
  href: string;
}

export interface FooterData {
  contacts: FooterContact[];
}

export interface AnimationSettings {
  entranceAnimations: boolean;
  cursorGlow: boolean;
  scrollReveal: boolean;
  particleVideo: boolean;
}

export interface AppearanceSettings {
  primaryColor: string;
  darkMode: boolean;
  fontFamily: string;
}

export interface CMSData {
  brand: BrandData;
  tagline: TaglineData;
  hero: HeroData;
  features: FeatureItem[];
  packages: PackagesData;
  bottomCTA: BottomCTAData;
  footer: FooterData;
  animations: AnimationSettings;
  appearance: AppearanceSettings;
}
