import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { PrivateRoute } from '../private-route/private-route';
import { LoadingPage } from '../loading-page/loading-page';
import { useAppSelector } from '../../hooks';
import MainPage from '../../pages/main-page/main-page';
import LoginPage from '../../pages/login-page/login-page';
import FavoritesPage from '../../pages/favorites-page/favorites-page';
import VacancyPage from '../../pages/vacancy-page/vacancy-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';

function App() {
  const authStatus = useAppSelector((state) => state.app.authorizationStatus);
  const isLoading = useAppSelector((state) => state.app.isVacanciesLoading);

  // Afficher l'écran de chargement pendant le chargement ou auth inconnue
  if (authStatus === AuthorizationStatus.Unknown || isLoading) {
    return <LoadingPage />;
  }

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route path={AppRoute.Main} element={<MainPage />} />
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <FavoritesPage />
            </PrivateRoute>
          }
        />
        <Route path={AppRoute.Vacancy} element={<VacancyPage />} />
        <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;