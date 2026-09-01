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
  name: "Yousef Assem Ahmed Elbasiony",
  shortName: "Yousef Assem",
  role: "Front-End Software Engineer",
  experience: "2+ Years",
  location: "2nd district, 6th of october, Egypt",
  email: "usefassem97@gmail.com",
  phone: "+20-1018963011",

  summary:
    "Front-End Software Engineer with 2+ years of experience in front-end development, specializing in React.js, Next.js, and TypeScript. Experienced in building scalable interfaces, reusable components, complex business workflows, and production-ready features for enterprise applications.",

  heroGreeting: "Hi, I'm",

  aboutParagraphs: [
    "I specialize in building enterprise-grade applications using React.js, Next.js, and TypeScript. With a strong foundation in modern front-end technologies, I transform complex business requirements into intuitive, performant user interfaces.",
    "I thrive in collaborative environments where I can work closely with designers, backend engineers, and business analysts to deliver impactful products.",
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
    subtitle: "A passionate front-end engineer focused on creating exceptional digital experiences",
  },
  skills: {
    label: "Tech Stack",
    title: "Skills & Technologies",
    subtitle: "The tools, frameworks, and technologies I use to bring ideas to life",
  },
  experience: {
    label: "Experience",
    title: "Professional Journey",
    subtitle: "My career path and the impact I've made at each role",
  },
  projects: {
    label: "Projects",
    title: "Featured Work",
    subtitle: "A showcase of projects that demonstrate my skills and experience",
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
    href: "https://linkedin.com/in/usef-assem",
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
      "Built the HR System Module from scratch, owning feature development end-to-end and delivering scalable functionality based on evolving business requirements.",
      "Delivered production-ready functionality for enterprise clients, including Ghataty, a leading company in the tires and batteries industry.",
      "Developed and shipped features across the Accounting, Order Management, and Stock Management modules.",
      "Designed and maintained reusable React.js components and shared UI patterns across multiple ERP modules.",
      "Integrated frontend features with RESTful APIs and implemented complex business workflows.",
      "Collaborated with Backend Developers and Business Analysts to translate business requirements into production-ready features.",
      "Identified and resolved UI and business-logic issues to improve application stability and user experience.",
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
      "Developed responsive, reusable UI components using React.js, Tailwind CSS, and Bootstrap.",
      "Refactored existing codebases to improve performance, maintainability, and overall code quality.",
      "Debugged and resolved front-end and backend-related issues in collaboration with senior engineers.",
      "Gained hands-on experience with AWS environments and deployment workflows.",
    ],
  },
];

// ===== EDUCATION =====
export const education: Education[] = [
  {
    degree: "Bachelor's Degree in Computer Science",
    institution: "Egyptian E-Learning University (EELU)",
    startDate: "2021",
    endDate: "2025",
  },
  {
    degree: "Front-End Development Diploma",
    institution: "Route IT Training Center",
    endDate: "2023",
  },
];

// ===== SKILLS =====
export const skillGroups: SkillGroup[] = [
  {
    title: "Core",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "React Query",
      "RESTful APIs",
    ],
  },

  {
    title: "Styling & Markup",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "Bootstrap 5", "SASS"],
  },

  {
    title: "Tools",
    skills: ["Git", "GitHub", "React Native"],
  },

  {
    title: "Familiar With",
    skills: ["Vue.js", "Python", "Django", "AWS", "Docker", "Redux",
      "Redux Toolkit",],
  },

  {
    title: "Soft Skills",
    skills: [
      "Communication & Collaboration",
      "Problem-Solving",
      "Attention to Detail",
      "Time Management",
      "Adaptability",
    ],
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
    title: "El-Salam E-Commerce",
    image: "/logo.webp",
    description:
      "An e-commerce platform for computers, servers, electronic accessories, and a wide range of electronics. Built to provide a smooth and responsive shopping experience with dynamic product browsing.",
    technologies: [
      
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
    liveUrl: "https://electronics-development.miracleegypt.com/",
    githubUrl: undefined,
  },

  {
    title: "Felfel",
    image: "/felfel.png",
    description:
      "An e-commerce platform specialized in automotive products, offering a wide range of tires and batteries with a responsive and user-friendly shopping experience.",
    technologies: [
    
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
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

  {
    title: "Volna",
    image: "/volna.png",
    description:
      "A modern e-commerce store focused on fashion accessories such as rings, necklaces, and other jewelry pieces, featuring a clean and responsive shopping experience.",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "REST APIs",
    ],
    liveUrl: "https://www.volna-eg.com/",
    githubUrl: undefined,
  },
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
