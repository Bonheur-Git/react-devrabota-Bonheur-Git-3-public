import { Logo } from "../../components/logo/logo";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div>

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      <main>
        <div className="not-found">

          <div className="not-found__code">404</div>

          <h1 className="not-found__title">
            Страница не найдена
          </h1>

          <p className="not-found__text">
            Вакансия могла быть удалена или ссылка неверна
          </p>

          <Link to="/" className="not-found__btn">
            Вернуться
          </Link>

        </div>
      </main>

    </div>
  );
}