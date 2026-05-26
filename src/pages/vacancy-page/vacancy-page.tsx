import { useParams, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "../../components/header/header";
import { Logo } from "../../components/logo/logo";
import { AppRoute, AuthorizationStatus } from "../../const";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { fetchReviewsAction } from "../../store/api-actions";
import { ReviewList } from "../../components/review-list/review-list";
import { ReviewForm } from "../../components/review-form/review-form";
import { LoginPrompt } from "../../components/login-prompt/login-prompt";
import { VacancyDetailsCard } from "../../components/vacancy-details-card/vacancy-details-card";
import { CompanyInfoCard } from "../../components/company-info-card/company-info-card";
import { SimilarVacancies } from "../../components/similar-vacancies/similar-vacancies";
import { getSimilarVacancies, formatSalary } from "../../utils";
import { LoadingPage } from "../../components/loading-page/loading-page";

export default function VacancyPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  
  // Lire les données depuis Redux
  const allVacancies = useAppSelector((state) => state.app.vacancies);
  const isLoading = useAppSelector((state) => state.app.isVacanciesLoading);
  const allReviews = useAppSelector((state) => state.app.reviews);
  const authStatus = useAppSelector((state) => state.app.authorizationStatus);
  
  // Convertir l'ID en nombre
  const numericId = id ? parseInt(id, 10) : undefined;
  
  // Trouver la vacance dans le store
  const vacancy = numericId ? allVacancies.find((v) => v.id === numericId) : undefined;
  
  // Charger les avis au montage du composant
  useEffect(() => {
    if (id) {
      dispatch(fetchReviewsAction(id));
    }
  }, [id, dispatch]);
  
  // Filtrer les similarités
  const similarVacancies = vacancy && numericId
    ? getSimilarVacancies(allVacancies, numericId.toString(), vacancy.category, 3)
    : [];
  
  // Afficher le chargement
  if (isLoading && allVacancies.length === 0) {
    return <LoadingPage />;
  }
  
  // Si la vacance n'existe pas
  if (!vacancy && !isLoading && allVacancies.length > 0) {
    return <Navigate to={AppRoute.NotFound} />;
  }
  
  if (!vacancy) {
    return <LoadingPage />;
  }

  return (
    <div className="vacancy-page">
      <Header />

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

      <div className="vacancy-body">
        <div className="vacancy-main">
          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">О вакансии</div>
            <p className="vacancy-desc">{vacancy.description}</p>
          </div>

          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">Требования</div>
            <ul className="vacancy-list">
              {vacancy.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">Обязанности</div>
            <ul className="vacancy-list">
              {vacancy.duties.map((duty, index) => (
                <li key={index}>{duty}</li>
              ))}
            </ul>
          </div>

          {/* Section des avis - chargée depuis le serveur */}
          <ReviewList reviews={allReviews} />
          
          {/* Formulaire d'avis - uniquement pour utilisateur connecté */}
          {authStatus === AuthorizationStatus.Auth ? (
            <ReviewForm vacancyId={id!} />
          ) : (
            <LoginPrompt />
          )}
        </div>

        <div className="vacancy-sidebar">
          <VacancyDetailsCard
            salary={vacancy.salary}
            type={vacancy.type}
            employment={vacancy.employment}
            experience={vacancy.experience}
            city={vacancy.city}
            rating={vacancy.rating}
          />
          <CompanyInfoCard companyInfo={vacancy.companyInfo} />
        </div>
      </div>

      <SimilarVacancies vacancies={similarVacancies} />

      <footer className="footer">
        <Logo />
        <p className="footer__copyright">© 2026 ДевРабота — IT вакансии</p>
      </footer>
    </div>
  );
}