import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { logoutAction } from "../../store/api-actions";
import { AuthorizationStatus, AppRoute } from "../../const";
import { Logo } from "../logo/logo";

function Header() {
  const dispatch = useAppDispatch();
  const authStatus = useAppSelector((state) => state.app.authorizationStatus);
  const userEmail = useAppSelector((state) => state.app.userEmail);
  const favoritesCount = useAppSelector(
    (state) => state.app.vacancies.filter((v) => v.isFavorite).length
  );

  const handleLogout = () => {
    dispatch(logoutAction());
  };

  const isAuth = authStatus === AuthorizationStatus.Auth;

  return (
    <header className="header">
      <div className="container">
        <Logo />

        <nav>
          <ul className="header__nav-list">
            {isAuth ? (
              // Utilisateur authentifié
              <>
                <li>
                  <Link to="/favorites" className="header__user-pill">
                    <div className="header__avatar-icon">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                      </svg>
                    </div>
                    <span>{userEmail}</span>
                  </Link>
                </li>
                <li>
                  <Link to="/favorites" className="header__fav-pill">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#6C5CE7">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                    <span className="header__fav-count">{favoritesCount}</span>
                  </Link>
                </li>
                <li>
                  <button onClick={handleLogout} className="header__signout-btn">
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              // Utilisateur non authentifié
              <li>
                <Link to={AppRoute.Login} className="header__login-btn">
                  Войти
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export { Header };