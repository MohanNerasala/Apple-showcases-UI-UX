export type DeviceType = "mobile" | "tablet" | "laptop";

export interface DeviceData {
  id: DeviceType;
  title: string;
  subtitle: string;
  imageSrc: string;
  features: string[];
}

export interface FeatureCardData {
  title: string;
  description: string;
  icon: string;
}

export interface MetricData {
  value: string;
  label: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
}
