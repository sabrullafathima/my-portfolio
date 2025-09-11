import React, { useState } from "react";
import { FaCode } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { projectContent } from "../data/ProjectContent";

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [selectedTask, setSelectedTask] = useState(null);

  const project = projectContent[projectId];

  if (!project) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl text-red-500 font-semibold">
          404 - Project Not Found
        </h2>
        <p className="mt-2 text-gray-600">No data found for "{projectId}"</p>
      </div>
    );
  }

  return (
    <section className="py-10 px-4 min-h-screen bg-gray-50">
      <h2 className="text-2xl font-bold mb-6">{project.title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {project.tasks.map((task, index) => (
          <div
            key={index}
            className="bg-white border rounded-lg shadow-md p-5 h-full transition-transform transform hover:scale-[1.02] hover:shadow-lg flex flex-col justify-between"
          >
            <FaCode className="text-blue-500 text-2xl mb-3" />

            <div>
              <h3 className="font-semibold text-lg mb-1">{task.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{task.description}</p>
            </div>
            <button
              className="mt-auto text-sm text-blue-600 hover:underline font-medium"
              onClick={() => setSelectedTask(task)}
            >
              View Details →
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedTask && (
        <div
          onClick={() => setSelectedTask(null)} // click outside closes
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
            className="bg-white rounded-lg p-6 w-full max-w-2xl shadow-xl relative overflow-y-auto max-h-[90vh]"
          >
            <button
              onClick={() => setSelectedTask(null)}
              className="absolute top-3 right-4 text-gray-400 hover:text-black text-2xl"
            >
              &times;
            </button>

            <h3 className="text-2xl font-semibold mb-2">{selectedTask.name}</h3>
            <p className="text-gray-600 mb-4">{selectedTask.note}</p>

            <div className="mb-6">
              <a
                href={selectedTask.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-semibold text-base transition-all hover:text-blue-900"
              >
                🔗 View LinkedIn Post
              </a>
              <img
                src={selectedTask.linkedinImage}
                alt="LinkedIn Post"
                className="rounded-lg mb-2 w-full object-contain"
              />
            </div>

            <div className="mb-6">
              <a
                href={selectedTask.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-semibold text-base transition-all hover:text-blue-900"
              >
                🔗 View code
              </a>
              <img
                src={selectedTask.codeImage}
                alt="Code Screenshot"
                className="rounded-lg mb-2 w-full object-contain"
              />
            </div>

            <div className="text-right">
              <button
                onClick={() => setSelectedTask(null)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectDetails;
