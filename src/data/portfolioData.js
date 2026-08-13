/**
 * ==============================================================================
 * PORTFOLIO DATA CONFIGURATION
 * Single source of truth for all personal details, skills, projects, and links.
 * Easily replace the placeholder values below with your actual information.
 * ==============================================================================
 */

export const personalInfo = {
  name: "Karanam Abhinay Sai",
  shortName: "Abhinay Sai",
  title: "Computer Science Student | Developer | AI & ML Enthusiast",
  bio: "Passionate Computer Science undergraduate focused on crafting responsive web applications, exploring Artificial Intelligence & Machine Learning architectures, and solving real-world challenges with clean, efficient code.",
  location: "India [Edit in portfolioData.js]",
  email: "your.email@example.com", // Replace with your actual email
  resumeUrl: "/resume.pdf", // Place your resume PDF inside the 'public' folder as 'resume.pdf'
  availability: "Open to Internships & Collaborative Projects",
};

export const socialLinks = {
  github: "https://github.com/karanamabhinaysai-gif",
  linkedin: "https://linkedin.com/in/your-linkedin-id", // Replace with your actual LinkedIn URL
  email: "mailto:your.email@example.com", // Replace with your email
};

export const aboutMe = {
  headline: "Aspiring Software Engineer passionate about building scalable solutions & intelligent systems.",
  paragraphs: [
    "I am a dedicated Computer Science student with a deep interest in modern web development, software engineering principles, and emerging AI/ML technologies. I thrive on translating abstract ideas into robust, user-centric software.",
    "My current exploration revolves around full-stack development, modern frontend frameworks like React, algorithmic problem solving, and experimenting with machine learning pipelines to solve meaningful problems."
  ],
  interests: [
    { title: "Software Development", desc: "Building modular, maintainable, and efficient applications." },
    { title: "Web Development", desc: "Crafting modern, accessible, and responsive user interfaces." },
    { title: "Artificial Intelligence", desc: "Exploring foundational AI concepts and generative workflows." },
    { title: "Machine Learning", desc: "Data analysis, predictive modeling, and intelligent algorithms." },
    { title: "Problem Solving", desc: "Data structures, algorithms, and logical optimization." }
  ],
  quickStats: [
    { label: "Focus Areas", value: "Web & AI/ML" },
    { label: "Primary Languages", value: "Python, Java, JS" },
    { label: "Status", value: "CS Student" }
  ]
};

export const skillCategories = [
  {
    id: "programming",
    name: "Programming",
    icon: "Code2",
    skills: [
      { name: "Python", level: "Core Language" },
      { name: "Java", level: "Object-Oriented Design" },
      { name: "JavaScript", level: "ES6+ Modern JS" }
    ]
  },
  {
    id: "web-dev",
    name: "Web Development",
    icon: "Globe",
    skills: [
      { name: "HTML5", level: "Semantic Markup" },
      { name: "CSS3", level: "Responsive & Flexbox/Grid" },
      { name: "React", level: "Component Architecture & Hooks" },
      { name: "Vite", level: "Modern Fast Bundling" }
    ]
  },
  {
    id: "database",
    name: "Database",
    icon: "Database",
    skills: [
      { name: "SQL", level: "Queries & Relational Schema" },
      { name: "PostgreSQL", level: "Relational Database Management" }
    ]
  },
  {
    id: "tools",
    name: "Tools & Workflow",
    icon: "Terminal",
    skills: [
      { name: "Git", level: "Version Control" },
      { name: "GitHub", level: "Collaboration & Repos" },
      { name: "VS Code", level: "Primary Development IDE" }
    ]
  },
  {
    id: "ai-ml",
    name: "AI / ML",
    icon: "Cpu",
    skills: [
      { name: "Machine Learning", level: "Model Fundamentals" },
      { name: "Data Analysis", level: "Data Exploration & Prep" },
      { name: "AI Concepts", level: "Intelligent Systems" }
    ]
  }
];

export const projectCategories = [
  "All",
  "Web",
  "AI/ML",
  "Java",
  "Python",
  "Other"
];

export const projects = [
  {
    id: 1,
    title: "Deploython 2.0 Portfolio Hub",
    category: "Web",
    summary: "A high-performance, responsive developer portfolio featuring dark/light theme switcher, dynamic GitHub API integration, and interactive filtering.",
    description: "Architected a single-page portfolio application with React and Vite. Built with a custom CSS design system, accessible UI patterns, responsive layouts for all device viewports, and automated public GitHub repository fetching.",
    technologies: ["React", "Vite", "JavaScript", "CSS3", "GitHub API"],
    github: "https://github.com/karanamabhinaysai-gif",
    demo: "#",
    highlights: [
      "Dynamic REST GitHub API integration with fallback state",
      "Custom CSS Variable Theme Engine (Dark & Light Mode)",
      "Zero backend dependency with static Vercel deployment capability"
    ],
    featured: true
  },
  {
    id: 2,
    title: "AI / ML Data Insight Predictor [Template]",
    category: "AI/ML",
    summary: "Machine Learning prototype designed for exploratory data analysis, dataset preprocessing, and predictive evaluation.",
    description: "Explores machine learning pipelines utilizing Python, data analysis libraries, and algorithmic modeling to process dataset records and generate metric evaluations. [Placeholder: customize with your project details in portfolioData.js]",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    github: "https://github.com/karanamabhinaysai-gif",
    demo: "#",
    highlights: [
      "Feature engineering and dataset preprocessing pipelines",
      "Predictive evaluation and accuracy metrics computation",
      "Easily configurable with custom training datasets"
    ],
    featured: true
  },
  {
    id: 3,
    title: "Java Core Management Utility [Template]",
    category: "Java",
    summary: "An object-oriented Java application implementing design patterns, file persistence, and CLI/GUI workflows.",
    description: "Built to demonstrate object-oriented programming (OOP) principles in Java, structured exception handling, modular class relationships, and data stream management. [Placeholder: customize in portfolioData.js]",
    technologies: ["Java", "OOP", "Data Structures"],
    github: "https://github.com/karanamabhinaysai-gif",
    demo: "#",
    highlights: [
      "Clean modular object-oriented architecture",
      "Robust input validation and exception handling",
      "Extensible data manipulation routines"
    ],
    featured: false
  },
  {
    id: 4,
    title: "Relational Database SQL Explorer [Template]",
    category: "Web",
    summary: "Interactive web dashboard for executing queries, visualizing database schema tables, and analyzing relationships.",
    description: "A full-stack conceptual project connecting modern React interfaces with PostgreSQL/SQL backends for relational data queries and table indexing. [Placeholder: customize in portfolioData.js]",
    technologies: ["React", "SQL", "PostgreSQL", "JavaScript"],
    github: "https://github.com/karanamabhinaysai-gif",
    demo: "#",
    highlights: [
      "SQL schema visualizer and interactive query preview",
      "Optimized table data rendering with responsive pagination",
      "Relational key constraint mapper"
    ],
    featured: false
  },
  {
    id: 5,
    title: "Python Automation & Scripting Suite [Template]",
    category: "Python",
    summary: "Collection of automated utility scripts for task batching, file system organization, and data extraction.",
    description: "A practical suite of automated Python scripts built to streamline repetitive developer workflows, handle file parsing, and interact with public Web APIs. [Placeholder: customize in portfolioData.js]",
    technologies: ["Python", "Automation", "File I/O"],
    github: "https://github.com/karanamabhinaysai-gif",
    demo: "#",
    highlights: [
      "Automated batch processing and reporting",
      "Modular scripting architecture with CLI arguments",
      "Comprehensive error logging and status output"
    ],
    featured: false
  }
];

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology / B.E. in Computer Science",
    institution: "[Your College / University Name]", // Replace with your university name
    location: "[City, State, Country]", // Replace with your location
    period: "2022 - 2026 (Expected)", // Replace with your start & end year
    status: "Currently Pursuing",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Java/Python)",
      "Database Management Systems (SQL)",
      "Web Technologies",
      "Operating Systems & Computer Networks",
      "Artificial Intelligence & Machine Learning Fundamentals"
    ],
    description: "Pursuing core Computer Science curriculum with coursework in software engineering, algorithmic problem solving, modern web application architecture, and data systems."
  }
];

export const certifications = [
  // If you have certifications, add them here.
  // If left empty, the UI will display a clean placeholder: "Certifications will be added soon."
  /*
  {
    id: 1,
    name: "[Certification Title]",
    issuer: "[Issuing Organization / Platform]",
    issueDate: "[Month Year]",
    credentialUrl: "https://example.com/certificate",
    credentialId: "[Credential ID / Optional]"
  }
  */
];

export const githubConfig = {
  username: "karanamabhinaysai-gif",
  profileUrl: "https://github.com/karanamabhinaysai-gif",
  maxRepos: 6, // Number of public repos to display in GitHub section
};

export const contactConfig = {
  // If you wish to use Web3Forms or Formspree, set your key or endpoint in .env (VITE_CONTACT_ENDPOINT)
  defaultRecipientEmail: "your.email@example.com",
  fallbackMailtoSubject: "Connecting via Portfolio - Deploython 2.0"
};
