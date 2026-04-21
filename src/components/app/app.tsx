import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { PrivateRoute } from '../private-route/private-route';
import { FullVacancy, VacanciesList } from '../../types/vacancy';
import MainPage from '../../pages/main-page/main-page';
import LoginPage from '../../pages/login-page/login-page';
import FavoritesPage from '../../pages/favorites-page/favorites-page';
import VacancyPage from '../../pages/vacancy-page/vacancy-page';
import NotFoundPage from '../../pages/not-found-page/not-found-page';

type AppProps = {
  vacancies: FullVacancy[];
  vacanciesList: VacanciesList[];
};

function App({ vacancies, vacanciesList }: AppProps) {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route 
          path={AppRoute.Main} 
          element={<MainPage vacanciesList={vacanciesList} />} 
        />
        <Route path={AppRoute.Login} element={<LoginPage />} />
        <Route
          path={AppRoute.Favorites}
          element={
            <PrivateRoute authorizationStatus={AuthorizationStatus.NoAuth}>
              <FavoritesPage />
            </PrivateRoute>
          }
        />
        {/* ✅ Utilise AppRoute.Vacancy qui contient déjà /vacancy/:id */}
        <Route
          path={AppRoute.Vacancy}
          element={<VacancyPage vacancies={vacancies} />}
        />
        <Route path={AppRoute.NotFound} element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;