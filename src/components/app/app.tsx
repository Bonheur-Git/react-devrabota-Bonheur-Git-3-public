import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import MainPage from "../../pages/main-page/main-page";
import LoginPage from "../../pages/login-page/login-page";
import FavoritesPage from "../../pages/favorites-page/favorites-page";
import VacancyPage from "../../pages/vacancy-page/vacancy-page";
import NotFoundPage from "../../pages/not-found-page/not-found-page";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirection par défaut */}
        <Route path="/" element={<MainPage />} />

        {/* Pages */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/vacancy" element={<VacancyPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </BrowserRouter>
  );
}