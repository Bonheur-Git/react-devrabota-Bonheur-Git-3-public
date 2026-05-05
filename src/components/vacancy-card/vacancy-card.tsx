import { Link } from "react-router-dom";
import { useAppDispatch } from "../../hooks";
import { toggleFavorite } from "../../store/app-slice";

type VacancyCardProps = {
  id: string;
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
    dispatch(toggleFavorite(id));
  };

  return (
    <article className="job-card">
      {/* POPULAR BADGE */}
      {isPopular && (
        <div className="job-card__premium">Популярное</div>
      )}

      {/* BOOKMARK BUTTON - Connecté à Redux */}
      <button
        className={`job-card__bookmark-btn ${isFavorite ? 'is-saved' : ''}`}
        onClick={handleFavoriteClick}
        title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={isFavorite ? '#6C5CE7' : 'none'}
          stroke={isFavorite ? 'none' : '#9CA3AF'}
          strokeWidth="1.8"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>

      {/* LOGO */}
      <img className="job-card__logo" src={logo} alt={company} />

      {/* COMPANY NAME */}
      <div className="job-card__company">{company}</div>

      {/* TITLE WITH LINK */}
      <div className="job-card__title">
        <Link to={`/vacancy/${id}`}>{title}</Link>
      </div>

      {/* TAGS */}
      <div className="job-card__tags">
        {tags.map((tag) => (
          <span key={tag} className="job-card__tag">{tag}</span>
        ))}
        <span className="job-card__tag job-card__tag--type">{type}</span>
      </div>

      {/* FOOTER WITH SALARY AND RATING */}
      <div className="job-card__footer">
        <div>
          <div className="job-card__salary">
            {salary.toLocaleString('ru')} ₽ <span className="job-card__salary-period">/мес</span>
          </div>
          <div className="job-card__rating">
            {/* Étoiles dynamiques en fonction du rating */}
            <div style={{position: 'relative', width: '70px', height: '13px'}}>
              <div style={{position: 'absolute', inset: 0, display: 'flex', gap: '2px', fill: '#E5E7EB'}}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 13 12" width="13" height="13">
                    <path fillRule="evenodd" d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"/>
                  </svg>
                ))}
              </div>
              <div style={{position: 'absolute', inset: 0, display: 'flex', gap: '2px', fill: '#6C5CE7', overflow: 'hidden', width: `${(rating / 5) * 100}%`}}>
                {[...Array(5)].map((_, i) => (
                  <svg key={i} viewBox="0 0 13 12" width="13" height="13">
                    <path fillRule="evenodd" d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"/>
                  </svg>
                ))}
              </div>
            </div>
            <span>{rating}</span>
          </div>
        </div>
      </div>
    </article>
  );
}