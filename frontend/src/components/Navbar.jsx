import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Recommendations", path: "/recommendations" },
    { name: "Evaluation", path: "/evaluation" },
    { name: "Personas", path: "/personas" },
    { name: "About", path: "/about" },
  ];

  return (
    <motion.nav
      className="flex justify-center space-x-10 py-6 bg-black border-b border-energy-purple shadow-lg"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      {navItems.map((item, i) => (
        <motion.div
          key={i}
          whileHover={{
            scale: 1.2,
            textShadow: "0 0 10px #00ff88, 0 0 20px #00d4ff",
          }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            to={item.path}
            className="text-energy-blue font-bold neon-glow hover:text-energy-green transition-colors"
          >
            {item.name}
          </Link>
        </motion.div>
      ))}
    </motion.nav>
  );
}

export default Navbar;
