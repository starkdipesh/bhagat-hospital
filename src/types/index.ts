export interface Department {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  features: string[];
  metrics: string;
}

export interface FacilityHotspot {
  id: string;
  name: string;
  roomType: string;
  specs: string[];
  tag: string;
}
