import { useLocation } from "react-router-dom";
import RecommendationCard from "../components/RecommendationCard";

function Recommendations() {
  const location = useLocation();
  const recommendations = location.state?.recommendations || [];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      <h1 className="text-4xl neon-glow mt-10">Recommendations</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 px-12 w-full">
        {recommendations.map((rec, i) => (
          <RecommendationCard key={i} title={rec.title} description={rec.description} />
        ))}
      </div>
    </div>
  );
}

export default Recommendations;
