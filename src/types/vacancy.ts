export type CompanyInfo = {
  name: string;
  logo: string;
  category: string;
  description: string;
};

export type FullVacancy = {
  id: number;
  title: string;
  company: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops';
  salary: number;
  type: string;
  employment: string;
  experience: string;
  city: string;
  tags: string[];
  rating: number;
  isPopular: boolean;
  isFavorite: boolean;
  logo: string;
  description: string;
  requirements: string[];
  duties: string[];
  companyInfo: CompanyInfo;
  // Champs supplémentaires de l'API (pour compatibilité)
  companyName?: string;
  companyLogo?: string;
  companyCategory?: string;
  companyDescription?: string;
  createdAt?: string;
};

export type VacanciesList = {
  id: number;
  title: string;
  company: string;
  category: string;
  salary: number;
  type: string;
  employment?: string;
  experience?: string;
  city?: string;
  tags: string[];
  rating: number;
  isPopular: boolean;
  isFavorite: boolean;
  logo: string;
};