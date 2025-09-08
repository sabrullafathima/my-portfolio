import React from "react";

const ProjectCard = ({ title, description, tags, screenshot }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md border w-full max-w-sm">
      {screenshot ? (
        <img
          src={screenshot}
          alt={title}
          className="h-32 w-full object-cover rounded-md mb-4"
        />
      ) : (
        <div className="bg-gray-200 h-32 rounded-md mb-4 flex items-center justify-center text-sm text-gray-500">
          [Screenshot Placeholder]
        </div>
      )}
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600 mt-1">{description}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-100 text-sm px-3 py-1 rounded-full text-gray-800"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
