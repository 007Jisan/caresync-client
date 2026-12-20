export interface Department {
  _id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  clinicPartners: string[];
  isActive: boolean;
  doctorCount?: number;
}
