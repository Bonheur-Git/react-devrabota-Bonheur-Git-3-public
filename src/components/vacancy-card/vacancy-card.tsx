import { Link } from "react-router-dom";
import { useAppDispatch } from "../../hooks";
import { toggleFavorite } from "../../store/app-slice";

type VacancyCardProps = {
  id: number;  // ⚠️ number (pas string)
  title: string;
  company: string;
  salary: number;
  type: string;
  tags: string[];
  rating: number;
  logo: string;
  isPopular: boolean;
  isFavorite: boolean;
};

export function VacancyCard({
  id,
  title,
  company,
  salary,
  type,
  tags,
  rating,
  logo,
  isPopular,
  isFavorite
}: VacancyCardProps) {
  const dispatch = useAppDispatch();

  const handleFavoriteClick = () => {
    dispatch(toggleFavorite(id));  // ✅ id est number
  };

  return (
    <article className="job-card">
      {isPopular && (
        <div className="job-card__premium">Популярное</div>
      )}

      <button
        className={`job-card__bookmark-btn ${isFavorite ? 'is-saved' : ''}`}
        onClick={handleFavoriteClick}
        title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill={isFavorite ? '#6C5CE7' : 'none'} stroke="#6C5CE7" strokeWidth={1.8}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      <img className="job-card__logo" src={logo} alt={company} />
      <div className="job-card__company">{company}</div>
      <div className="job-card__title">
        <Link to={`/vacancy/${id}`}>{title}</Link>
      </div>
      <div className="job-card__tags">
        {tags.map((tag) => (
          <span key={tag} className="job-card__tag">{tag}</span>
        ))}
        <span className="job-card__tag job-card__tag--type">{type}</span>
      </div>
      <div className="job-card__footer">
        <div className="job-card__salary">
          {salary.toLocaleString('ru')} ₽ <span className="job-card__salary-period">/мес</span>
        </div>
        <div className="job-card__rating">★ {rating}</div>
      </div>
    </article>
  );
}