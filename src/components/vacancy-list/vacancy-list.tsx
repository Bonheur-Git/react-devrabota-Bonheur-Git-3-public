import { VacancyCard } from "../vacancy-card/vacancy-card";
import { VacanciesList } from "../../types/vacancy";

type VacancyListProps = {
  vacanciesList: VacanciesList[];
};

export function VacancyList({ vacanciesList }: VacancyListProps) {
  return (
    <div className="cards-grid">
      {vacanciesList.map((vacancy) => (
        <VacancyCard
          key={vacancy.id}
          id={vacancy.id}
          title={vacancy.title}
          company={vacancy.company}
          salary={vacancy.salary}
          type={vacancy.type}
          tags={vacancy.tags}
          rating={vacancy.rating}
          logo={vacancy.logo}
          isPopular={vacancy.isPopular}
          isFavorite={vacancy.isFavorite}
        />
      ))}
    </div>
  );
}