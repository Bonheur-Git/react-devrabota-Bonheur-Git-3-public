import { Link } from "react-router-dom";
import { FavoriteCard } from "../favorite-card/favorite-card";
import { VacanciesList } from "../../types/vacancy";

type FavoriteCardListProps = {
  favorites: VacanciesList[];
  onRemove: (id: number) => void;  // Changé: string → number
};

export function FavoriteCardList({ favorites, onRemove }: FavoriteCardListProps) {
  if (favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <div className="favorites-empty__icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#6C5CE7" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </div>
        <h1 className="favorites-empty__title">Нет избранных вакансий</h1>
        <p className="favorites-empty__text">Добавляйте интересные вакансии в избранное, нажимая на значок сердца на карточке</p>
        <Link to="/" className="favorites-empty__btn">Смотреть вакансии</Link>
      </div>
    );
  }

  return (
    <div className="fav-grid">
      {favorites.map((vacancy) => (
        <FavoriteCard 
          key={vacancy.id} 
          vacancy={vacancy} 
          onRemove={onRemove} 
        />
      ))}
    </div>
  );
}