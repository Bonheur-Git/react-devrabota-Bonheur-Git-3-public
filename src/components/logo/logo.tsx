import { Link } from "react-router-dom";

export function Logo() {
  return (
    <Link className="header__logo-link" to="/">
      <div className="logo-mark">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="5" width="16" height="11" rx="2" fill="white"/>
          <path
            d="M6 9L9 12L14 8"
            stroke="#6C5CE7"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="logo-text">
        <div className="logo-name">ДЕВРАБОТА</div>
        <div className="logo-sub">IT ВАКАНСИИ</div>
      </div>
    </Link>
  );
}