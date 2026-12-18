import {
  Braces,
  BriefcaseBusiness,
  CalendarDays,
  Code2,
  Coffee,
  Database,
  GraduationCap,
  Layers3,
  LayoutTemplate,
  MapPin,
  Server,
  Wrench,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/ui/BrandIcons";

export const siteConfig = {
  name: "Ankit Verma",
  brand: "ANKIT.DEV",
  roles: ["Frontend Developer", "React Developer", "Full Stack Developer"],
  description:
    "I'm a Computer Science Engineering student passionate about building modern, scalable, and user-friendly web applications. I enjoy solving problems and transforming ideas into real-world digital products.",
  availability: "Open to Internship Opportunities",
  location: "Kanpur, Uttar Pradesh, India",
  github: "https://github.com/ankitvermacode18-hash",
  linkedin: "https://linkedin.com/in/ankit-verma-a1n2k3i4/",
  leetcode: "https://leetcode.com/u/Ankit_Verma_111/",
  githubHandle: "ankitvermacode18-hash",
  linkedinHandle: "ankit-verma-a1n2k3i4",
  leetcodeHandle: "Ankit_Verma_111",
  resumePath: "/resume.pdf",
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const aboutParagraphs = [
  "I'm Ankit Verma, a Computer Science Engineering student currently pursuing B.Tech (2024–2028). I am passionate about software development and building practical applications that solve real-world problems.",
  "I have experience with frontend technologies and am continuously learning backend development to become a Full Stack MERN Developer.",
];

export const highlights = [
  {
    title: "Computer Science Student",
    description:
      "Building a strong foundation in computer science while pursuing my B.Tech.",
    icon: GraduationCap,
    accent: "violet",
  },
  {
    title: "Web Development Enthusiast",
    description:
      "Creating responsive, accessible interfaces with React, JavaScript, and Tailwind CSS.",
    icon: Code2,
    accent: "blue",
  },
  {
    title: "Aspiring Full Stack Developer",
    description:
      "Expanding into backend development with Node.js, Express, and MongoDB.",
    icon: Layers3,
    accent: "emerald",
  },
];

export const quickFacts = [
  { label: "Degree", value: "B.Tech CSE", icon: GraduationCap },
  { label: "Batch", value: "2024 – 2028", icon: CalendarDays },
  { label: "Focus", value: "Full Stack MERN", icon: Layers3 },
  { label: "Location", value: "Kanpur, India", icon: MapPin },
  { label: "Availability", value: "Open to internships", icon: BriefcaseBusiness },
];

export const skillGroups = [
  {
    title: "Frontend",
    description:
      "Building responsive, component-driven interfaces for the web.",
    icon: LayoutTemplate,
    accent: "violet",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    description:
      "Learning server-side development and designing REST APIs.",
    icon: Server,
    accent: "blue",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    description:
      "Working with document databases and relational data models.",
    icon: Database,
    accent: "emerald",
    skills: ["MongoDB", "SQL"],
  },
  {
    title: "Programming",
    description:
      "Strengthening problem-solving skills and core CS fundamentals.",
    icon: Coffee,
    accent: "amber",
    skills: ["Java"],
  },
  {
    title: "Tools",
    description:
      "Daily tools for version control, collaboration, and development.",
    icon: Wrench,
    accent: "rose",
    skills: ["Git", "GitHub", "VS Code"],
  },
];

export const learningFocus =
  "Currently going deeper into backend development, REST API design, and data structures & algorithms with Java.";

export const projects = [
  {
    id: "yourcareersathi",
    title: "YourCareerSathi",
    category: "AI Career Platform",
    description:
      "An AI-powered career guidance platform designed to help students explore career opportunities, improve their skills, and make informed career decisions.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/ankitvermacode18-hash/YourCareerSathi",
    liveUrl: "https://your-career-sathi.vercel.app",
    visual: "career",
    featured: true,
    badge: "Live demo",
  },
  {
    id: "thandalert",
    title: "ThandAlert",
    category: "AI Emergency Platform",
    description:
      "An AI-powered cold wave emergency assistance platform designed to provide weather-related alerts and useful safety information.",
    tech: ["React", "Tailwind CSS", "Node.js", "Express.js", "AWS"],
    githubUrl: "https://github.com/ankitvermacode18-hash/ThandAlert",
    liveUrl: null,
    visual: "weather",
    featured: false,
    badge: "Hackathon pilot",
  },
  {
    id: "student-management-system",
    title: "Student Management System",
    category: "Full-Stack MERN Application",
    description:
      "A full-stack student management platform for managing attendance, academic results, assignments, fees, subjects, and student records.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    githubUrl:
      "https://github.com/ankitvermacode18-hash/StudentManagementSystem-SMS-",
    liveUrl: null,
    visual: "campus",
    featured: false,
    badge: "MERN stack",
  },
];

export const education = {
  degree: "Bachelor of Technology — Computer Science Engineering",
  institute: "Dr. Ambedkar Institute of Technology for Divyangjan",
  location: "Kanpur, Uttar Pradesh",
  duration: "2024 – 2028",
  status: "In Progress",
  focus: ["Software Development", "Web Technologies", "Full Stack Development"],
  milestones: [
    { year: "2024", label: "Started B.Tech in CSE" },
    { year: "2028", label: "Expected graduation" },
  ],
};

export const profiles = [
  {
    name: "GitHub",
    handle: "@ankitvermacode18-hash",
    href: siteConfig.github,
    icon: GithubIcon,
    accent: "github",
    description: "Projects, experiments, and open-source learning.",
  },
  {
    name: "LinkedIn",
    handle: "Ankit Verma",
    href: siteConfig.linkedin,
    icon: LinkedinIcon,
    accent: "linkedin",
    description: "Professional updates, internships, and networking.",
  },
  {
    name: "LeetCode",
    handle: "Ankit_Verma_111",
    href: siteConfig.leetcode,
    icon: Code2,
    accent: "leetcode",
    description: "Data structures, algorithms, and problem-solving practice.",
  },
];

export const codeSnippet = {
  file: "developer.js",
  lines: [
    { indent: 0, tokens: [{ text: "const", className: "text-violet-400" }, { text: " developer ", className: "text-sky-300" }, { text: "= {", className: "text-slate-400" }] },
    { indent: 1, tokens: [{ text: "name:", className: "text-violet-300" }, { text: ' "Ankit Verma",', className: "text-emerald-300" }] },
    { indent: 1, tokens: [{ text: "role:", className: "text-violet-300" }, { text: ' "Full Stack Developer",', className: "text-emerald-300" }] },
    { indent: 1, tokens: [{ text: "education:", className: "text-violet-300" }, { text: ' "B.Tech CSE \'28",', className: "text-emerald-300" }] },
    { indent: 1, tokens: [{ text: "location:", className: "text-violet-300" }, { text: ' "Kanpur, India",', className: "text-emerald-300" }] },
    { indent: 1, tokens: [{ text: "stack:", className: "text-violet-300" }, { text: ' ["React", "Node", "MongoDB"],', className: "text-sky-300" }] },
    { indent: 1, tokens: [{ text: "learning:", className: "text-violet-300" }, { text: ' ["Express", "REST APIs", "DSA"],', className: "text-sky-300" }] },
    { indent: 1, tokens: [{ text: "openTo:", className: "text-violet-300" }, { text: ' "Internships",', className: "text-emerald-300" }] },
    { indent: 0, tokens: [{ text: "};", className: "text-slate-400" }] },
    { indent: 0, tokens: [{ text: "", className: "" }] },
    { indent: 0, tokens: [{ text: "// turning ideas into real-world products", className: "text-slate-500 italic" }] },
  ],
};

export const floatingTech = [
  {
    label: "React",
    icon: Braces,
    position: "left-[-2rem] top-[15%]",
    iconClass: "text-sky-300",
    animation: "animate-float",
  },
  {
    label: "Node.js",
    icon: Server,
    position: "right-[-1.5rem] top-[9%]",
    iconClass: "text-emerald-300",
    animation: "animate-float-slow",
  },
  {
    label: "MongoDB",
    icon: Database,
    position: "bottom-[15%] right-[-1.75rem]",
    iconClass: "text-emerald-400",
    animation: "animate-float",
  },
  {
    label: "JavaScript",
    icon: Code2,
    position: "bottom-[9%] left-[-2.75rem]",
    iconClass: "text-amber-300",
    animation: "animate-float-slow",
  },
];
