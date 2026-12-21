export const PROFILE = {
  name: "Sathwik Manikyam",
  firstName: "Sathwik",
  initials: "SM",
  role: "Java Full Stack Developer",
  location: "Kakinada, Andhra Pradesh",
  phone: "+91 80741 57774",
  phoneHref: "tel:+918074157774",
  email: "imsathwik2004@gmail.com",
  resume: "/resume.pdf",
  github: "https://github.com/Sathwik231012",
  linkedin: "https://www.linkedin.com/in/sathwik-manikyam-b45737259",
  leetcode: "https://leetcode.com/u/Sathwik_2304/",
  credly: "https://www.credly.com/users/sathwik-manikyam.79af3996",
  hackerrank: "https://www.hackerrank.com/profile/22A31A42B3",
  resumeSummary:
    "Computer Science (AI & ML) graduate with a foundation in Java and Spring Boot. Built REST APIs for user authentication and designed a relational database schema during a Python full-stack internship. Developed a five-step trip booking app in React with form validation and shared state across steps.",
} as const;

export const NAV = [
  "About",
  "Skills",
  "Work",
  "Experience",
  "Contact",
] as const;
export const SKILL_GROUPS = {
  "Languages and web": ["Java", "Python", "JavaScript", "HTML", "CSS"],
  Frameworks: [
    "Spring Boot",
    "Hibernate",
    "React.js",
    "Vite",
    "Lightning Web Components",
  ],
  "Backend and databases": [
    "SQL",
    "Node.js",
    "FastAPI",
    "REST APIs",
    "Relational databases",
    "Apex",
  ],
  "Tools and platforms": [
    "Git",
    "GitHub",
    "VS Code",
    "Eclipse",
    "Salesforce",
  ],
  "Soft skills": ["Technical Writing", "Teamwork", "Continuous Learning"],
} as const;

export const PROJECTS = [
  {
    id: "skillexchange",
    index: "01",
    kicker: "Peer-to-Peer Learning",
    title: "SkillExchange",
    description:
      "A full-stack platform where members exchange verified skills without money and learn from one another through scheduled sessions.",
    features: [
      "Skill assessments and reciprocal member matching",
      "Exchange requests and scheduled WebRTC video sessions",
      "AI-assisted audio moderation and participant reporting",
      "Role-based administration and verification workflows",
    ],
    tech: ["React.js", "Vite", "Java", "Spring Boot", "MariaDB", "WebRTC", "Transformers.js"],
    live: "https://skillexchange-one.vercel.app/",
    github: "https://github.com/Sathwik231012/SkillExchange",
  },
  {
    id: "classroom",
    index: "02",
    kicker: "AI & Computer Vision",
    title: "Smart Classroom Monitoring System using AI & Computer Vision",
    description:
      "Built real-time student attention and engagement monitoring using face, gaze and posture analysis.",
    features: [
      "Automated attendance with face recognition",
      "Dashboard for analytics, alerts and reports",
    ],
    tech: [
      "Python",
      "YOLOv8",
      "MediaPipe",
      "DeepFace",
      "OpenCV",
      "PyTorch",
      "TensorFlow",
      "FastAPI",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    live: "https://classvisionai-showcase.vercel.app/full/app.html",
    github: "https://github.com/Sathwik231012/ClassVisionAI",
  },
  {
    id: "movies",
    index: "03",
    kicker: "Movie Discovery",
    title: "Movies App",
    description: "A responsive React app for browsing movies, searching by title, and exploring movie details.",
    features: [
      "Trending, original, and popular movie catalogs",
      "Search by title with empty-state feedback",
      "Movie details and related titles",
      "Sign-in and protected routes",
    ],
    tech: ["React.js", "Vite", "React Router"],
    live: "https://movies-app-six-mauve.vercel.app/",
    github: "https://github.com/Sathwik231012/Movies-App",
  },
  {
    id: "travel",
    index: "04",
    kicker: "Multi-Step Trip Booking App",
    title: "Travel Trip",
    description:
      "Built a 5-step booking application using reusable components, useState and a dynamic progress stepper.",
    features: [
      "Form validation",
      "Date and guest constraints",
      "Persistent state",
      "Automated form reset",
    ],
    tech: ["React.js", "JavaScript", "HTML", "CSS", "Vite"],
    live: "https://travel-trip-eta.vercel.app/",
    github: "https://github.com/Sathwik231012/travel-trip",
  },
] as const;

const certificate = (id: string, query = "sharing") =>
  `https://drive.google.com/file/d/${id}/view?usp=${query}`;
export const EXPERIENCE = [
  {
    title: "Salesforce Developer Virtual Internship",
    date: "Nov 2023 – Dec 2023",
    detail:
      "Built Apex triggers for data validation and reusable Lightning Web Components. Configured profiles and permission sets to secure data access by user role.",
    certificate: certificate("12Iwylmh3Zu_w2XBatOKplgY1j2fNr69H"),
  },
  {
    title: "Python Full-Stack Developer Virtual Internship",
    date: "Jul 2025 – Sep 2025",
    detail:
      "Developed Python REST APIs for data manipulation and user authentication, and a responsive web UI. Designed a relational database schema for efficient storage and retrieval.",
    certificate: certificate("1zKAieMCfeN3vh244RSd3iRInoFqfplYK", "drive_link"),
  },
] as const;
export const EDUCATION = [
  {
    title: "Secondary Education",
    place: "Sama School",
    date: "Mar 2020",
    detail: "GPA: 10",
  },
  {
    title: "Intermediate (12th)",
    place: "Narayana Junior College",
    date: "Mar 2022",
    detail: "89%",
  },
  {
    title: "B.Tech in CSE (AI & ML)",
    place: "Pragati Engineering College, Kakinada",
    date: "May 2026",
    detail: "CGPA: 7.9",
  },
] as const;
export const CERTIFICATIONS = [
  {
    title: "Google Cloud Certified Associate Cloud Engineer",
    issuer: "Google Cloud",
    href: certificate("1bw4P9Zeic1NcU4WjUZeUUagR2G1q1gGA"),
  },
  {
    title: "Salesforce Certified AI Associate",
    issuer: "Salesforce",
    href: certificate("18Hr_xIIx2J_RC3KVwCpepCL11pvp4-0W"),
  },
  {
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    href: certificate("1fPB4uNrO8xkj-024X4ZLxv_aTdlK_0V9"),
  },
  {
    title: "Aviatrix Certified Engineer (ACE) – Multicloud Network Associate",
    issuer: "Aviatrix",
    href: certificate("1QeO4eOBkBTNaVcCvh6QzMcOFeOwse442"),
  },
] as const;
export const ACHIEVEMENTS: readonly {
  title: string;
  detail: string;
  value: number;
}[] = [];
