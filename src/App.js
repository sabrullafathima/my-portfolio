import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import DocumentSection from "./components/document/DocumentSection";
import SkillsSection from "./components/Skills/SkillsSection";
import CareerGap from "./components/CareerGap";
import DocumentDetails from "./pages/documentDetails";
import TechBackground from "./components/background/TechBackground";
import ProjectsSection from "./components/Projects/ProjectsSection";
function App() {
  return (
    <Router>
      <TechBackground />
      <div className="relative z-10 max-w-6xl mx-auto py-10">
        <Header />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ProjectsSection />
                <DocumentSection />
                <SkillsSection />
                <CareerGap />
              </>
            }
          />
          <Route path="/docs/:documentId" element={<DocumentDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
