import { FaJava, FaReact, FaAws, FaGitAlt, FaDocker } from "react-icons/fa";
import {
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiJenkins,
  SiPostman,
  SiTypescript,
} from "react-icons/si";

export const Skills = [
  { name: "Java", icon: <FaJava className="text-orange-600" /> },
  { name: "Spring Boot", icon: <SiSpringboot className="text-green-600" /> },
  { name: "React.js", icon: <FaReact className="text-blue-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-700" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-700" /> },
  { name: "MySQL", icon: <SiMysql className="text-blue-600" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
  { name: "AWS", icon: <FaAws className="text-yellow-500" /> },
  { name: "Docker", icon: <FaDocker className="text-blue-500" /> },
  { name: "Git", icon: <FaGitAlt className="text-red-500" /> },
  { name: "Jenkins", icon: <SiJenkins className="text-red-600" /> },
];
