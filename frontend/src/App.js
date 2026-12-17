import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AchCaseStudy from "./pages/AchCaseStudy";
import UnidentifiedCashCaseStudy from "./pages/UnidentifiedCashCaseStudy";
import LittleLimitsProject from "./pages/LittleLimitsProject";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/ach-pdf-splitter" element={<AchCaseStudy />} />
          <Route path="/projects/unidentified-cash-agent" element={<UnidentifiedCashCaseStudy />} />
          <Route path="/projects/little-limits" element={<LittleLimitsProject />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
