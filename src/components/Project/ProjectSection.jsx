import React from "react";
import ProjectCard from "./ProjectCard";
import projects from "../../data/Projects";
import { projectContent } from "../../data/ProjectContent";

const ProjectSection = () => {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>

        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4 overflow-x-scroll scrollbar-hide scroll-smooth">
            {projects.map((project, index) => (
              <div key={index} className="min-w-[300px]">
                {Object.entries(projectContent).map(([key, project]) => (
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    screenshot={project.screenshot}
                    linkId={project.linkId}
                    itemCount={project.tasks ? project.tasks.length : 0}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
