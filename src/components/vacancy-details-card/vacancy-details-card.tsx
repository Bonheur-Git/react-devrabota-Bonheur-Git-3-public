type VacancyDetailsCardProps = {
    salary: number;
    type: string;        // Формат работы (Офис, Удалённо, Гибрид)
    employment: string;  // Тип занятости (Полная занятость, Частичная занятость)
    experience: string;  // Опыт работы (3-6 лет, 1-3 года, etc.)
    city: string;        // Город
    rating: number;      // Рейтинг компании
  };
  
  function VacancyDetailsCard({
    salary,
    type,
    employment,
    experience,
    city,
    rating,
  }: VacancyDetailsCardProps) {
    return (
      <div className="vacancy-info-card">
        <div className="vacancy-info-card__title">Детали вакансии</div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Зарплата</span>
          <span className="vacancy-info-row__value" style={{ color: "var(--accent)" }}>
            {salary.toLocaleString('ru')} ₽/мес
          </span>
        </div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Формат</span>
          <span className="vacancy-info-row__value">{type}</span>
        </div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Занятость</span>
          <span className="vacancy-info-row__value">{employment}</span>
        </div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Опыт</span>
          <span className="vacancy-info-row__value">{experience}</span>
        </div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Город</span>
          <span className="vacancy-info-row__value">{city}</span>
        </div>
        
        <div className="vacancy-info-row">
          <span className="vacancy-info-row__label">Рейтинг компании</span>
          <span className="vacancy-info-row__value">⭐ {rating}</span>
        </div>
      </div>
    );
  }
  
  export { VacancyDetailsCard };