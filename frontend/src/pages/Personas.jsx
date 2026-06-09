import { motion } from "framer-motion";
import { FaBolt, FaChartLine, FaShieldAlt } from "react-icons/fa";

function Personas() {
  const personas = [
    {
      name: "Cost Saver",
      icon: <FaChartLine className="text-green-400 text-4xl" />,
      description:
        "Shifts energy usage to off-peak hours to minimize electricity bills and maximize savings.",
      color: "from-green-400 to-emerald-600",
      glow: "bg-green-500/20",
    },
    {
      name: "Efficiency Enthusiast",
      icon: <FaBolt className="text-cyan-400 text-4xl" />,
      description:
        "Optimizes appliance schedules and reduces idle consumption using smart automation.",
      color: "from-cyan-400 to-blue-500",
      glow: "bg-cyan-500/20",
    },
    {
      name: "Safety-Aware",
      icon: <FaShieldAlt className="text-purple-400 text-4xl" />,
      description:
        "Monitors voltage anomalies and prevents overload risks for a safer environment.",
      color: "from-purple-400 to-pink-500",
      glow: "bg-purple-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 md:px-20 py-20">

      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-sm tracking-widest text-cyan-400 mb-3">
          USER TYPES
        </h2>

        <h1 className="text-5xl md:text-6xl font-bold">
          Meet the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Personas
          </span>
        </h1>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Different users, different priorities — all optimized through intelligent energy insights.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 relative">
        {personas.map((persona, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
            className="relative group"
          >
            {/* Glow Background */}
            <div
              className={`absolute inset-0 ${persona.glow} blur-3xl opacity-30 group-hover:opacity-60 transition`}
            ></div>

            {/* Card */}
            <div className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl hover:shadow-2xl transition flex flex-col items-center text-center">

              {/* Icon */}
              <div className="mb-4 p-4 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10">
                {persona.icon}
              </div>

              {/* Title */}
              <h3
                className={`text-xl font-semibold bg-gradient-to-r ${persona.color} bg-clip-text text-transparent`}
              >
                {persona.name}
              </h3>

              {/* Description */}
              <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                {persona.description}
              </p>

              {/* Bottom Glow Line */}
              <div
                className={`mt-6 h-1 w-16 rounded-full bg-gradient-to-r ${persona.color}`}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="mt-20 text-center">
        <div className="inline-block px-8 py-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
          <p className="text-gray-300">
            Each persona benefits from{" "}
            <span className="text-cyan-400 font-semibold">real-time insights</span>,{" "}
            <span className="text-green-400 font-semibold">cost optimization</span>, and{" "}
            <span className="text-purple-400 font-semibold">safety assurance</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Personas;