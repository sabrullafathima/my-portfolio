import { FaJava, FaReact, FaGitAlt, FaDocker, FaNodeJs } from "react-icons/fa";
import APIGatewayIcon from "react-aws-icons/dist/aws/logo/APIGateway";
import CloudWatchIcon from "react-aws-icons/dist/aws/logo/CloudWatch";
import ElasticBeanstalkIcon from "react-aws-icons/dist/aws/logo/ElasticBeanstalk";
import EC2Icon from "react-aws-icons/dist/aws/logo/EC2";
import LambdaIcon from "react-aws-icons/dist/aws/logo/Lambda";
import SQSIcon from "react-aws-icons/dist/aws/logo/SQS";
import SNSIcon from "react-aws-icons/dist/aws/logo/SNS";
import { MdOutlineEngineering, MdBugReport } from "react-icons/md";
// import { HibernateDark } from "@fdorantesm/react-skill-icons";
import {
  SiSpring,
  SiSpringboot,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
  SiJenkins,
  SiPostman,
  SiTypescript,
  SiSwagger,
  SiJunit5,
  SiGithubactions,
  SiKubernetes,
  SiGithub,
  SiBitbucket,
  SiApachemaven,
  SiJirasoftware,
  SiCss3,
  SiHtml5,
  SiJavascript,
} from "react-icons/si";

export const skillCategories = [
  {
    title: "Backend Development",
    skills: [
      {
        name: "Java",
        icon: <FaJava className="text-orange-600" />,
        tooltip: "Java 18/21, Streams, Lambdas",
      },
      {
        name: "Spring Boot",
        icon: <SiSpringboot className="text-green-600" />,
        tooltip: "Microservices, REST APIs",
      },
      {
        name: "Spring MVC",
        icon: <SiSpring className="text-green-700" />,
        tooltip: "Web layer, controllers, form handling",
      },
      // {
      //   name: "Hibernate",
      //   icon: <HibernateDark className="text-indigo-600" />,
      //   tooltip: "ORM: JPQL, Entities, Relationships",
      // },
      {
        name: "Node.js",
        icon: <FaNodeJs className="text-green-600" />,
        tooltip: "Backend JS runtime (basic projects)",
      },
    ],
  },
  {
    title: "Database",
    skills: [
      {
        name: "MongoDB",
        icon: <SiMongodb className="text-green-700" />,
        tooltip: "NoSQL DB",
      },
      {
        name: "MySQL",
        icon: <SiMysql className="text-blue-600" />,
        tooltip: "Relational DB",
      },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      {
        name: "React.js",
        icon: <FaReact className="text-blue-500" />,
        tooltip: "Hooks, State Management",
      },
      {
        name: "TypeScript",
        icon: <SiTypescript className="text-blue-700" />,
        tooltip: "Strong typing",
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400" />,
        tooltip: "ES6+",
      },
      {
        name: "HTML5",
        icon: <SiHtml5 className="text-orange-600" />,
        tooltip: "Semantic Markup",
      },
      {
        name: "CSS3",
        icon: <SiCss3 className="text-blue-600" />,
        tooltip: "Responsive Design",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-sky-400" />,
        tooltip: "Utility-first CSS",
      },
    ],
  },
  {
    title: "Testing & Coverage",
    skills: [
      {
        name: "JUnit5",
        icon: <SiJunit5 className="text-red-500" />,
        tooltip: "Unit Testing Framework",
      },
      {
        name: "Mockito",
        icon: <SiJunit5 className="text-blue-600" />, // Or use fallback icon
        tooltip: "Mocking framework",
      },
      {
        name: "Jacoco",
        icon: <MdBugReport className="text-purple-600" />,
        tooltip: "Code Coverage Reports",
      },
      {
        name: "Postman",
        icon: <SiPostman className="text-orange-500" />,
        tooltip: "API testing",
      },
      {
        name: "Swagger",
        icon: <SiSwagger className="text-green-500" />,
        tooltip: "API documentation/testing",
      },
    ],
  },
  {
    title: "Cloud & Infra",
    skills: [
      {
        name: "API Gateway",
        icon: <APIGatewayIcon size={40} />,
        tooltip: "API Gateway (AWS)",
      },
      {
        name: "CloudWatch",
        icon: <CloudWatchIcon size={40} />,
        tooltip: "Logging & Monitoring",
      },
      {
        name: "Elastic Beanstalk",
        icon: <ElasticBeanstalkIcon size={40} />,
        tooltip: "App Deployment Service",
      },
      { name: "EC2", icon: <EC2Icon size={40} />, tooltip: "Virtual Servers" },
      {
        name: "Lambda",
        icon: <LambdaIcon size={40} />,
        tooltip: "Serverless Functions",
      },
      { name: "SQS", icon: <SQSIcon size={40} />, tooltip: "Message Queues" },
      { name: "SNS", icon: <SNSIcon size={40} />, tooltip: "Notifications" },
      {
        name: "Docker",
        icon: <FaDocker className="text-blue-500" />,
        tooltip: "Containerization",
      },
      {
        name: "Kubernetes",
        icon: <SiKubernetes className="text-blue-600" />,
        tooltip: "Orchestration",
      },
    ],
  },
  {
    title: "DevOps & CI/CD",
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt className="text-red-500" />,
        tooltip: "Version Control",
      },
      {
        name: "GitHub",
        icon: <SiGithub className="text-black" />,
        tooltip: "Repositories, Actions",
      },
      {
        name: "Bitbucket",
        icon: <SiBitbucket className="text-blue-700" />,
        tooltip: "Repo Management",
      },
      {
        name: "Jenkins",
        icon: <SiJenkins className="text-red-600" />,
        tooltip: "CI/CD Pipelines",
      },
      {
        name: "GitHub Actions",
        icon: <SiGithubactions className="text-gray-700" />,
        tooltip: "CI/CD",
      },
      {
        name: "Maven",
        icon: <SiApachemaven className="text-red-500" />,
        tooltip: "Build Automation",
      },
    ],
  },
  {
    title: "Methodologies",
    skills: [
      {
        name: "Agile / Scrum",
        icon: <MdOutlineEngineering className="text-blue-600" />,
        tooltip: "Daily standups, sprint planning, retros",
      },
      {
        name: "Jira",
        icon: <SiJirasoftware className="text-blue-600" />,
        tooltip: "Agile Task Management",
      },
    ],
  },
];
