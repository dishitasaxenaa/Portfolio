// Single source of truth for all resume-derived content.
// Edit here to update copy across the whole site.

export const profile = {
  name: "Dishita Saxena",
  initials: "DS",
  role: "Software Developer",
  tagline:
    "B.Tech ECS student passionate about full-stack development, problem solving, and building software that creates impact.",
  location: "Noida, India",
  email: "dishitasaxenaa@gmail.com",
  github: "https://github.com/dishitasaxenaa",
  linkedin: "https://www.linkedin.com/in/dishita-saxena-112072285/",
  resumeFile: "/resume-dishita-saxena.pdf",
};

export const about = {
  paragraphs: [
    "I've loved technology ever since I wrote my first programs back in 8th grade, and that curiosity has only grown stronger over the years. Currently, I'm pursuing a B.Tech in Electronics with Computer Science at Jaypee Institute of Information Technology, Noida, where I combine a strong foundation in computer science with a passion for building software.",
    "I enjoy transforming ideas into real products—whether it's designing intuitive user interfaces, developing robust backend systems, or solving challenging problems through code. From full-stack web applications to exploring machine learning and artificial intelligence, I'm constantly looking for opportunities to learn, build, and improve.",
    "Every project is a chance to create something useful, learn something new, and push my skills a little further than before.",
  ],
  stats: [
    { value: "8.8", label: "CGPA / 10" },
    { value: "4+", label: "full-stack projects" },
    { value: "3+", label: "hackathons, 2 finals/semis" },
  ],
};

export const skillGroups = [
  {
    title: "Languages",
    items: ["C++", "Java", "JavaScript", "Python", "C#"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML", "CSS", "Bootstrap", "jQuery"],
  },
  {
    title: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"],
  },
  {
    title: "Databases",
    items: ["SQL", "MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Core CS",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Cloud Computing",
    ],
  },
  {
    title: "AI / ML",
    items: ["Machine Learning", "NLP", "LLMs", "CNNs", "RNNs"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Docker"],
  },
];

export const projects = [
  {
    title: "Trace",
    subtitle: "Web-based code editor with AI assistance",
    description:
      "Browser-based code editor that allows users to write, run, and test code with Docker-isolated execution. Includes custom test case validation and an AI assistant for explanations, debugging, and optimization suggestions.",
    features: [
      "Docker-based sandboxed code execution",
      "Custom test case validation with result comparison",
      "AI-powered code explanations and debugging assistance",
    ],
    stack: ["React", "Node.js", "Express.js", "Docker", "Groq API"],
    github: "https://github.com/dishitasaxenaa/Trace---A-web-based-editor",
    demo: null,
    accent: "teal",
  },
  {
    title: "LipSync Deepfake Detector",
    subtitle: "ML system for lip-sync manipulated video detection",
    description:
      "Machine learning system that detects lip-sync deepfakes by analyzing facial landmarks and lip-region features from video frames. Built and evaluated using a labeled deepfake dataset.",
    features: [
      "Facial landmark and lip-region feature extraction using OpenCV",
      "XGBoost classifier trained on real and manipulated videos",
      "Evaluated using accuracy, precision, recall, and F1-score",
    ],
    stack: ["Python", "OpenCV", "XGBoost"],
    github: "https://github.com/harshit-narula20/Lip-Sync-Based-Deep-Fake-Detection-System",
    demo: null,
    accent: "clay",
  },
  {
    title: "MyChatbot",
    subtitle: "Full-stack AI chatbot",
    description:
      "Full-stack AI chatbot with a React frontend and Express backend that securely handles API communication and delivers context-aware responses.",
    features: [
      "Context-aware conversations powered by the OpenAI API",
      "Secure backend API key management",
      "RESTful endpoints for request handling and response delivery",
    ],
    stack: ["React.js", "Node.js", "Express.js", "OpenAI API"],
    github: "https://github.com/dishitasaxenaa/MyChatbot",
    demo: null,
    accent: "teal",
  },
];

export const education = [
  {
    period: "2023 – 2027",
    school: "Jaypee Institute of Information Technology, Noida",
    detail: "B.Tech, Electronics with Computer Science",
    meta: "CGPA: 8.8 / 10",
    extra: "Coursework: DSA, DBMS, Machine Learning, Web Dev, OS, CN, Cloud Computing",
  },
  {
    period: "2023",
    school: "United Public School, Kanpur",
    detail: "Class XII (ISC)",
    meta: "90.2%",
    extra: null,
  },
];

export const achievements = [
  {
    title: "Innovate 3.0 — Finalist",
    date: "Jan 2026",
    description:
      "Built CrediWise, a smart credit-scoring system, as part of the finalist team — React/Tailwind frontend, Node/Express backend, MongoDB models, JWT auth.",
  },
  {
    title: "IEEE WIE Lumina — Semi-finalist",
    date: "Nov 2025",
    description:
      "Built a full LMS covering attendance, classroom allocation, timetable generation, event notifications, and a RAG-based chatbot for student queries.",
  },
  {
    title: "Smart India Hackathon",
    date: "Aug – Dec 2025",
    description:
      "Qualified at college level after proposing and designing an LMS for student and academic management.",
  },
  {
    title: "Campus Engagements",
    date: "Ongoing",
    description:
      "Event Coordinator at Aakriti (Art Society), Member of VamUnique(Dance Society), Student Coordinator at the Training & Placement Cell, IP Committee delegate at MUN.",
  },
];

export const competitiveProgramming = [
  { platform: "LeetCode", rating: "1592", max: "1602" },
  { platform: "Codeforces", rating: "963", max: "1067" },
  { platform: "CodeChef", rating: "1187", max: "1234" },
];
