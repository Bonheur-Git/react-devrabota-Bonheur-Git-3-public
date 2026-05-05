import { VacancyList } from "../../components/vacancy-list/vacancy-list";
import { CategoryPicker } from "../../components/category-picker/category-picker";
import { EmptyState } from "../../components/empty-state/empty-state";
import { Header } from "../../components/header/header";
import { useAppSelector } from "../../hooks";
import { CATEGORY_LABELS } from "../../const";
import { getVacanciesByCategory, formatVacanciesCount } from "../../utils";

export default function MainPage() {
  // Lire les données depuis Redux
  const allVacancies = useAppSelector((state) => state.app.vacancies);
  const currentCategory = useAppSelector((state) => state.app.currentCategory);
  
  // Filtrer les vacances par catégorie (utilisation de la fonction utilitaire)
  const filteredVacancies = getVacanciesByCategory(allVacancies, currentCategory);
  const vacanciesCount = filteredVacancies.length;
  const countText = formatVacanciesCount(vacanciesCount);

  return (
    <div className="main-page">

      {/* HEADER */}
      <Header />

      {/* CATEGORY PICKER */}
      <CategoryPicker />

      {/* MAIN */}
      <main style={{ flex: 1 }}>
        <div className="jobs-grid">
          <div className="jobs-grid__header">
            <h1 className="jobs-grid__title">
              {CATEGORY_LABELS[currentCategory]}
            </h1>
            <p className="jobs-grid__subtitle">
              {vacanciesCount} {countText}
            </p>
          </div>

          {/* AFFICHAGE CONDITIONNEL */}
          {vacanciesCount > 0 ? (
            <VacancyList vacanciesList={filteredVacancies} />
          ) : (
            <EmptyState category={currentCategory} />
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="logo-mark">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="5" width="16" height="11" rx="2" fill="white"/>
              <path d="M6 9L9 12L14 8" stroke="#6C5CE7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="logo-text">
            <div className="logo-name">ДЕВРАБОТА</div>
            <div className="logo-sub">IT ВАКАНСИИ</div>
          </div>
          <p className="footer__copyright">© 2026 ДевРабота — IT вакансии</p>
        </div>
      </footer>
    </div>
  );
}