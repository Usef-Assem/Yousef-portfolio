// ===== TYPES =====
export type SocialLink = {
  label: string;
  href: string;
};

export type Experience = {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current?: boolean;
  description: string;
  achievements: string[];
};

export type Education = {
  degree: string;
  institution: string;
  startDate?: string;
  endDate: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
};

export type Strength = {
  icon: string;
  title: string;
  desc: string;
};

export type SectionMeta = {
  label: string;
  title: string;
  subtitle: string;
};

// ===== PERSONAL INFO =====
export const personalInfo = {
  name: "Yousef Assem",
  shortName: "Yousef Assem",
  role: "Front-End Software Engineer",
  experience: "2+ Years",
  location: "2nd district, 6th of october, Egypt",
  email: "usefassem97@gmail.com",
  phone: "+20-1018963011",

  summary:
    "Front-End Software Engineer with 2+ years building enterprise web applications using React.js, Next.js, and TypeScript.",

  heroGreeting: "Hi, I'm",

  aboutParagraphs: [
    "At Miracle ERP, I built the HR, Technical Support Ticketing, and CRM systems from scratch, replacing paper-based processes with fully digital workflows and driving a 15% increase in company profit. I also delivered features across the Accounting, Stock, and Order Management modules.",
    "Before that, at Farapi, I worked on a gold portfolio dashboard and improved backend reliability by migrating from AWS EC2 to App Runner and setting up background-job monitoring with Slack and email alerts.",
  ],

  availability: "Open to new opportunities",
};

// ===== HERO FLOATING TAGS =====
export const heroFloatingTags = [
  { emoji: "⚛️", label: "React.js" },
  { emoji: "🚀", label: `${personalInfo.experience} Experience` },
  { emoji: "💻", label: "TypeScript" },
];

// ===== SECTION METADATA =====
export const sectionMeta: Record<string, SectionMeta> = {
  about: {
    label: "About Me",
    title: "Get To Know Me",
    subtitle:
      "A passionate front-end engineer focused on creating exceptional digital experiences",
  },
  skills: {
    label: "Tech Stack",
    title: "Skills & Technologies",
    subtitle:
      "The tools, frameworks, and technologies I use to bring ideas to life",
  },
  experience: {
    label: "Experience",
    title: "Professional Journey",
    subtitle: "My career path and the impact I've made at each role",
  },
  projects: {
    label: "Projects",
    title: "Featured Work",
    subtitle:
      "A showcase of projects that demonstrate my skills and experience",
  },
  education: {
    label: "Education",
    title: "Academic Background",
    subtitle: "My educational foundation and professional certifications",
  },
  contact: {
    label: "Contact",
    title: "Let's Work Together",
    subtitle:
      "I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!",
  },
};

// ===== STRENGTHS =====
export const strengths: Strength[] = [
  {
    icon: "⚡",
    title: "Performance First",
    desc: "Optimized, fast-loading interfaces",
  },
  {
    icon: "🎨",
    title: "Clean UI/UX",
    desc: "Pixel-perfect, responsive designs",
  },
  {
    icon: "🧩",
    title: "Component Architecture",
    desc: "Scalable, reusable code patterns",
  },
  {
    icon: "🤝",
    title: "Team Collaboration",
    desc: "Strong cross-team communication",
  },
];

// ===== SOCIAL LINKS =====
export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/usef-assem-8a2552223/",
  },
  {
    label: "GitHub",
    href: "https://github.com/Usef-Assem",
  },
];

// ===== EXPERIENCE =====
export const experiences: Experience[] = [
  {
    company: "Miracle ERP",
    role: "Front-End Software Engineer",
    startDate: "Nov 2025",
    endDate: "Present",
    current: true,

    description:
      "Working on an enterprise ERP product using React.js, Next.js, and TypeScript.",

    achievements: [
      "Built the HR System from scratch, covering employees, attendance, leave, payroll, and performance management, and deployed it to production for enterprise clients including Ghataty.",
      "Built the Technical Support Ticketing System and CRM System from scratch, implementing the full ticket lifecycle (creation, assignment, execution, closure, spare-parts approval) with stage-specific permissions and business rules.",
      "Together, the HR, Ticketing, and CRM systems drove a 15% increase in company profit, eliminated paper-based processes, and moved all workflows into one system with no lost information.",
      "Designed and built 20+ reusable shared components used across the entire ERP, standardizing UI/UX and reducing duplicated code across modules.",
      "Delivered features across the Accounting, Stock Management, and Order Management modules, translating complex business requirements into reliable frontend workflows.",
      "Built 3 customer-facing websites with Next.js and integrated them with the ERP, achieving Lighthouse performance scores above 90.",
    ],
  },

  {
    company: "Farapi",
    role: "Junior Software Engineer",
    startDate: "May 2024",
    endDate: "Nov 2025",

    description:
      "Developed responsive and reusable interfaces for client-facing products.",

    achievements: [
      "Worked on a gold portfolio dashboard in React.js where users log purchases (grams, date, price) and track profit/loss refreshed every 10 minutes, with a daily portfolio valuation.",
      "Fixed recurring memory-full crashes by migrating the backend from AWS EC2 to App Runner, eliminating the downtime.",
      "Built a background-job monitoring system with Flower and Cronitor, sending Slack and email alerts on job failures, and automated Flower's deployment in Docker through CI/CD.",
      "Developed responsive, reusable UI components using React.js, Tailwind CSS, and Bootstrap, and refactored existing code to improve performance and maintainability.",
    ],
  },
];

// ===== EDUCATION =====
export const education: Education[] = [
  {
    degree: "Bachelor's degree in Computer Science",
    institution: "Egyptian E-Learning University (EELU)",
    startDate: "2021",
    endDate: "2025",
  },
  {
    degree: "Front-end Development Diploma",
    institution: "Route IT Training Center",
    endDate: "2023",
  },
];

// ===== SKILLS =====
export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit",
      "React Query",
      "RESTful APIs",
    ],
  },

  {
    title: "UI & Tools",
    skills: [
      "Tailwind CSS",
      "Bootstrap 5",
      "SASS",
      "HTML5 & CSS3",
      "Git & GitHub",
      "React Native",
    ],
  },

  {
    title: "Testing & DevOps",
    skills: [
      "End-to-end testing (AI-assisted)",
      "Docker",
      "CI/CD",
      "AWS (EC2, App Runner)",
      "Flower",
      "Cronitor",
    ],
  },

  {
    title: "Familiar With",
    skills: ["Vue.js", "Python", "Django"],
  },
];

// ===== LANGUAGES =====
export const languages = [
  {
    name: "Arabic",
    level: "Native",
  },
  {
    name: "English",
    level: "Very Good",
  },
];

// ===== PROJECTS =====

export const projects: Project[] = [
  {
    title: "Avanti",
    image: "/Avanti.jpeg",
    description:
      "A brand website for Avanti, the dairy products line of Khaled Khashaba for Industry & Trade, established in 1945. Showcases 100% natural cheeses, from soft cream cheese to flavored cheddar, with a clean and responsive design.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://avantiegypt.com/",
    githubUrl: undefined,
  },
  {
    title: "Al-Shaikh",
    image: "/Alshaikh.webp",
    description:
      "A website for Al-Shaikh, a tire and car maintenance services company founded in 2009 with two branches. Presents a full range of tires and automotive supplies covering the needs of the Egyptian market, with a fast and responsive browsing experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://alshaikh-development1.miracleegypt.com/",
    githubUrl: undefined,
  },

  {
    title: "Felfel",
    image: "/felfel.png",
    description:
      "An e-commerce platform specialized in automotive products, offering a wide range of tires and batteries with a responsive and user-friendly shopping experience.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://felfel-development.miracleegypt.com/",
    githubUrl: undefined,
  },

  // {
  //   title: "Nile Dental",
  //   image: "/projects/nile-dental.png",
  //   description:
  //     "A specialized e-commerce platform for dental professionals, offering dental equipment, instruments, and supplies used in dental clinics.",
  //   technologies: [
  //     "React.js",
  //     "Next.js",
  //     "TypeScript",
  //     "Tailwind CSS",
  //     "REST APIs",
  //   ],
  //   liveUrl: "https://Nile-dental-development.miracleegypt.com/",
  //   githubUrl: undefined,
  // },

  // {
  //   title: "Volna",
  //   image: "/volna.png",
  //   description:
  //     "A modern e-commerce store focused on fashion accessories such as rings, necklaces, and other jewelry pieces, featuring a clean and responsive shopping experience.",
  //   technologies: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
  //   liveUrl: "https://www.volna-eg.com/",
  //   githubUrl: undefined,
  // },
];

// ===== NAVIGATION =====
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// ===== CONTACT =====
export const contact = {
  email: "usefassem97@gmail.com",
  phone: "+20-1018963011",

  linkedin: "https://www.linkedin.com/in/usef-assem-8a2552223/",
  github: "https://github.com/Usef-Assem",
};
