import { Logo } from "../../components/logo/logo";
import { Link } from "react-router-dom";

export default function LoginPage() {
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

            <form>
              <div className="form__group">
                <label className="form__label">Email</label>
                <input className="form__input" type="email" placeholder="example@mail.ru" required />
              </div>

              <div className="form__group">
                <label className="form__label">Пароль</label>
                <input className="form__input" type="password" placeholder="Введите пароль" required />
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