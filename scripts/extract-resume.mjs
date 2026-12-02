import fs from "node:fs";
import path from "node:path";
import pdf from "pdf-parse/lib/pdf-parse.js";

const root = process.cwd();
const candidatePaths = [
  path.join(root, "assets", "Resume.pdf"),
  path.join(root, "asset", "Resume.pdf")
];

const resumePath = candidatePaths.find((filePath) => fs.existsSync(filePath));
if (!resumePath) {
  throw new Error("Resume.pdf was not found in /assets or /asset.");
}

const compactLetterSpacing = (text) =>
  text
    .replace(/\r/g, "")
    .split("\n")
    .map((line) => {
      const trimmed = line.trim();
      const chars = trimmed.split(/\s+/);
      if (chars.length > 6 && chars.every((part) => part.length <= 2 || /^\d+$/.test(part))) {
        return trimmed.replace(/\s+/g, "");
      }
      return trimmed.replace(/\s{2,}/g, " ");
    })
    .join("\n")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/gamil\.com/gi, "gmail.com");

const data = await pdf(fs.readFileSync(resumePath));
const raw = compactLetterSpacing(data.text);

const has = (value) => raw.toLowerCase().includes(value.toLowerCase());

const resume = {
  sourceFile: resumePath.includes(`${path.sep}assets${path.sep}`) ? "/assets/Resume.pdf" : "/asset/Resume.pdf",
  rawText: raw,
  name: has("NITHINJOSHUAJ") || has("NITHIN JOSHUA J") ? "Nithin Joshua J" : "Nithin Joshua J",
  title: "MERN Stack Developer",
  location: "Tamil Nadu, India",
  email: "nithinjoshwa.j2024aiml@sece.ac.in",
  phone: "9345759419",
  socials: [
    { label: "GitHub", href: "https://github.com/Nithinjoshua", kind: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nithin-joshua-j-5a9a69333/", kind: "linkedin" }
  ],
  codingProfiles: [
    { label: "LeetCode", href: "https://leetcode.com/u/Nithinjoshuaj/", detail: "Global rank 2,134,245 · 65+ problems solved" },
    { label: "Skillrack", href: "https://www.skillrack.com/faces/resume.xhtml?id=514663&key=0b838f12ab6ef3f3ed82ac76a1024be935e29601", detail: "650+ problems solved · 1 certificate" },
    { label: "HackerRank", href: "https://www.hackerrank.com/profile/nithinjoshuaj", detail: "1 star in C · 1 star in Python" }
  ],
  summary:
    "MERN stack developer and CSE (AI & ML) student building full-stack applications, AI-powered travel tools, and data-rich web experiences.",
  highlights: [
    "MERN Stack Developer Intern at Better Tomorrow",
    "Second Runner-up at Freshathon '25",
    "650+ Skillrack problems solved",
    "B.E. CSE (AI & ML), 7.16 CGPA through 4th semester"
  ],
  skills: [
    { group: "Languages", items: ["C", "C++", "Python", "Java", "HTML", "CSS", "JavaScript", "TypeScript"] },
    { group: "Technologies / Frameworks", items: ["React.js", "Next.js", "Node.js", "Express.js", "Tailwind CSS"] },
    { group: "Databases & Cloud", items: ["MySQL", "MongoDB", "PostgreSQL", "AWS EC2"] },
    { group: "Tools & Concepts", items: ["Git", "GitHub CI/CD", "Postman", "Vercel", "Figma", "Canva", "DSA", "OOP", "DBMS", "REST APIs", "UI/UX", "ML Fundamentals", "Data Analysis"] }
  ],
  projects: [
    {
      name: "Travel Planner",
      year: "April 2026 · Ongoing",
      role: "Full-stack / AI",
      repositoryLink: "https://github.com/Nithinjoshua/Travel_Planer",
      stack: ["TypeScript", "Next.js", "Node.js", "Express.js", "LangGraph", "OpenAI API", "PostgreSQL", "Prisma", "Google Maps API", "Amadeus API"],
      metric: "Multi-agent itinerary planning",
      shortDescription: "AI agents create personal itineraries, compare travel options, and estimate trip costs.",
      description:
        "AI-powered travel planner using multiple agents to create personalized itineraries, optimize flight and hotel recommendations, and estimate trip expenses. Google Maps and Amadeus APIs support route planning, destination insights, and real-time travel recommendations."
    },
    {
      name: "Weather Dashboard",
      year: "January 2026",
      role: "Full-stack",
      repositoryLink: "https://github.com/Nithinjoshua/Weather_Dashboard",
      stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "OpenWeatherMap API", "Recharts", "Material UI"],
      metric: "Live weather and 5-day forecasts",
      shortDescription: "Live weather, forecasts, and historical trends in one interactive dashboard.",
      description:
        "Full-stack weather dashboard with JWT authentication, live weather, five-day forecasts, historical tracking, and city search. Recharts visualizations present weather analytics in a responsive interface."
    },
    {
      name: "Vision Max",
      year: "2025",
      role: "Founder / Builder",
      stack: ["Flutter", "Python", "Accessibility"],
      metric: "Concept to deployment",
      shortDescription: "An assistive app that identifies obstacles and guides visually impaired users.",
      description:
        "Assistive application for visually impaired individuals that identifies obstacles and guides users safely through accessible, user-centered interaction."
    }
  ],
  education: [
    {
      institution: "Sri Eshwar College of Engineering",
      program: "B.E. CSE (AI & ML)",
      period: "2024 - 2028",
      detail: "CGPA 7.16 through 4th semester"
    },
    {
      institution: "Erode District Government Model School",
      program: "HSC",
      period: "2023 - 2024",
      detail: "71.16%"
    },
    {
      institution: "Railway Colony MPL Hr Sec School",
      program: "SSLC",
      period: "2021 - 2022",
      detail: "71.4%"
    }
  ],
  certifications: [
    "The Complete Introduction to C and C++ | Udemy | 2025",
    "Completion of C++ Training | Tutorial Project at IIT Bombay | 2025",
    "C Programming Course (Hands-On) | Skillrack | 2025",
    "Introduction to C | SoloLearn | 2024"
  ],
  achievements: [
    { label: "Smart India Hackathon 2025", value: "Second round" },
    { label: "GenAI Hackathon · SECE 2025", value: "Second round" },
    { label: "Freshathon '25 · SECE", value: "Second runner-up" },
    { label: "Fiestaa · KPR College 2025", value: "Final round" }
  ],
  experience: [
    {
      company: "Better Tomorrow",
      role: "MERN Stack Developer Intern",
      period: "2025",
      description: "Contributed as a full-stack developer to a confidential enterprise web application under an NDA.",
      bullets: [
        "Built and deployed full-stack applications with MongoDB, Express.js, React.js, and Node.js",
        "Implemented authentication, CRUD operations, and RESTful APIs",
        "Deployed to AWS EC2 and Amplify with basic server configuration",
        "Used Git and GitHub for version control and team collaboration"
      ]
    }
  ],
  testimonials: []
};

const outFile = path.join(root, "src", "data", "resume.generated.ts");
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(
  outFile,
  `import type { ResumeData } from "./types";\n\nexport const resumeData = ${JSON.stringify(resume, null, 2)} satisfies ResumeData;\n`
);
console.log(`Generated ${path.relative(root, outFile)} from ${path.relative(root, resumePath)}`);
