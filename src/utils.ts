import { FullVacancy } from './types/vacancy';
import { CategoryType, CATEGORY_LABELS } from './const';

/**
 * Retourne les vacances d'une catégorie spécifique
 */
export const getVacanciesByCategory = (
  vacancies: FullVacancy[], 
  category: CategoryType
): FullVacancy[] => {
  return vacancies.filter((v) => v.category === category);
};

/**
 * Groupe les vacances par catégorie
 * Utilise un type générique pour accepter FullVacancy ou d'autres types
 */
export const groupByCategory = <T extends { category: string }>(
  vacancies: T[]
): Record<string, T[]> => {
  return vacancies.reduce((acc, vacancy) => {
    const category = vacancy.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(vacancy);
    return acc;
  }, {} as Record<string, T[]>);
};

/**
 * Compte le nombre de favoris
 */
export const getFavoritesCount = (vacancies: FullVacancy[]): number => {
  return vacancies.filter((v) => v.isFavorite).length;
};

/**
 * Formate le texte du nombre de vacances selon les règles russes
 */
export const formatVacanciesCount = (count: number): string => {
  if (count === 1) return 'вакансия';
  if (count >= 2 && count <= 4) return 'вакансии';
  return 'вакансий';
};

/**
 * Traduit la catégorie en russe pour l'affichage
 */
export const getCategoryTitle = (category: string): string => {
  return CATEGORY_LABELS[category as CategoryType] || category;
};

/**
 * Filtre les vacances similaires
 */
// src/utils.ts - Modifiez cette fonction
export const getSimilarVacancies = (
  vacancies: FullVacancy[],
  currentId: string,
  category: string,
  limit: number = 3
): FullVacancy[] => {
  const numericCurrentId = parseInt(currentId, 10);
  return vacancies
    .filter((v) => v.category === category && v.id !== numericCurrentId)
    .slice(0, limit);
};

/**
 * Formate le salaire
 */
export const formatSalary = (amount: number): string => {
  return `${amount.toLocaleString('ru')} ₽`;
};

/**
 * Formate le texte du nombre de favoris
 */
export const formatFavoritesText = (count: number): string => {
  if (count === 1) return 'избранная вакансия';
  if (count >= 2 && count <= 4) return 'избранные вакансии';
  return 'избранных вакансий';
};

// src/utils.ts - Ajoutez cette fonction

// src/utils.ts - Mettez à jour la fonction getLocalLogoUrl

export const getLocalLogoUrl = (companyName: string): string => {
  const logoMap: Record<string, string> = {
    // Logos existants
    'Яндекс': '/img/yandex.svg',
    'Yandex': '/img/yandex.svg',
    'VK': '/img/vk.svg',
    'ВК': '/img/vk.svg',
    'Авито': '/img/avito.svg',
    'Avito': '/img/avito.svg',
    'Ozon': '/img/ozon.svg',
    'Озон': '/img/ozon.svg',
    'Тинькофф': '/img/tbank.svg',
    'Tinkoff': '/img/tbank.svg',
    'Wildberries': '/img/wb.svg',
    'Сбер': '/img/sber.svg',
    'Sber': '/img/sber.svg',
    'HeadHunter': '/img/hh.svg',
    'hh.ru': '/img/hh.svg',
    
    // NOUVEAUX LOGOS À AJOUTER
    'Kaspersky': '/img/kaspersky.svg',
    'Касперский': '/img/kaspersky.svg',
    'Альфа-Банк': '/img/alfabank.svg',
    'Alfa-Bank': '/img/alfabank.svg',
  };
  
  return logoMap[companyName] || '/img/default.svg';
};