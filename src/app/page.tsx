import WeekCard from "./components/WeekCard";
import { sampleWeeks } from "./data/sampleData";

export default function HomePage() {
  return (
    <>
      <h2 className="text-xl font-semibold mb-6 text-center text-gray-700">
        Weekly Archives
      </h2>
      <div className="space-y-5">
        {sampleWeeks.map((week) => (
          <WeekCard key={week.id} week={week} />
        ))}
      </div>
    </>
  );
}
