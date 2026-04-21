import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { Logo } from "../../components/logo/logo";
import { FullVacancy } from "../../types/vacancy";
import { AppRoute } from "../../const";
import { ReviewForm } from "../../components/review-form/review-form";

type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  avatar: string;
};

type VacancyPageProps = {
  vacancies: FullVacancy[];
};

// Avis initiaux (mock)
const initialReviews: Review[] = [
  {
    id: "1",
    author: "Алексей",
    rating: 4,
    date: "Март 2026",
    text: "Отличная компания для роста. Хорошие задачи, адекватное руководство. Есть возможность работать удалённо. Из минусов — бюрократия и долгие согласования.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
  },
  {
    id: "2",
    author: "Мария",
    rating: 5,
    date: "Февраль 2026",
    text: "Работаю уже 2 года и очень довольна. Крутые коллеги, интересные проекты. Зарплата выше рынка. Рекомендую!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
  }
];

export default function VacancyPage({ vacancies }: VacancyPageProps) {
  const { id } = useParams<{ id: string }>();
  const vacancy = vacancies.find((v) => v.id === id);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  if (!vacancy) {
    return <Navigate to={AppRoute.NotFound} />;
  }

  const handleAddReview = (newReview: { rating: number; text: string }) => {
    const review: Review = {
      id: Date.now().toString(),
      author: "Пользователь",
      rating: newReview.rating,
      date: new Date().toLocaleDateString('ru', { month: 'long', year: 'numeric' }),
      text: newReview.text,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face"
    };
    setReviews([review, ...reviews]);
  };

  // Fonction pour afficher les étoiles
  const renderStars = (rating: number) => {
    return (
      <div className="review-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            viewBox="0 0 13 12"
            width="14"
            height="14"
            fill={star <= rating ? "#6C5CE7" : "#E5E7EB"}
          >
            <path
              fillRule="evenodd"
              d="M6.5 9.644L10.517 12 9.451 7.56 13 4.573l-4.674-.386L6.5 0 4.673 4.187 0 4.573 3.549 7.56 2.483 12 6.5 9.644z"
            />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <div className="vacancy-page">

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      {/* HERO SECTION */}
      <div className="vacancy-hero">
        <div className="vacancy-hero__inner">
          <div className="vacancy-hero__top">
            <img className="vacancy-hero__logo" src={vacancy.logo} alt={vacancy.company} />
            <div className="vacancy-hero__meta">
              {vacancy.isPopular && (
                <span className="vacancy-premium">Популярное</span>
              )}
              <h1 className="vacancy-title">{vacancy.title}</h1>
              <div className="vacancy-company">{vacancy.company}</div>
            </div>
          </div>

          <div className="vacancy-hero__tags">
            {vacancy.tags.map((tag, index) => (
              <span key={index} className="vacancy-tag">{tag}</span>
            ))}
            <span className="vacancy-tag vacancy-tag--type">{vacancy.type}</span>
          </div>

          <div className="vacancy-hero__actions">
            <button className="vacancy-apply-btn">Откликнуться</button>
            <button className="vacancy-save-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
              Сохранить
            </button>
            <div className="vacancy-salary-big">{vacancy.salary.toLocaleString('ru')} ₽/мес</div>
          </div>
        </div>
      </div>

      {/* BODY SECTION */}
      <div className="vacancy-body">
        <div className="vacancy-main">
          
          {/* DESCRIPTION */}
          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">О вакансии</div>
            <p className="vacancy-desc">{vacancy.description}</p>
          </div>

          {/* REQUIREMENTS */}
          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">Требования</div>
            <ul className="vacancy-list">
              {vacancy.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          {/* DUTIES */}
          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">Обязанности</div>
            <ul className="vacancy-list">
              {vacancy.duties.map((duty, index) => (
                <li key={index}>{duty}</li>
              ))}
            </ul>
          </div>

          {/* SECTION AVIS - NOUVEAU */}
          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">
              Отзывы о компании
              <span style={{ fontSize: '14px', color: 'var(--gray-text)', fontWeight: '400', marginLeft: '8px' }}>
                ({reviews.length} отзывов)
              </span>
            </div>

            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <img className="review-avatar" src={review.avatar} alt={review.author} />
                <div style={{ flex: 1 }}>
                  <div className="review-author">{review.author}</div>
                  {renderStars(review.rating)}
                  <div className="review-date">{review.date}</div>
                  <p className="review-text">{review.text}</p>
                </div>
              </div>
            ))}

            {/* Formulaire d'avis */}
            <ReviewForm 
              companyName={vacancy.company} 
              onSubmit={handleAddReview} 
            />
          </div>

        </div>

        {/* SIDEBAR */}
        <div className="vacancy-sidebar">
          <div className="vacancy-info-card">
            <div className="vacancy-info-card__title">Детали вакансии</div>
            <div className="vacancy-info-row">
              <span className="vacancy-info-row__label">Зарплата</span>
              <span className="vacancy-info-row__value" style={{color: "var(--accent)"}}>
                {vacancy.salary.toLocaleString('ru')} ₽/мес
              </span>
            </div>
            <div className="vacancy-info-row">
              <span className="vacancy-info-row__label">Формат</span>
              <span className="vacancy-info-row__value">{vacancy.type}</span>
            </div>
            <div className="vacancy-info-row">
              <span className="vacancy-info-row__label">Категория</span>
              <span className="vacancy-info-row__value">{vacancy.category}</span>
            </div>
            <div className="vacancy-info-row">
              <span className="vacancy-info-row__label">Рейтинг компании</span>
              <span className="vacancy-info-row__value">⭐ {vacancy.rating}</span>
            </div>
          </div>

          <div className="vacancy-info-card">
            <div className="vacancy-info-card__title">О компании</div>
            <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px'}}>
              <img src={vacancy.logo} alt={vacancy.company} style={{width: '40px', height: '40px', borderRadius: '8px', border: '1px solid var(--gray-border)'}} />
              <div>
                <div style={{fontWeight: '700', fontSize: '15px'}}>{vacancy.company}</div>
                <div style={{fontSize: '13px', color: 'var(--gray-text)'}}>IT / Технологии</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <Logo />
        <p className="footer__copyright">© 2026 ДевРабота — IT вакансии</p>
      </footer>

    </div>
  );
}