import { useRef, FormEvent } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { loginAction } from '../../store/api-actions';
import { AppRoute, AuthorizationStatus } from '../../const';
import { Logo } from '../../components/logo/logo';

export default function LoginPage() {
  const loginRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useAppDispatch();
  const authStatus = useAppSelector((state) => state.app.authorizationStatus);

  // Redirection si déjà authentifié
  if (authStatus === AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Main} />;
  }

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    if (loginRef.current && passwordRef.current) {
      dispatch(loginAction({
        email: loginRef.current.value,
        password: passwordRef.current.value,
      }));
    }
  };

  return (
    <div className="page--gray">

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      <main>
        <div className="login-section">
          <div className="login-card">

            <h1 className="login-card__title">Вход в аккаунт</h1>
            <p className="login-card__subtitle">
              Войдите, чтобы сохранять вакансии и откликаться на них
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form__group">
                <label className="form__label">Email</label>
                <input
                  ref={loginRef}
                  className="form__input"
                  type="email"
                  placeholder="example@mail.ru"
                  required
                />
              </div>

              <div className="form__group">
                <label className="form__label">Пароль</label>
                <input
                  ref={passwordRef}
                  className="form__input"
                  type="password"
                  placeholder="Введите пароль"
                  required
                />
              </div>

              <button className="form__submit" type="submit">Войти</button>
            </form>

            <div className="login-card__city">
              <div className="login-card__city-label">Популярная категория</div>

              <Link to="/" className="login-card__city-link">
                Frontend разработка
              </Link>

            </div>

          </div>
        </div>
      </main>

    </div>
  );
}