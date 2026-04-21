export type FullVacancy = {
    id: string;
    title: string;
    company: string;
    category: 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops';
    salary: number;
    type: string; // Офис | Удаленно | Гибрид
    tags: string[];
    rating: number;
    isPopular: boolean;
    isFavorite: boolean;
    logo: string;
    description: string;
    requirements: string[];
    duties: string[];
  };
  
  // Type pour la liste des vacances (utilisé dans VacancyList)
  export type VacanciesList = {
    id: string;
    title: string;
    company: string;
    category: string;
    salary: number;
    type: string;
    tags: string[];
    rating: number;
    isPopular: boolean;
    isFavorite: boolean;
    logo: string;
  };