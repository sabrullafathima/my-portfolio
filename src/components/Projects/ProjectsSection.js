import React from "react";

const projects = [
  {
    id: 1,
    title: "Expense Tracker API",
    description: "A simple Spring Boot REST API to manage expenses with MySQL.",
    screenshot: "/images/expense-tracker.png", // save in public/images
    tags: ["Java", "Spring Boot", "MySQL"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    description:
      "Personal portfolio built with React and TailwindCSS, hosted on Vercel.",
    screenshot: "/images/portfolio.png",
    tags: ["React", "TailwindCSS", "Vercel"],
  },
];

const ProjectsSection = () => {
  return (
    <section className="py-10 bg-white/30 backdrop-blur-md rounded-xl border border-white/20 shadow-lg mx-4">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Projects</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/20 rounded-xl shadow-md overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
            >
              <img
                src={project.screenshot}
                alt={project.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-gray-700 mb-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-medium bg-white/30 border border-white/20 text-gray-800 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
