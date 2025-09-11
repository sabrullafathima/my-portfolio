// src/components/Skills/SkillCard.jsx
import React from "react";

const SkillCard = ({ icon, name, tooltip }) => {
  return (
    <div className="group relative flex flex-col items-center justify-center p-4 border rounded-lg bg-white shadow hover:shadow-md transition duration-200">
      <div className="text-4xl mb-2">{icon}</div>
      <span className="text-sm font-medium text-gray-700">{name}</span>

      {tooltip && (
        <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded py-1 px-2 z-10 whitespace-nowrap">
          {tooltip}
        </div>
      )}
    </div>
  );
};

export default SkillCard;
