import React from "react";
import SkillCard from "./SkillCard";
import { skillCategories } from "../../data/Skills";

const SkillsSection = () => {
  return (
    <section className="py-10 bg-white/30 backdrop-blur-md rounded-xl border border-white/20 shadow-lg mx-4">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-10">
          Technical Skills
        </h2>

        {skillCategories.map((category) => (
          <div key={category.title} className="mb-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              {category.title}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <SkillCard
                    icon={skill.icon}
                    name={skill.name}
                    tooltip={skill.tooltip}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
