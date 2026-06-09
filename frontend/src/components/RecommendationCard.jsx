import { motion } from "framer-motion";
import { useState } from "react";

function RecommendationCard({ title, description }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { offsetWidth, offsetHeight } = e.currentTarget;
    const x = (e.nativeEvent.offsetX / offsetWidth) * 30 - 15;
    const y = (e.nativeEvent.offsetY / offsetHeight) * 30 - 15;
    setRotate({ x, y });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      className="bg-black border border-energy-purple rounded-lg p-6 shadow-lg cursor-pointer"
      style={{
        transform: `rotateX(${rotate.y}deg) rotateY(${rotate.x}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 20px #00ff88, 0 0 40px #00d4ff",
      }}
    >
      <h2 className="text-energy-blue text-xl font-bold neon-glow">{title}</h2>
      <p className="text-energy-green mt-2">{description}</p>
    </motion.div>
  );
}

export default RecommendationCard;
