import { useParams, Navigate } from "react-router-dom";
import { Header } from "../../components/header/header";
import { Logo } from "../../components/logo/logo";
import { AppRoute } from "../../const";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { addReview } from "../../store/app-slice";
import { ReviewList } from "../../components/review-list/review-list";
import { ReviewForm } from "../../components/review-form/review-form";
import { LoginPrompt } from "../../components/login-prompt/login-prompt";
import { VacancyDetailsCard } from "../../components/vacancy-details-card/vacancy-details-card";
import { CompanyInfoCard } from "../../components/company-info-card/company-info-card";
import { SimilarVacancies } from "../../components/similar-vacancies/similar-vacancies";
import { getSimilarVacancies, formatSalary } from "../../utils";

export default function VacancyPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  
  // Lire les données depuis Redux
  const allVacancies = useAppSelector((state) => state.app.vacancies);
  
  // Vérifier que id existe avant de chercher
  const vacancy = id ? allVacancies.find((v) => v.id === id) : undefined;
  const allReviews = useAppSelector((state) => state.app.reviews);
  
  // Filtrer les similarités - vérifier que vacancy existe
  const similarVacancies = vacancy && id
    ? getSimilarVacancies(allVacancies, id, vacancy.category, 3)
    : [];
  
  // Simulation du statut d'authentification
  const isAuthenticated = false; // Changer à true pour tester la connexion et envoyer les commentaires
  
  if (!vacancy) {
    return <Navigate to={AppRoute.NotFound} />;
  }

  const handleAddReview = (rating: number, text: string) => {
    const newReview = {
      id: Date.now().toString(),
      author: "Пользователь",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face",
      rating: rating,
      date: new Date().toLocaleDateString('ru', { month: 'long', year: 'numeric' }),
      text: text,
    };
    dispatch(addReview(newReview));
  };

  return (
    <div className="vacancy-page">

      {/* HEADER */}
      <Header />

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
            <div className="vacancy-salary-big">{formatSalary(vacancy.salary)}/мес</div>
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

          {/* SECTION AVIS */}
          <ReviewList reviews={allReviews} />
          
          {/* FORMULAIRE D'AVIS */}
          {isAuthenticated ? (
            <ReviewForm onSubmit={handleAddReview} />
          ) : (
            <LoginPrompt />
          )}

        </div>

        {/* SIDEBAR */}
        <div className="vacancy-sidebar">
          
          {/* COMPOSANT DÉTAILS VACANCE */}
          <VacancyDetailsCard
            salary={vacancy.salary}
            type={vacancy.type}
            employment={vacancy.employment}
            experience={vacancy.experience}
            city={vacancy.city}
            rating={vacancy.rating}
          />

          {/* COMPOSANT INFO COMPANY */}
          <CompanyInfoCard companyInfo={vacancy.companyInfo} />

        </div>
      </div>

      {/* SIMILAR VACANCIES SECTION */}
      <SimilarVacancies vacancies={similarVacancies} />

      {/* FOOTER */}
      <footer className="footer">
        <Logo />
        <p className="footer__copyright">© 2026 ДевРабота — IT вакансии</p>
      </footer>

    </div>
  );
}