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
  title: "CSE (AI & ML) Student · Software Builder",
  location: "Tamil Nadu, India",
  email: "nithinjoshua@gmail.com",
  phone: "9345759419",
  socials: [
    { label: "GitHub", href: "https://github.com/Nithinjoshua", kind: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nithin-joshua-j-5a9a69333/", kind: "linkedin" }
  ],
  summary:
    "Computer Science and Engineering student specializing in AI and ML, building accessible products, web experiences, and practical systems with a strong foundation in C, C++, Python, and frontend technologies.",
  highlights: [
    "650+ Skillrack problems solved",
    "Built Vision Max for visually impaired users",
    "Hands-on projects across Flutter, Python, C++, HTML, CSS, and JavaScript",
    "Pursuing B.E. CSE (AI & ML) at Sri Eshwar College of Engineering"
  ],
  skills: [
    { group: "Programming", items: ["C", "C++", "Python"] },
    { group: "Web Technologies", items: ["HTML", "CSS", "JavaScript"] },
    { group: "Data Science", items: ["Pandas", "NumPy"] },
    { group: "Tools", items: ["VS Code", "Canva", "Excel", "PowerPoint", "GitHub"] }
  ],
  projects: [
    {
      name: "Vision Max",
      year: "2025",
      role: "Founder / Builder",
      stack: ["Flutter", "Python", "Accessibility"],
      metric: "Concept to deployment",
      description:
        "Assistive application for visually impaired individuals that identifies obstacles and guides users safely through accessible, user-centered interaction."
    },
    {
      name: "E-Commerce Website",
      year: "2025",
      role: "Frontend Collaborator",
      stack: ["HTML", "CSS", "JavaScript"],
      metric: "Responsive checkout flow",
      description:
        "Team-built e-commerce website with responsive navigation, product listings, cart functionality, and checkout form validation delivered within deadlines."
    },
    {
      name: "Blood Bank Management System",
      year: "2025",
      role: "C++ Developer",
      stack: ["C++", "OOP", "Data Storage"],
      metric: "Inventory and request workflow",
      description:
        "Object-oriented system for managing donor and recipient data, blood inventory, searching, updates, and request processing."
    }
  ],
  education: [
    {
      institution: "Sri Eshwar College of Engineering",
      program: "B.E. CSE (AI & ML)",
      period: "2024 - 2028",
      detail: "CGPA 7.27 up to 3rd semester"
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
    "C Programming Course (Hands-On) | Skillrack",
    "Data Structures and Algorithms using C and C++ | Udemy",
    "Completion of C++ Training | Tutorial Project at IIT Bombay",
    "Introduction to C | SoloLearn"
  ],
  achievements: [
    { label: "Skillrack Problems", value: 650, suffix: "+" },
    { label: "Skillrack Certificates", value: 1, suffix: "" },
    { label: "HackerRank C", value: 1, suffix: " Star" },
    { label: "HackerRank Python", value: 1, suffix: " Star" },
    { label: "LeetCode Global Rank", value: 2185096, suffix: "" }
  ],
  experience: [
    {
      company: "Project Studio",
      role: "Student Developer",
      period: "2024 - Present",
      description:
        "Turning coursework and self-directed exploration into shipped systems, with emphasis on accessibility, data structures, and user-friendly interfaces.",
      bullets: [
        "Led Vision Max from idea to working application",
        "Collaborated on a responsive commerce experience",
        "Built data-management logic with object-oriented C++"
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
