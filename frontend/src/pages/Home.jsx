import { useState } from "react";
import axios from "axios";
import LoadingScreen from "../components/LoadingScreen";
import RecommendationCard from "../components/RecommendationCard";
import ParticleBackground from "../components/ParticleBackground";
import { motion } from "framer-motion";

function Home() {
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/recommend?user_id=${userId}`);
      setRecommendations(res.data.recommendations || []);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setRecommendations([{ title: "Error", description: "Failed to fetch recommendations." }]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingScreen />;

  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center overflow-hidden">
      {/* Fullscreen Particle + Galaxy Background */}
      <ParticleBackground />

      <motion.h1
        className="text-5xl font-bold neon-glow mt-10 z-10"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        ⚡ Energy Recommender
      </motion.h1>

      <div className="mt-8 flex flex-col items-center z-10">
        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="px-4 py-2 rounded border border-energy-purple bg-gray-900 text-energy-green focus:outline-none focus:ring-2 focus:ring-energy-blue"
        />
        {/* ✅ Note about valid range */}
        <p className="text-sm text-gray-400 mt-2">
          Note: Valid User IDs range from 0 up to ~2,000,000. Try small numbers first (e.g., 0–20).
        </p>

        <motion.button
          onClick={fetchRecommendations}
          className="mt-4 px-6 py-2 bg-energy-green text-black font-bold rounded hover:bg-energy-blue"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Recommendations
        </motion.button>
      </div>

      {/* Recommendations grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 mb-20 px-12 w-full z-10">
        {recommendations.map((rec, i) => (
          <RecommendationCard key={i} title={rec.title} description={rec.description} />
        ))}
      </div>

      {/* Footer with glowing effect */}
      <motion.footer
        className="w-full text-center py-6 text-energy-purple neon-glow z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        ⚡ Powered by Energy Galaxy
      </motion.footer>
    </div>
  );
}

export default Home;
