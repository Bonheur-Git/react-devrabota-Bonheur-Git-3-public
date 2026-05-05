
export type CompanyInfo = {
  name: string;
  logo: string;
  category: string;
  description: string;
};

export type FullVacancy = {
  id: string;
  title: string;
  company: string;
  category: 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops';
  salary: number;
  type: string; // Офис | Удаленно | Гибрид
  employment: string; // Полная занятость | Частичная занятость
  experience: string; // Опыт работы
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
};

// Type pour la liste des vacances (utilisé dans VacancyList)
export type VacanciesList = {
  id: string;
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