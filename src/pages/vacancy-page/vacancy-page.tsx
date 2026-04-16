import { Logo } from "../../components/logo/logo";

export default function VacancyPage() {
  return (
    <div className="vacancy-page">

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      <div className="vacancy-hero">
        <div className="vacancy-hero__inner">

          <h1 className="vacancy-title">React-разработчик</h1>
          <div className="vacancy-company">Яндекс</div>
          <div className="vacancy-salary-big">280 000 ₽/мес</div>

          <button className="vacancy-apply-btn">
            Откликнуться
          </button>

        </div>
      </div>

      <div className="vacancy-body">

        <div className="vacancy-main">

          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">О вакансии</div>
            <p>
              Мы ищем опытного React-разработчика...
            </p>
          </div>

          <div className="vacancy-card-block">
            <div className="vacancy-card-block__title">Требования</div>
            <ul>
              <li>React 3+ лет</li>
              <li>TypeScript</li>
              <li>Redux</li>
            </ul>
          </div>

        </div>

        <div className="vacancy-sidebar">
          <div className="vacancy-info-card">

            <div className="vacancy-info-card__title">Детали</div>
            <div>Москва</div>
            <div>Гибрид</div>

          </div>
        </div>

      </div>

    </div>
  );
}