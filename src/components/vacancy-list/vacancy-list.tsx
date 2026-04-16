import { VacancyCard } from "../vacancy-card/vacancy-card";

export function VacancyList() {
  return (
    <div className="cards-grid">
      <VacancyCard />
      <VacancyCard />
      <VacancyCard />
      <VacancyCard />
    </div>
  );
}