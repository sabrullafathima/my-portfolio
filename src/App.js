import React from "react";
import Header from "./components/Header";
import SkillsSection from "./components/SkillsSection";
import ProjectSection from "./components/ProjectSection";
import CareerGap from "./components/CareerGap";
import PortfolioButton from "./components/PortfolioButton";

function App() {
  return (
    <div className="max-w-6xl mx-auto py-10">
      <Header />
      <ProjectSection />
      <SkillsSection />
      <CareerGap />
      <PortfolioButton />
    </div>
  );
}

export default App;
