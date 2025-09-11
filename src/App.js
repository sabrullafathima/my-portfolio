import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import ProjectSection from "./components/Project/ProjectSection";
import SkillsSection from "./components/Skills/SkillsSection";
import CareerGap from "./components/CareerGap";
import PortfolioButton from "./components/PortfolioButton";
import ProjectDetails from "./pages/ProjectDetails";

function App() {
  return (
    <Router>
      <div className="max-w-6xl mx-auto py-10">
        <Header />
        <Routes>
          {/* Main Portfolio */}
          <Route
            path="/"
            element={
              <>
                <ProjectSection />
                <SkillsSection />
                <CareerGap />
                <PortfolioButton />
              </>
            }
          />
          <Route path="/projects/:projectId" element={<ProjectDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
