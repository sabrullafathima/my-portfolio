import React from "react";

const SkillCard = ({ icon, name }) => {
  return (
    <div className="flex flex-col items-center justify-center p-4 border rounded-lg bg-white shadow-sm hover:shadow-md transition">
      <div className="text-4xl mb-2">{icon}</div>
      <span className="text-sm font-medium text-gray-700">{name}</span>
    </div>
  );
};

export default SkillCard;
