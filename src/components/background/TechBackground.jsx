import React from "react";
import "./TechBackground.css";
import {
  FaCode,
  FaCloud,
  FaCog,
  FaNetworkWired,
  FaDocker,
  FaPython,
  FaAws,
  FaGitAlt,
  FaDatabase,
  FaJava,
  FaNodeJs,
  FaLinux,
  FaNpm,
  FaReact,
  FaTerminal,
  FaGithub,
} from "react-icons/fa";

const icons = [
  { Icon: FaCode, style: { top: "10%", left: "15%", animationDelay: "0s" } },
  { Icon: FaCloud, style: { top: "30%", left: "70%", animationDelay: "2s" } },
  { Icon: FaCog, style: { top: "60%", left: "40%", animationDelay: "4s" } },
  {
    Icon: FaNetworkWired,
    style: { top: "80%", left: "80%", animationDelay: "6s" },
  },
  {
    Icon: FaDocker,
    style: { top: "50%", left: "10%", animationDelay: "1.5s" },
  },
  {
    Icon: FaPython,
    style: { top: "20%", left: "50%", animationDelay: "3.5s" },
  },
  { Icon: FaAws, style: { top: "70%", left: "60%", animationDelay: "5.5s" } },
  { Icon: FaGitAlt, style: { top: "40%", left: "85%", animationDelay: "1s" } },
  {
    Icon: FaDatabase,
    style: { top: "75%", left: "25%", animationDelay: "3s" },
  },
  {
    Icon: FaGithub,
    style: { top: "65%", left: "50%", animationDelay: "0.5s" },
  },
  {
    Icon: FaTerminal,
    style: { top: "50%", left: "15%", animationDelay: "5.1s" },
  },
  { Icon: FaReact, style: { top: "15%", left: "60%", animationDelay: "2.3s" } },
  { Icon: FaNpm, style: { top: "40%", left: "80%", animationDelay: "1.6s" } },
  { Icon: FaLinux, style: { top: "75%", left: "30%", animationDelay: "4.6s" } },
  {
    Icon: FaNodeJs,
    style: { top: "55%", left: "70%", animationDelay: "3.4s" },
  },
  { Icon: FaJava, style: { top: "25%", left: "10%", animationDelay: "1.2s" } },
];

const TechBackground = () => {
  return (
    <div className="tech-bg">
      {icons.map(({ Icon, style }, index) => (
        <Icon
          key={index}
          className="tech-icon"
          style={style}
          aria-hidden="true"
          focusable="false"
        />
      ))}
    </div>
  );
};

export default TechBackground;
