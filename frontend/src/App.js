import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";   // ✅ Import the Navbar
import Home from "./pages/Home";
import Recommendations from "./pages/Recommendations"; 
import Evaluation from "./pages/Evaluation";
import Personas from "./pages/Personas";
import About from "./pages/About";

function App() {
  return (
    <Router>
      {/* Navbar will always be visible */}
      <Navbar />

      {/* Routes for different pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/evaluation" element={<Evaluation />} />
        <Route path="/personas" element={<Personas />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
