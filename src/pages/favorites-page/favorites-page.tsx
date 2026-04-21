import { useState } from "react";
import { Logo } from "../../components/logo/logo";
import { FavoriteCardList } from "../../components/favorite-card-list/favorite-card-list";
import { VacanciesList } from "../../types/vacancy";

// Données temporaires pour les favoris (plus tard viendront du state global ou de l'API)
const initialFavorites: VacanciesList[] = [
  {
    id: '1',
    title: 'React-разработчик',
    company: 'Яндекс',
    category: 'frontend',
    salary: 280000,
    type: 'Гибрид',
    tags: ['React', 'TypeScript', 'Redux'],
    rating: 4.8,
    isPopular: true,
    isFavorite: true,
    logo: '/img/yandex.svg',
  },
  {
    id: '2',
    title: 'Vue.js Developer',
    company: 'VK',
    category: 'frontend',
    salary: 220000,
    type: 'Удалённо',
    tags: ['Vue 3', 'JavaScript', 'Pinia'],
    rating: 4.5,
    isPopular: false,
    isFavorite: true,
    logo: '/img/vk.svg',
  },
  {
    id: '5',
    title: 'Python Backend Engineer',
    company: 'Ozon',
    category: 'backend',
    salary: 260000,
    type: 'Удалённо',
    tags: ['Python', 'FastAPI', 'PostgreSQL'],
    rating: 4.6,
    isPopular: false,
    isFavorite: true,
    logo: '/img/ozon.svg',
  },
];

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<VacanciesList[]>(initialFavorites);

  const handleRemoveFavorite = (id: string) => {
    setFavorites(favorites.filter((fav) => fav.id !== id));
  };

  // Grouper les favoris par catégorie
  const groupedFavorites = favorites.reduce((acc, vacancy) => {
    const category = vacancy.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(vacancy);
    return acc;
  }, {} as Record<string, VacanciesList[]>);

  const categoryTitles: Record<string, string> = {
    frontend: 'Frontend',
    backend: 'Backend',
    fullstack: 'Fullstack',
    mobile: 'Mobile',
    devops: 'DevOps',
  };

  return (
    <div className="favorites-page">

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      <main>
        <div className="favorites-body">
          <h1 className="favorites-title">Избранные вакансии</h1>

          {Object.keys(groupedFavorites).length === 0 ? (
            <div className="favorites-empty">
              <div className="favorites-empty__icon">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#6C5CE7" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <h1 className="favorites-empty__title">Нет избранных вакансий</h1>
              <p className="favorites-empty__text">Добавляйте интересные вакансии в избранное, нажимая на значок сердца на карточке</p>
              <a href="/" className="favorites-empty__btn">Смотреть вакансии</a>
            </div>
          ) : (
            Object.entries(groupedFavorites).map(([category, items]) => (
              <div key={category} className="favorites-group">
                <div className="favorites-group__title">
                  {categoryTitles[category] || category}
                </div>
                <FavoriteCardList 
                  favorites={items} 
                  onRemove={handleRemoveFavorite} 
                />
              </div>
            ))
          )}
        </div>
      </main>

      <footer className="footer">
        <Logo />
        <p className="footer__copyright">© 2026 ДевРабота — IT вакансии</p>
      </footer>

    </div>
  );
}