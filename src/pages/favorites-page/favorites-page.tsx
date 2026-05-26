import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../hooks";
import { toggleFavoriteAction, fetchFavoritesAction } from "../../store/api-actions";
import { AuthorizationStatus } from "../../const";
import { Header } from "../../components/header/header";
import { EmptyFavorites } from "../../components/empty-favorites/empty-favorites";
import { groupByCategory, getCategoryTitle, formatSalary } from "../../utils";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const dispatch = useAppDispatch();
  
  // Récupérer les favoris depuis le store (depuis l'API)
  const favoriteVacancies = useAppSelector((state) => state.app.favoriteVacancies);
  const authStatus = useAppSelector((state) => state.app.authorizationStatus);
  
  // Charger les favoris au montage du composant
  useEffect(() => {
    if (authStatus === AuthorizationStatus.Auth) {
      dispatch(fetchFavoritesAction());
    }
  }, [dispatch, authStatus]);
  
  // Grouper les favoris par catégorie
  const groupedFavorites = groupByCategory(favoriteVacancies);
  
  // Ordre des catégories pour l'affichage
  const categoryOrder = ['frontend', 'backend', 'fullstack', 'mobile', 'devops'];
  
  const handleRemoveFavorite = (id: number) => {
    dispatch(toggleFavoriteAction(id));
    // Après suppression, recharger la liste des favoris
    setTimeout(() => {
      dispatch(fetchFavoritesAction());
    }, 100);
  };

  if (favoriteVacancies.length === 0) {
    return (
      <div className="favorites-page">
        <Header />
        <main>
          <EmptyFavorites />
        </main>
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

  return (
    <div className="favorites-page">
      <Header />

      <main>
        <div className="favorites-body">
          <h1 className="favorites-title">Избранные вакансии</h1>

          {categoryOrder.map((category) => {
            const vacanciesInCategory = groupedFavorites[category];
            if (!vacanciesInCategory || vacanciesInCategory.length === 0) {
              return null;
            }

            return (
              <div key={category} className="favorites-group">
                <div className="favorites-group__title">
                  {getCategoryTitle(category)}
                </div>
                <div className="fav-grid">
                  {vacanciesInCategory.map((vacancy) => (
                    <div key={vacancy.id} className="fav-card">
                      <img 
                        className="fav-card__logo" 
                        src={vacancy.logo} 
                        alt={vacancy.company} 
                      />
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
                      <div className="fav-card__salary">
                        {formatSalary(vacancy.salary)}
                      </div>
                      <button 
                        className="fav-card__remove-btn" 
                        onClick={() => handleRemoveFavorite(vacancy.id)}
                        title="Убрать из избранного"
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>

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