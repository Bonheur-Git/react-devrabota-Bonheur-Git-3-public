import { Logo } from "../../components/logo/logo";

export default function FavoritesPage() {
  return (
    <div className="favorites-page">

      <header className="header">
        <div className="container">
          <Logo />
        </div>
      </header>

      <main>
        <div className="favorites-body">
          <h1 className="favorites-title">Избранные вакансии</h1>

          <div className="favorites-group">
            <div className="favorites-group__title">Frontend</div>

            <div className="fav-grid">

              <div className="fav-card">
                <img src="/img/yandex.svg" alt="Яндекс" />
                <div className="fav-card__info">
                  <div className="fav-card__company">Яндекс</div>
                  <div className="fav-card__title">React-разработчик</div>
                </div>
                <div className="fav-card__salary">280 000 ₽</div>
              </div>

              <div className="fav-card">
                <img src="/img/vk.svg" alt="VK" />
                <div className="fav-card__info">
                  <div className="fav-card__company">VK</div>
                  <div className="fav-card__title">Vue.js Developer</div>
                </div>
                <div className="fav-card__salary">220 000 ₽</div>
              </div>

            </div>
          </div>

        </div>
      </main>

    </div>
  );
}