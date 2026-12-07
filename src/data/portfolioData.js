// ---------------------------------------------------------------------------
// Single source of truth for the portfolio content.
// Update copy, links, projects, skills and contact details here.
// ---------------------------------------------------------------------------

export const siteConfig = {
  resumeUrl: "/resume.pdf",
  resumeFileName: "Ravindra-Singh-Resume.pdf",
  resumeAvailable: true,
  availability: true,
  availabilityLabel: "Open to frontend opportunities",
  locationLabel: "Mangalore, India",
  metaTitle: "Ravindra Singh — Frontend Developer",
  metaDescription:
    "Portfolio of Ravindra Singh, a frontend developer building responsive web applications with JavaScript and React.",
};

export const profile = {
  name: "Ravindra Singh",
  shortName: "Ravi",
  initials: "RS",
  image: "/images/projects/myLogo.jpg",
  role: "Frontend Developer",
  eyebrow: "Frontend developer · JavaScript · React",
  heroDescription:
    "I build responsive web applications with a focus on clear interfaces and practical user experiences.",
  heroSecondary: "Frontend development · React · JavaScript · API integration",
  location: "Mangalore, India",
  email: "rajputt.ravi01@gmail.com",
  phone: "+91 89516 15638",
  focus: "Frontend development",
  about: [
    "I’m Ravindra, a frontend developer interested in building useful, well-considered web applications. I work primarily with JavaScript and React, and I enjoy turning product requirements into clear, responsive interfaces.",
    "I completed a three-month frontend development internship at Medorax, where I contributed to a healthcare ERP application. Alongside that experience, I have built independent projects in personal finance, e-commerce, movie discovery and productivity.",
    "I value practical problem-solving, readable interfaces and code that remains understandable as a project grows. I’m continuing to deepen my understanding of frontend architecture, improve my UI development skills and explore broader application development.",
  ],
  facts: [
    { label: "Based in", value: "Mangalore, India" },
    { label: "Focus", value: "Frontend development" },
    { label: "Experience", value: "Medorax · 3 months" },
    { label: "Currently", value: "BCA · 2024—2027" },
  ],
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ravi-ravie",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ravindra-singh-index1/",
    icon: "linkedin",
  },
  {
    label: "Email",
    href: "mailto:rajputt.ravi01@gmail.com",
    icon: "mail",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/ravii_ravie",
    icon: "x",
  },
];

export const contactMethods = [
  {
    label: "Email",
    value: "rajputt.ravi01@gmail.com",
    href: "mailto:rajputt.ravi01@gmail.com",
    icon: "mail",
  },
  {
    label: "Phone",
    value: "+91 89516 15638",
    href: "tel:+918951615638",
    icon: "phone",
  },
  {
    label: "LinkedIn",
    value: "ravindra-singh-index1",
    href: "https://www.linkedin.com/in/ravindra-singh-index1/",
    icon: "linkedin",
  },
  {
    label: "GitHub",
    value: "github.com/ravi-ravie",
    href: "https://github.com/ravi-ravie",
    icon: "github",
  },
  {
    label: "X (Twitter)",
    value: "@ravii_ravie",
    href: "https://x.com/ravii_ravie",
    icon: "x",
    wide: true,
  },
];

export const projects = [
  {
    id: "pennydime",
    number: "01",
    title: "PennyDime",
    category: "Personal Finance",
    description:
      "A personal finance application for tracking transactions, managing budgets and understanding spending. Built with React and Firebase, with ledger-based records, financial analytics and data export.",
    highlights: [
      "Google Authentication and Cloud Firestore",
      "Ledger-based income and expense records",
      "Budgets, emergency fund and analytics",
      "CSV and JSON export",
    ],
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS", "Firebase"],
    liveUrl: "https://pennydime.vercel.app/",
    sourceUrl: "https://github.com/ravi-ravie/pennydime",
    image: "/images/projects/pennydime.png",
    imageAlt: "PennyDime personal finance dashboard",
    featured: true,
  },
  {
    id: "shopio",
    number: "02",
    title: "Shopio",
    category: "E-commerce",
    description:
      "A responsive storefront with product search, category filtering and cart interactions, using the Fake Store API to populate the catalogue.",
    highlights: [
      "Fake Store API product data",
      "Live search and category filtering",
      "Persistent cart interactions",
      "Responsive sidebar and mobile bottom sheet",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Fake Store API"],
    liveUrl: "https://shopio-shop.vercel.app/",
    sourceUrl: "https://github.com/ravi-ravie/Shopio",
    image: "/images/projects/shopio.webp",
    imageAlt: "Shopio e-commerce storefront showing product cards",
    featured: false,
  },
  {
    id: "cinema",
    number: "03",
    title: "Cinéma",
    category: "Movie Discovery",
    description:
      "A movie discovery interface that searches the OMDb API and presents film information through a dynamic results experience, with loading and error states.",
    highlights: [
      "OMDb API search",
      "Movie poster and detail presentation",
      "Dynamic result rendering",
      "Loading and error handling",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "OMDb API"],
    liveUrl: "https://cinema-discover.netlify.app/",
    sourceUrl: "https://github.com/ravi-ravie/cinema-search",
    image: "/images/projects/cinema.webp",
    imageAlt: "Cinéma movie discovery application landing screen",
    featured: false,
  },
  {
    id: "notes-app",
    number: "04",
    title: "Notes App",
    category: "Productivity",
    description:
      "A lightweight note manager with create, edit, delete and search functionality. Notes persist in the browser through localStorage.",
    highlights: [
      "Create, edit and delete notes",
      "Search by title or content",
      "Created and updated timestamps",
      "localStorage persistence",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
    liveUrl: "https://todaynotesa.netlify.app/",
    sourceUrl: "https://github.com/ravi-ravie/Notes-App",
    image: "/images/projects/notes-app.webp",
    imageAlt: "Notes App empty state and note search interface",
    featured: false,
  },
];

export const experience = [
  {
    id: "medorax",
    role: "Frontend Developer Intern",
    company: "Medorax",
    initials: "M",
    logo: "/images/projects/medoraxLogo.jpg",
    startDate: "6 July 2026",
    endDate: "6 October 2026",
    period: "Jul 2026 — Oct 2026",
    duration: "3 months",
    domain: "Healthcare ERP",
    summary:
      "Contributed to the frontend of a healthcare ERP application, working across inventory, search, reporting and purchase workflows within an existing React codebase.",
    bullets: [
      "Contributed to frontend modules of a healthcare ERP application using React, Vite and Tailwind CSS.",
      "Worked on interfaces for Inventory Management, Global Search, Reports, Purchase Invoices and Purchase Orders.",
      "Contributed to authentication-related UI, sidebar navigation and application-wide interface structure.",
      "Implemented Import/Export UI components; this was frontend interface work, not a complete end-to-end workflow.",
      "Used Git and GitHub feature branches to work within an existing team codebase.",
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Redux Toolkit", "Git", "Docker"],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: ["React", "Tailwind CSS", "Vite", "React Router", "Responsive web design"],
  },
  {
    title: "Application & Data",
    items: [
      "Firebase Authentication",
      "Cloud Firestore",
      "REST API integration",
      "Browser localStorage",
      "CSV / JSON export",
    ],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Docker", "Vercel", "Netlify", "VS Code", "npm"],
  },
];

export const additionalExperience =
  "Redux Toolkit — worked within an existing Redux-based application architecture during the Medorax internship.";

export const education = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Canara College",
    location: "Mangalore, India",
    period: "2024 — 2027",
  },
];

export const quote = {
  eyebrow: "How I work",
  text: "I value practical problem-solving, readable interfaces and code that remains understandable as a project grows.",
  attribution: "Ravindra Singh · Frontend Developer",
};
