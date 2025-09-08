import React from "react";
import ProjectCard from "./ProjectCard";
import { projects } from "./ProjectData";

const ProjectSection = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>

        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4 overflow-x-scroll scrollbar-hide scroll-smooth">
            {projects.map((project, index) => (
              <div key={index} className="min-w-[300px]">
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  tags={project.tags}
                  screenshot={project.screenshot}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
