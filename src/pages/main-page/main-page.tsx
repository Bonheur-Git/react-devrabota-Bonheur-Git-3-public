import { Logo } from "../../components/logo/logo";
import { VacancyList } from "../../components/vacancy-list/vacancy-list";

export default function MainPage() {
  return (
    <div className="main-page">

      {/* HEADER */}
      <header className="header">
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          {/* LOGO */}
          <Logo />

          {/* USER MENU */}
          <nav>
            <ul
              className="header__nav-list"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >

              {/* USER */}
              <li>
                <div
                  className="header__user-pill"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#6C5CE7",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "14px",
                  }}
                >
                  <div
                    className="header__avatar-icon"
                    style={{
                      width: "20px",
                      height: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                      <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                    </svg>
                  </div>
                  <span>usera@gmail.com</span>
                </div>
              </li>

              {/* FAVORITES */}
              <li>
                <div
                  className="header__fav-pill"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "#f3f4f6",
                    padding: "6px 10px",
                    borderRadius: "20px",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="#6C5CE7">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                  </svg>
                  <span style={{ fontWeight: "bold" }}>3</span>
                </div>
              </li>

              {/* LOGOUT */}
              <li>
                <button
                  className="header__signout-btn"
                  style={{
                    border: "1px solid #ddd",
                    background: "white",
                    padding: "6px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Выйти
                </button>
              </li>

            </ul>
          </nav>

        </div>
      </header>

      {/* MAIN */}
      <main style={{ flex: 1 }}>
        <div className="jobs-grid">
          <div className="jobs-grid__header">
            <h1 className="jobs-grid__title">Frontend</h1>
            <p className="jobs-grid__subtitle">4 вакансии</p>
          </div>

          {/* LISTE DES CARTES */}
          <VacancyList />
        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer__copyright">
          © 2026 ДевРабота — IT вакансии
        </p>
      </footer>

    </div>
  );
}