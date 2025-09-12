import { leetCode } from "./documentContent/leetcode";
import { security } from "./documentContent/security";
import { devops } from "./documentContent/devops";

const documents = [
  {
    title: "Leetcode",
    description: "Solved DSA problems",
    tags: ["DSA", "Java", "design patterns"],
    screenshot: "/images/leetcode.png",
    linkId: "leetcode",
    tasks: leetCode,
  },
  {
    title: "Security",
    description: "Implemented secure login",
    tags: ["Auth0", "JWT"],
    screenshot: "/images/Security.png",
    linkId: "security",
    tasks: security,
  },
  {
    title: "Performance Optimization",
    description: "Implemented secure login",
    tags: ["Caching", "Fault Tolerance", "Chao Engineering"],
    screenshot: "/images/performanceOptimization.png",
    linkId: "performanceOptimization",
  },
  {
    title: "API Designing",
    description: "Implemented secure login",
    tags: ["Pagination"],
    screenshot: "/images/apiDesigning.png",
    linkId: "apiDesigning",
  },
  {
    title: "DevOps",
    description: "Implemented secure login",
    tags: ["CI/CD", "Docker", "Kubernetes"],
    screenshot: "/images/devOps.png",
    linkId: "devops",
    tasks: devops,
  },
  {
    title: "Observability",
    description: "Implemented secure login",
    tags: ["Tracking", "Monitoring"],
    screenshot: "/images/observability.png",
    linkId: "observability",
  },
];

export default documents;
