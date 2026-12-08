export interface NavItem {
  label: string;
  href: string;
}

export interface FacilityZone {
  id: string;
  name: string;
  description: string;
  features: string[];
  specs: string;
}

export interface QuoteFormData {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  cargoType: string;
  palletCount: number;
  durationMonths: number;
  message: string;
}
