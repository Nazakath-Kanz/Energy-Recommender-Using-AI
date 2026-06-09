import { motion } from "framer-motion";
import { FaBolt, FaShieldAlt, FaChartLine } from "react-icons/fa";

function About() {
  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-16">
      
      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <h2 className="text-sm tracking-widest text-cyan-400 mb-3">
            ABOUT
          </h2>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Smarter Energy. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-green-400">
              Better Tomorrow.
            </span>
          </h1>

          <p className="text-gray-300 mb-6 leading-relaxed">
            The Energy Recommender System is a personalized platform that analyzes
            user energy consumption patterns and provides actionable advice across
            three dimensions: <span className="text-cyan-400 font-semibold">COST</span>,{" "}
            <span className="text-green-400 font-semibold">EFFICIENCY</span>, and{" "}
            <span className="text-purple-400 font-semibold">SAFETY</span>.
          </p>

          {/* Feature Cards */}
          <div className="space-y-4">
            
            <div className="flex gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
              <FaChartLine className="text-green-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Data-Driven Insights</h3>
                <p className="text-gray-400 text-sm">
                  Real-time and historical data for smart recommendations.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
              <FaBolt className="text-cyan-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Modern Technology</h3>
                <p className="text-gray-400 text-sm">
                  Built with FastAPI & React powered by ML models.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition">
              <FaShieldAlt className="text-purple-400 text-2xl" />
              <div>
                <h3 className="font-semibold">Safety First</h3>
                <p className="text-gray-400 text-sm">
                  Detect anomalies and prevent electrical risks.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE - 3D STYLE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 p-6 rounded-3xl border border-white/10 backdrop-blur-xl shadow-2xl">

            <h3 className="text-lg mb-4 text-gray-300">Energy Overview</h3>

            {/* Circular Stat */}
            <div className="flex items-center justify-center mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-cyan-400 flex items-center justify-center text-2xl font-bold shadow-lg shadow-cyan-500/30">
                72%
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-3">
              <div className="flex justify-between bg-white/5 p-3 rounded-xl">
                <span>Cost Saved</span>
                <span className="text-green-400">$128.45</span>
              </div>

              <div className="flex justify-between bg-white/5 p-3 rounded-xl">
                <span>Energy Used</span>
                <span className="text-cyan-400">320 kWh</span>
              </div>

              <div className="flex justify-between bg-white/5 p-3 rounded-xl">
                <span>Safety</span>
                <span className="text-purple-400">Secure</span>
              </div>
            </div>
          </div>

          {/* Glow Effect */}
          <div className="absolute -z-10 top-10 left-10 w-40 h-40 bg-cyan-500 blur-[100px] opacity-30"></div>
        </motion.div>
      </div>

      {/* Bottom Features Row */}
      <div className="grid md:grid-cols-4 gap-6 mt-16">
        {[
          "Personalized",
          "Real-Time",
          "Sustainable",
          "Actionable",
        ].map((item, i) => (
          <div
            key={i}
            className="p-6 text-center rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:scale-105 transition"
          >
            <h4 className="font-semibold text-lg mb-2">{item}</h4>
            <p className="text-gray-400 text-sm">
              Smart energy insights for better decisions.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;