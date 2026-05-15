// All content data for the portfolio

export const personal = {
  name: "Ippili Sai Harsha Vardhan",
  short: "ISHV",
  title: "Full Stack Developer",
  tagline: "Building digital systems that work.",
  email: "saiharshavardhanippili@gmail.com",
  phone: "+91 7661841091",
  linkedin: "https://linkedin.com/in/harsha-ippili",
  location: "Visakhapatnam, India",
  current: "Chronosphere — AI Venture of MVA Burhanpur",
  education: "B.Tech CSE — NSRIT, 8.57 CGPA (2022–2025)",
  stats: "11+ Projects · 3 Companies · 2 Years Experience",
};

export const bio = `Full Stack Developer at Chronosphere (AI Venture of MVA Burhanpur) with hands-on experience delivering production systems across web, mobile, robotics, and AI. I've shipped custom PHP/React SSR architectures, deployed Temi robots in live hospital environments, built multi-agent AI paper writing systems, and automated entire enterprise workflows end-to-end. I don't just learn technologies — I deploy them.`;

export const skills = {
  Languages: ["JavaScript", "Python", "Kotlin", "Java", "PHP"],
  "Frontend/Mobile": ["React.js", "HTML5", "CSS3", "SSR", "Android Studio", "Unity 3D"],
  Backend: ["Node.js", "Flask", "Express.js", "REST APIs"],
  Databases: ["MongoDB", "Firebase", "MySQL"],
  "AI/ML": ["OpenCV", "Ollama LLMs", "RAG Models", "Multi-Agent Systems", "NLP", "face_recognition"],
  "CMS & SEO": ["Strapi", "GPT/LLM SEO Optimization"],
  Robotics: ["Temi SDK", "Autonomous Navigation", "Robot Mapping", "Auto-Docking"],
  Tools: ["Git", "GitHub", "Figma", "Agile/Scrum"],
};

export const experience = [
  {
    id: "01",
    title: "Full Stack Developer",
    company: "Chronosphere — AI Venture of MVA Burhanpur",
    location: "Burhanpur, MP",
    period: "Sep 2025 – Present",
    current: true,
    bullets: [
      "Built All Is Well website: static → dynamic with custom PHP + React SSR hydration architecture",
      "Developed headless CMS with Strapi; implemented GPT/LLM SEO optimization",
      "Deployed Temi robots for hospital, MVA, and Chronosphere with mapping, navigation & auto-docking",
      "Built end-to-end Admission Portal: registration → psychometric test → counsellor scoring → written exam → management dashboard → WhatsApp notification",
    ],
  },
  {
    id: "02",
    title: "App Development Intern",
    company: "Suguna Innovation Institute",
    location: "Coimbatore, TN",
    period: "May 2024 – Oct 2024",
    current: false,
    bullets: [
      "Built multi-role mobile app for teachers, admins & parents",
      "Reduced data retrieval time by 40% via MongoDB + Node.js optimization",
      "Implemented authentication & security layer protecting sensitive student records",
    ],
  },
  {
    id: "03",
    title: "Java Intern",
    company: "Demy Software Solutions",
    location: "Remote",
    period: "Jun 2023 – Jul 2023",
    current: false,
    bullets: [
      "Built Java modules using OOP principles; worked with Collections, exception handling, file I/O",
      "Contributed to internal utilities used by the development team",
    ],
  },
];

export const projects = [
  {
    id: "01",
    featured: true,
    title: "All Is Well — Dynamic Website & CMS",
    tags: ["PHP", "React.js", "SSR", "Strapi", "SEO"],
    description:
      "Migrated static site to dynamic with custom PHP/React hydration for SSR. Built Strapi CMS and implemented GPT-optimized SEO strategy improving organic discoverability.",
  },
  {
    id: "02",
    featured: true,
    title: "Temi Robot Deployments",
    tags: ["Temi SDK", "Kotlin", "Android Studio", "RAG", "CMS"],
    description:
      "Deployed robots across hospital, MVA & Chronosphere. Features: floor mapping, autonomous navigation, directional guidance, auto-docking, custom RAG model for doctor Q&A.",
  },
  {
    id: "03",
    featured: true,
    title: "Admission Portal — Full Intake Automation",
    tags: ["React.js", "Node.js", "MongoDB", "WhatsApp API"],
    description:
      "End-to-end admission system: auto registration → psychometric test → counsellor review → written exam → management dashboard → automated WhatsApp accept/reject to parents.",
  },
  {
    id: "04",
    featured: false,
    title: "Paper Orchestra — Multi-Agent AI Research Writer",
    tags: ["Python", "Ollama LLMs", "Multi-Agent", "LaTeX"],
    description:
      "Parallel agent system that writes full academic papers from a single title. Agents: writer, humanizer, AI detector, paraphraser — all concurrent. Outputs publication-ready LaTeX.",
  },
  {
    id: "05",
    featured: false,
    title: "Visitor Management System",
    tags: ["MERN Stack", "QR Code", "Google Maps API", "WhatsApp API"],
    description:
      "Automated digital ID card generation with embedded map. QR scan triggers Google Maps navigation. WhatsApp auto-notification to host on visitor arrival.",
  },
  {
    id: "06",
    featured: false,
    title: "Payroll Management System",
    tags: ["Node.js", "React.js", "MongoDB"],
    description:
      "Automated payroll engine with sandwich leave logic, split-shift calculations, multi-rate shift configurations, payslip generation & compliance reporting.",
  },
  {
    id: "07",
    featured: false,
    title: "CMS Integration with Strapi",
    tags: ["Strapi", "React.js", "Node.js", "REST API"],
    description:
      "Headless CMS setup integrated with React frontend. Custom content types, roles & permissions enabling non-technical content management.",
  },
  {
    id: "08",
    featured: false,
    title: "Unity 2D Game Development",
    tags: ["Unity", "C#", "Cinemachine", "Physics"],
    description:
      "Delivery Driver (top-down physics game) and Snow Boarder (side-scroller with Sprite Shape, Rigidbody2D, Cinemachine follow). Built during Complete C# Unity course.",
  },
  {
    id: "09",
    featured: false,
    title: "Face Recognition Attendance System",
    tags: ["React.js", "Flask", "OpenCV", "Python"],
    description:
      "Real-time webcam face recognition automating attendance marking. Flask API with image upload, model training & live tracking.",
  },
  {
    id: "10",
    featured: false,
    title: "Intelligent Cloud Search Tool",
    tags: ["Cloud APIs", "NLP", "Python"],
    description:
      "25% improved search ranking accuracy via NLP algorithms. 35% faster response time through indexing and API-driven search techniques.",
  },
  {
    id: "11",
    featured: false,
    title: "School Student Management App",
    tags: ["Android Studio", "Firebase", "Node.js", "Kotlin"],
    description:
      "Attendance tracking, activity monitoring & notifications. 20% faster load time via optimized backend. Multi-role app for teachers, admins and parents.",
  },
];

export const certifications = [
  "Complete C# Unity Game Developer 2D — Udemy (GameDev.tv)",
  "Advanced Distributed Systems",
  "Android App Development",
  "Scientific Python — freeCodeCamp",
  "Cyber Security Workshop",
  "Science Project Certificate",
];

export const hackathons = [
  "Smart India Internal Hackathon — Smart Education Domain",
  "Kavach Internal Hackathon — Spam Alert System",
  "Internal 1-Day Hackathon — Learning App",
  "Hardware Hackathon — Vehicle Safety System",
];

export const marquee = [
  "Full Stack Dev",
  "AI Systems",
  "Robot Developer",
  "PHP · React",
  "Node.js",
  "Kotlin",
  "Temi SDK",
  "RAG Models",
  "Strapi CMS",
  "Multi-Agent AI",
  "Automation",
  "Next.js",
];
