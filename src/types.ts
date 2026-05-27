export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCardData {
  id: string;
  title: string;
  description: string;
  type: 'gradient' | 'dark';
  imageSrc?: string;
}
