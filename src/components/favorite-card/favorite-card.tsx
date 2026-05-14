import { Link } from "react-router-dom";
import { VacanciesList } from "../../types/vacancy";

type FavoriteCardProps = {
  vacancy: VacanciesList;
  onRemove: (id: number) => void;  // Changé: string → number
};

export function FavoriteCard({ vacancy, onRemove }: FavoriteCardProps) {
  return (
    <div className="fav-card">
      <img className="fav-card__logo" src={vacancy.logo} alt={vacancy.company} />
      <div className="fav-card__info">
        <div className="fav-card__company">{vacancy.company}</div>
        <div className="fav-card__title">
          <Link to={`/vacancy/${vacancy.id}`}>{vacancy.title}</Link>
        </div>
        <div className="fav-card__tags">
          {vacancy.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="fav-card__tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="fav-card__salary">{vacancy.salary.toLocaleString('ru')} ₽</div>
      <button 
        className="fav-card__remove-btn" 
        onClick={() => onRemove(vacancy.id)}  // vacancy.id est number
        title="Убрать из избранного"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>
  );
}