export interface WorkItem {
  company: string;
  href?: string;
  badges?: string[];
  location?: string;
  title: string;
  logoUrl?: string;
  start: string;
  end: string;
  description?: string;
}

export interface EducationItem {
  school: string;
  href?: string;
  degree: string;
  logoUrl?: string;
  start: string;
  end: string;
}

export interface ProjectItem {
  title: string;
  href?: string;
  dates: string;
  active?: boolean;
  description: string;
  technologies: string[];
  links?: {
    type: string;
    href: string;
  }[];
  isPlaceholder?: boolean;
}

export const DATA = {
  name: "Ayush Dubey",
  firstName: "Ayush",
  initials: "AD",
  url: "http://localhost:3000",
  location: "India",
  description: "B.Tech AIML Student",
  avatarUrl: "/images/ayush.jpg",
  about: [
    "I am a Computer Science and Engineering (AIML) student with a strong interest in software development and modern web technologies. I enjoy building functional applications and exploring how code and intelligent systems work together to solve problems.",
    "I enjoy learning by doing—experimenting with new tools, collaborating with peers, and sharpening my problem-solving skills through hands-on projects.",
    "What truly excites me is this mix of tech + creativity + problem-solving. I love exploring new ideas, experimenting on projects, and pushing myself to build things that make an actual difference.",
    "Still learning. Still improving. Still building. Always.",
  ],
  skills: [
    "Team Leadership",
    "Responsive Web Design",
    "AI/ML",
    "Web Technologies",
    "Problem Solving",
    "Python",
    "JavaScript",
    "Git & GitHub",
  ],
  contact: {
    email: "mailto:ayushhdubey08@gmail.com",
    emailDisplay: "ayushhdubey08@gmail.com",
    github: "https://github.com/ayushucer",
    linkedin:
      "https://www.linkedin.com/in/ayush-dubey-23922a451?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  work: [] as WorkItem[],
  education: [
    {
      school: "United Group of Institutions",
      href: "#",
      degree: "B.Tech, CSE (AIML)",
      logoUrl: "",
      start: "September 2024",
      end: "Present",
    },
    {
      school: "Central Academy Senior Secondary School, Rewa",
      href: "#",
      degree: "Class 12 (Intermediate)",
      logoUrl: "",
      start: "",
      end: "2024",
    },
    {
      school: "Central Academy Senior Secondary School, Rewa",
      href: "#",
      degree: "Class 10 (High School)",
      logoUrl: "",
      start: "",
      end: "2022",
    },
  ] as EducationItem[],
  projects: [
    {
      title: "Personal Developer Portfolio",
      href: "#hero",
      dates: "2026",
      active: true,
      description:
        "A dark-themed, responsive personal portfolio built with smooth blur-fade motion, interactive terminal visuals, and a macOS-inspired floating dock.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      links: [],
    },
    {
      title: "More Projects Coming Soon",
      href: "#contact",
      dates: "In Progress",
      active: false,
      description:
        "Currently exploring AI/ML fundamentals and full-stack web development. New hands-on projects and repositories will be showcased here soon.",
      technologies: ["Python", "AI/ML", "Web Development"],
      isPlaceholder: true,
    },
  ] as ProjectItem[],
} as const;
