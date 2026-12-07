export type Project = {
  title: string;
  blurb: string;
  story?: string;
  stack: string[];
  year: string;
  links: { live?: string; source?: string; bot?: string };
  liveLabel?: string;
  featured?: boolean;
  status?: string;
  image?: string;
  imageFit?: "cover" | "contain";
  categories?: ("Frontend" | "Backend" | "Fullstack")[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  blurb: string;
  url?: string;
};

export type FreelanceProject = {
  title: string;
  category: string;
  description: string;
  overview: string;
  responsibilities: string[];
  technologies: string[];
  fullStack: string[];
};

export type Post = {
  title: string;
  summary: string;
  date: string;
  url: string;
  readingTime?: string;
};

export type OpenSourceContribution = {
  title: string;
  repo: string;
  prNumber: number;
  url: string;
  status: "Merged";
  description: string;
  technologies: string[];
};

export const site = {
  // =========================================================
  // PERSONAL INFORMATION
  // =========================================================

  name: "Sumit Kohli",

  firstName: "Sumit",

  url: "https://sumit-portfolio.vercel.app",

  quote: {
    text: "Security is not a product, but a process.",
    author: "Bruce Schneier",
  },

  profileImages: [
    "/profile.webp",
  ],

  bannerImage: "/social-banner.gif",

  socialBannerImage: "/social-banner.gif",

  initials: "SK",

  role: "Web Developer & Cybersecurity Enthusiast",

  location: "Pithoragarh, Uttarakhand, India",

  timezone: "Asia/Kolkata",

  email: "sumitkingkohlisk@gmail.com",

  greeting: "Hey, I'm Sumit", 

  tagline:
    "Building Modern Web Experiences, Automating Real-World Solutions & Exploring Cybersecurity.",

  // =========================================================
  // ABOUT
  // =========================================================

  about: [
    "I'm Sumit Kohli, a third-year Computer Science Engineering student passionate about Web Development, Cybersecurity, and Automation. I enjoy building modern, responsive, and user-friendly web applications that solve real-world problems.",

    "My technical interests include frontend and backend development, database management, and developing automation solutions. I have hands-on experience working with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.",

    "Apart from development, I'm enthusiastic about Ethical Hacking, Linux, Network Security, and Capture The Flag (CTF) challenges. I believe in continuous learning, experimenting with new technologies, and building practical projects that strengthen my technical skills.",
  ],

  tldr: [
    "Building modern web applications.",
    "Developing automation bots & backend solutions.",
    "Exploring Ethical Hacking & Cybersecurity.",
    "Passionate about Linux, Networking & CTFs.",
  ],

  // =========================================================
  // CURRENT STATUS
  // =========================================================

  status: {
    available: true,

    availableText: "open to web development & cybersecurity opportunities",

    nowLearning:
      "Cybersecurity • Ethical Hacking • Network Security • CTFs",

    nowBuilding:
      "Telegram automation bots & web apps",

    nowListening:
      "focus playlists",
  },

  // =========================================================
  // SOCIAL LINKS
  // =========================================================

  socials: {
    github:
      "https://github.com/sumit-18-pixel",

    twitter:
      "https://x.com/SumitKohi1818",

    linkedin:
      "https://www.linkedin.com/in/sumit-kohli-199681379/",

    email:
      "mailto:sumitkingkohlisk@gmail.com",

    resume:
      "#",

    discord:
      "https://discord.com/users/sumitkohli2817",

    medium:
      "",
  },

  // =========================================================
  // EXPERIENCE
  // =========================================================

  experience: [
    {
      company: "Independent Projects & Engineering Practice",
      role: "Full Stack & Automation Developer",
      period: "2024 – Present",
      blurb:
        "Building automated bots, web applications, and backend services. Developed a Telegram Gym Automation Bot using Node.js and MongoDB to streamline member subscriptions, payments, and automated alerts.",
      url: "https://github.com/sumit-18-pixel",
    },
    {
      company: "Cybersecurity & CTF Practice",
      role: "Security & Networking Enthusiast",
      period: "2024 – Present",
      blurb:
        "Actively working with Linux and Kali Linux environments, exploring network protocols, ethical hacking workflows, and solving CTF (Capture The Flag) challenges to develop offensive and defensive security skills.",
      url: "https://github.com/sumit-18-pixel",
    },
  ] as Job[],

  // =========================================================
  // FREELANCE PROJECTS
  // =========================================================

  freelanceProjects: [] as FreelanceProject[],

  // =========================================================
  // PROJECTS
  // =========================================================

  projects: [
    {
      title: "Telegram Gym Automation Bot",

      blurb:
        "A multi-tenant SaaS Telegram automation bot for managing gym members, subscriptions, payments, front-desk QR check-ins, and automated expiry alerts.",

      story:
        "A Telegram-based SaaS Gym Management & Automation Bot built to help gym owners run daily operations directly from Telegram with interactive inline dashboards.\n\nKey Features:\n• Member Management — Add, search, and browse all gym members with instant status lookup.\n• Subscriptions & Renewals — Track active memberships, renew plans, and monitor Expiring Soon members.\n• Payments & Analytics — Record fee payments, generate Reports & Stats, and configure gym settings.\n• Front Desk QR Code — Streamlined front-desk QR workflow for quick member interactions.\n• Platform Super Admin Panel — Multi-gym SaaS onboarding to register new gyms and manage all registered gyms from one dashboard.",

      stack: [
        "Node.js",
        "Telegram Bot API",
        "MongoDB",
        "Express.js",
        "Automation",
        "REST APIs",
      ],

      year: "2026",

      links: {
        bot: "https://web.telegram.org/a/#9186591810",
        source: "https://github.com/sumit-18-pixel/Telegram-gym-automation-bot-",
      },

      featured: true,

      status: "SaaS Bot",

      image: "/project-images/gym-bot.jpg",

      imageFit: "contain",

      categories: [
        "Fullstack",
        "Backend",
      ],
    },

    {
      title: "Personal Portfolio Website",

      blurb:
        "A personal portfolio website built to showcase professional identity, technical skills, projects, and social presence through a modern and responsive interface.",

      story:
        "A personal portfolio website built to showcase professional identity, technical skills, projects, and social presence through a modern and responsive interface.\n\nFeatures include smooth animations, interactive components, command palette, live GitHub contribution heatmaps, dark aesthetic, and optimized responsive layouts for mobile, tablet, and desktop.",

      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Tailwind CSS",
        "Vite",
        "Git",
        "GitHub",
      ],

      year: "2026",

      links: {
        live: "/",
        source: "https://github.com/sumit-18-pixel/portfolio-new",
      },

      liveLabel: "Open Portfolio",

      featured: true,

      image: "/project-images/portfolio-preview.jpg",

      categories: [
        "Frontend",
        "Fullstack",
      ],
    },

    {
      title: "My First Portfolio",

      blurb:
        "My first personal portfolio website built from scratch to practice responsive layouts, clean UI design, and core frontend fundamentals.",

      story:
        "My first personal portfolio website — the starting point of my web development journey.\n\nKey Highlights:\n• Built from scratch using semantic HTML, CSS, and vanilla JavaScript.\n• Responsive layout across desktop and mobile screens.\n• Showcases early projects, skills, and contact links.",

      stack: [
        "HTML",
        "CSS",
        "JavaScript",
        "Responsive Design",
        "Git",
        "GitHub",
      ],

      year: "2025",

      links: {
        live: "https://sumit-18-pixel.github.io/portfolio/",
        source: "https://github.com/sumit-18-pixel/portfolio",
      },

      liveLabel: "Open Portfolio",

      featured: false,

      image: "/project-images/first-portfolio.png",

      categories: [
        "Frontend",
      ],
    },
  ] as Project[],

  // =========================================================
  // SKILLS
  // =========================================================

  skills: [
    // Languages & Web
    "HTML5",
    "CSS3",
    "JavaScript",
    "Responsive Design",

    // Backend & Database
    "Node.js",
    "Express.js",
    "REST APIs",
    "MongoDB",

    // Tools & DevOps
    "Git",
    "GitHub",
    "Docker",
    "Linux",
    "Kali Linux",
    "n8n",

    // Areas of Interest
    "Cybersecurity",
    "Ethical Hacking",
    "CTF",
    "Networking",
    "Automation",
  ],

  // =========================================================
  // WRITING
  // =========================================================

  writing: [] as Post[],

  // =========================================================
  // OPEN SOURCE
  // =========================================================

  openSourceContributions: [] as OpenSourceContribution[],

  // =========================================================
  // GITHUB
  // =========================================================

  github: {
    username: "sumit-18-pixel",

    contributionsLastYear: "Active",
  },

  // =========================================================
  // FOOTER
  // =========================================================

  footerNote: "Built by Sumit Kohli",
} as const;

export type Site = typeof site;
