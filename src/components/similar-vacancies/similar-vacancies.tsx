import { Link } from "react-router-dom";
import { VacanciesList } from "../../types/vacancy";

type SimilarVacanciesProps = {
  vacancies: VacanciesList[];
};

function SimilarVacancies({ vacancies }: SimilarVacanciesProps) {
  if (vacancies.length === 0) {
    return null;
  }

  return (
    <div className="near-section">
      <div className="near-section__inner">
        <h2 className="near-section__title">Похожие вакансии</h2>
        <div className="near-grid">
          {vacancies.map((vacancy) => (
            <article key={vacancy.id} className="job-card">
              <div className="job-card__company">{vacancy.company}</div>
              <div className="job-card__title">
                <Link to={`/vacancy/${vacancy.id}`}>{vacancy.title}</Link>
              </div>
              <div className="job-card__tags">
                {vacancy.tags.slice(0, 2).map((tag) => (
                  <span key={tag} className="job-card__tag">{tag}</span>
                ))}
                <span className="job-card__tag job-card__tag--type">
                  {vacancy.type}
                </span>
              </div>
              <div className="job-card__footer">
                <div className="job-card__salary">
                  {vacancy.salary.toLocaleString('ru')} ₽ 
                  <span className="job-card__salary-period">/мес</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export { SimilarVacancies };