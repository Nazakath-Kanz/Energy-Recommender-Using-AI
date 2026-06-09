import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

function EnergyOrb() {
  return (
    <mesh>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        emissive="#00d4ff"
        emissiveIntensity={2}
        color="#8a2be2"
        transparent
        opacity={0.8}
      />
    </mesh>
  );
}

function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev;
        return prev + 5;
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-black">
      <motion.h1
        className="text-4xl font-bold text-energy-blue neon-glow mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        ⚡ Generating Recommendations...
      </motion.h1>

      <div className="w-64 h-64 mb-6">
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#00ff88" />
          <EnergyOrb />
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
        </Canvas>
      </div>

      <div className="w-1/2 bg-gray-700 rounded overflow-hidden">
        <motion.div
          className="bg-energy-green h-4 rounded"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>
      <p className="mt-2 text-energy-purple">{progress}%</p>
    </div>
  );
}

export default LoadingScreen;
