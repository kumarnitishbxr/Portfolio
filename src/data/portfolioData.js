import {
  FiActivity,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiFeather,
  FiFlag,
  FiGlobe,
  FiLayers,
  FiTarget,
  FiZap
} from "react-icons/fi";

export const profile = {
  name: "Nitish Kumar",
  shortName: "Nitish",
  image:"https://res.cloudinary.com/dkkabokz3/image/upload/v1779448640/WhatsApp_Image_2025-08-08_at_21.20.53_aaw8jt.jpg",
  title: "Building intelligent products with engineering depth and narrative clarity.",
  roles: ["AI Engineer", "Full Stack Developer", "GenAI Enthusiast", "Problem Solver", "Hackathon Builder"],
  email: "kumarnitishbxr07@gmail.com",
  location: "Bhopal, India",
  availability: "Open to internships, full-time roles, and product collaborations",
  resumeUrl: "https://drive.google.com/file/d/1pulLiN3RCWYrKSpNHS47BBPLfWkgDuYe/view?usp=share_link",
  heroBlurb:
    "I design systems, interfaces, and AI experiences that turn curiosity into products people remember.",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/kumarnitishbxr", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nitish-kumar-748580296/", icon: "linkedin" },
    { label: "Instagram", href: "https://instagram.com/", icon: "instagram" }
  ]
};

export const about = {
  intro:
    "I am a builder at the intersection of AI, product design, and full stack engineering. My work is driven by a simple belief: the best software feels both intelligent and deeply human.",
  mission:
    "Create technology that amplifies human potential, especially in learning, productivity, and decision-making.",
  vision:
    "Grow into a product-minded AI engineer who can architect the system, shape the interface, and tell the story behind the experience.",
  philosophy:
    "Learn in public, ship often, document the process, and let every project teach a new layer of craft.",
  quote: "The future belongs to people who can blend technical depth with emotional intelligence.",
  funFacts: [
    "Turns hackathon pressure into creative energy",
    "Likes building polished UIs as much as backend systems",
    "Keeps a running archive of ideas, notes, and experiments",
    "Treats every project like a case study in growth"
  ],
  personality: [
    { title: "Systems Thinker", text: "I zoom out fast, connect moving parts, and design for long-term maintainability.", icon: FiCpu },
    { title: "Curious Learner", text: "I explore new models, tools, and design patterns with a bias toward experimentation.", icon: FiCompass },
    { title: "Builder Mindset", text: "I prefer shipping ambitious prototypes over collecting unfinished ideas.", icon: FiLayers }
  ],
  stats: [
    { label: "Projects Built", value: 18, suffix: "+" },
    { label: "Hackathons", value: 7, suffix: "+" },
    { label: "Certificates", value: 19, suffix: "+" },
    { label: "Hours of Deep Work", value: 1700, suffix: "+" }
  ]
};

export const timeline = [
  {
    year: "2019",
    title: "The Curiosity Phase",
    summary: "Started exploring computers beyond casual use and became obsessed with how software works.",
    detail: "This was the period where fascination turned into direction. Tutorials, experiments, and online communities became the first classroom.",
    tag: "Origin"
  },
  {
    year: "2023",
    title: "First Real Code",
    summary: "Moved from passive learning to writing small working programs and debugging through failure.",
    detail: "The first scripts and web pages were less about perfection and more about learning to persist through broken logic.",
    tag: "Coding"
  },
  {
    year: "2024",
    title: "First Projects",
    summary: "Began building portfolio-worthy products, not just exercises, and started thinking like a product builder.",
    detail: "Features, UI polish, architecture choices, and user value became just as important as syntax.",
    tag: "Builder"
  },
  {
    year: "2025",
    title: "Hackathons & Momentum",
    summary: "Joined competitions, collaborated in teams, and learned to ship under pressure.",
    detail: "Hackathons compressed design, coding, pitching, and problem solving into one loop. That environment shaped speed and confidence.",
    tag: "Competition"
  },
  {
    year: "2026",
    title: "GenAI Shift",
    summary: "Focused heavily on AI-assisted product ideas, LLM workflows, and intelligent interfaces.",
    detail: "This phase expanded from software engineering into orchestration, prompt design, retrieval, and agentic user experiences.",
    tag: "AI"
  },
  {
    year: "Next",
    title: "Designing What’s Ahead",
    summary: "Aiming to build category-defining AI products with strong engineering, storytelling, and product sense.",
    detail: "The long-term goal is to own both the technical system and the narrative experience around it.",
    tag: "Vision"
  }
];

export const education = [
  {
    institution: "IES College of Technology, Bhopal",
    degree: "Bachelor's Degree in Computer Science & Engineering",
    duration: "2023 - 2027",
    grade: ["CGPA 8.01 / 10"," && ", "\n\nSGPA 8.67 / 10"],
    coursework: ["Data Structures", "Operating Systems", "DBMS", "Cloud Computing", "Computer Network"],
    achievements: ["Dean's list style performance", "Technical club participation", "Academic project showcases"]
  },
  {
    institution: "Maharshi Vishwamitra College Buxar",
    degree: "Higher Secondary Education",
    duration: "2021 - 2023",
    grade: "Strong academic foundation",
    coursework: ["Mathematics", "Physics", "Chemistry", "Computer Science"],
    achievements: ["Built early analytical mindset", "Began self-driven technical learning","I scored 73.8% in 12th"]
  },
  {
    institution: "Sri Ram Janki Saraswati Vidya Niketan Buxar",
    degree: "Higher School",
    duration: "2019 - 2021",
    grade: "Strong academic foundation",
    coursework: ["Mathematics", "Science", "Social Science", "Hindi", "English"],
    achievements: ["I scored 83.2% in 10th"]
  }
];

export const skills = [
  { category: "Frontend", icon: FiLayers, items: [{ name: "React", level: 92 }, { name: "Tailwind CSS", level: 90 }, { name: "Framer Motion", level: 86 }] },
  { category: "Backend", icon: FiDatabase, items: [{ name: "Node.js", level: 88 }, { name: "Express", level: 84 }, { name: "REST APIs", level: 87 }] },
  { category: "AI / GenAI", icon: FiZap, items: [{ name: "OpenAI APIs", level: 85 }, { name: "LangChain", level: 82 }, { name: "Prompt Engineering", level: 90 }] },
  { category: "Languages", icon: FiCode, items: [{ name: "JavaScript", level: 92 }, { name: "Python", level: 88 }, { name: "Java", level: 76 }, { name: "C", level: 88 }] }
];

export const projects = [
  {
    slug: "aura-ai-workspace",
    title: "Aura AI Workspace",
    category: "AI Projects",
    headline: "A multimodal productivity space that turns prompts into structured workflows.",
    problem: "Knowledge workers struggle to move from ideas to action across too many disconnected tools.",
    solution: "Designed an AI workspace that combines task planning, contextual memory, summarization, and intelligent recommendations.",
    features: ["Context-aware chat", "Document summarization", "AI action plan generator", "Workflow memory"],
    tech: ["React", "Node.js", "OpenAI", "LangChain", "MongoDB"],
    architecture: "React frontend, Node API layer, vector-backed retrieval flow, and modular agent orchestration.",
    challenge: "Balancing real-time interaction quality with cost and response latency.",
    learning: "Strong AI UX depends as much on trust, structure, and fallback states as model quality.",
    impact: "Reduced friction between brainstorming and execution in early user trials.",
    image: "AI / Product"
  },
  {
  slug: "karigar",
  title: "Karigar",
  category: "Hackathon Projects",
  headline: "A smart platform connecting users with trusted local workers and skilled professionals.",

  problem:
    "People often struggle to find reliable electricians, plumbers, carpenters, and other skilled workers quickly in their local area.",

  solution:
    "Built a service-booking platform that helps users discover, connect, and hire verified local workers through a simple and responsive interface.",

  features: [
    "Worker listing & profiles",
    "Service booking system",
    "Location-based search",
    "Responsive modern UI",
    "Authentication & user management",
    "Real-time service status"
  ],

  tech: [
    "React",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB"
  ],

  architecture:
    "Full-stack MERN architecture with modular frontend components, REST APIs, and cloud-based data management.",

  challenge:
    "Creating a smooth user experience while managing dynamic worker data, authentication, and responsive performance.",

  learning:
    "Learned how to design scalable full-stack applications, optimize frontend responsiveness, and manage real-world service workflows.",

  impact:
    "Simplified the process of finding skilled workers and created a bridge between local service providers and customers.",

  image: "Karigar Platform / Skilled Workers"
},
  {
    slug: "memoir-journey-engine",
    title: "Memoir Journey Engine",
    category: "Web Projects",
    headline: "A storytelling platform that transforms milestones into cinematic timelines.",
    problem: "Most personal websites feel static and fail to communicate the arc behind someone's growth.",
    solution: "Created a narrative-driven portfolio format with biography layers, archival memories, and visual storytelling.",
    features: ["Timeline engine", "Memory wall", "Expandable stories", "Responsive documentary layout"],
    tech: ["React", "GSAP", "Framer Motion", "Three.js"],
    architecture: "Section-based SPA with animation orchestration, reusable content models, and progressive loading.",
    challenge: "Making the interface rich without compromising readability and performance.",
    learning: "Storytelling on the web works best when motion supports meaning rather than distracting from it.",
    impact: "Turned a standard portfolio into a memorable personal brand system.",
    image: "Story / Visual"
  }
];

export const certifications = [
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779507979/92ea2937-577e-4c9e-b0d1-1f2458c2d108_dxqwjv.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779507978/060b2ef0-afec-4d3d-967e-6027c4a64b97_ey9dza.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510917/WhatsApp_Image_2026-05-23_at_10.01.16_1_qdw3uj.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779509716/WhatsApp_Image_2026-05-23_at_09.44.29_1_wnnaoh.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779509717/WhatsApp_Image_2026-05-23_at_09.44.30_ezdzy3.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779509717/WhatsApp_Image_2026-05-23_at_09.44.29_s9opcn.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510003/WhatsApp_Image_2026-05-23_at_09.47.34_tkhlya.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510002/WhatsApp_Image_2026-05-23_at_09.46.55_sdsajf.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510918/WhatsApp_Image_2026-05-23_at_10.01.16_avsn5d.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510919/WhatsApp_Image_2026-05-23_at_10.01.17_1_cxafvb.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510919/WhatsApp_Image_2026-05-23_at_10.01.17_iyo9kg.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510921/WhatsApp_Image_2026-05-23_at_10.01.18_1_hqtg9p.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510923/WhatsApp_Image_2026-05-23_at_10.01.18_2_jhnvec.jpg"
  },
  {
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779510924/WhatsApp_Image_2026-05-23_at_10.01.18_otgct6.jpg"
  },
  // {
  //   title: "SQL and Database Systems",
  //   issuer: "NPTEL",
  //   date: "2024",
  //   skills: ["SQL", "MySQL", "DBMS"],
  //   link: "#",
  //   publicId: "portfolio/certifications/sql-database-systems"
  // },
  // {
  //   title: "Open Source Contribution Bootcamp",
  //   issuer: "GirlScript / Community",
  //   date: "2025",
  //   skills: ["Open Source", "Collaboration", "Git"],
  //   link: "#",
  //   publicId: "portfolio/certifications/open-source-bootcamp"
  // },
  // {
  //   title: "Firebase App Development",
  //   issuer: "Google",
  //   date: "2024",
  //   skills: ["Firebase", "Authentication", "Realtime Data"],
  //   link: "#",
  //   publicId: "portfolio/certifications/firebase-app-development"
  // },
  // {
  //   title: "Problem Solving Certificate",
  //   issuer: "HackerRank",
  //   date: "2025",
  //   skills: ["Problem Solving", "Algorithms", "Coding"],
  //   link: "#",
  //   publicId: "portfolio/certifications/problem-solving-certificate"
  // }
];

export const achievements = [
  { label: "Hackathon Finalist", value: "7x", icon: FiAward },
  { label: "Projects Shipped", value: "18+", icon: FiFlag },
  { label: "Community Impact", value: "200+", icon: FiFeather },
  { label: "Learning Streak", value: "500+ days", icon: FiActivity }
];

export const gallery = [
  {
    title: "Late Night Build Session",
    caption: "Where pressure became focus and ideas became demos.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779448131/WhatsApp_Image_2026-05-22_at_16.37.28_xv1dwp.jpg"
  },
  {
    title: "Team Energy (At NIT Delhi)",
    caption: "Collaborating under a ticking clock during competition season.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779434901/WhatsApp_Image_2025-11-03_at_14.46.02_txmyqi.jpg"
  },
  {
    title: "Campus Milestone",
    caption: "A reminder that growth is built across ordinary days.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779447478/WhatsApp_Image_2026-05-22_at_16.25.34_ikmbur.jpg"
  },
  {
    title: "Demo Moment",
    caption: "The point where technical effort turns into visible confidence.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779447454/WhatsApp_Image_2026-05-22_at_16.25.45_1_vzro10.jpg"
  },
  {
    title: "Notebook Archives",
    caption: "Thoughts, drafts, diagrams, and future product ideas.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779447419/WhatsApp_Image_2026-05-22_at_16.22.25_gc2cf8.jpg"
  },
  {
    title: "First Prototype",
    caption: "Early experiments that shaped the builder mindset.",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779447465/WhatsApp_Image_2026-05-22_at_16.25.45_zmnfjs.jpg"
  },
  {
    title: "College fun",
    caption: "enjoy the movements with friends",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779448098/WhatsApp_Image_2026-05-22_at_16.36.57_l5723y.jpg"
  },
  {
    title: "Conduct Hackathon",
    caption: "mark ordinary role during the hackathon",
    publicId: "https://res.cloudinary.com/dkkabokz3/image/upload/v1779448106/WhatsApp_Image_2026-05-22_at_16.37.06_sdybj2.jpg"
  }
];

export const writings = [
  {
    title: "Designing AI Products People Actually Trust",
    excerpt: "Why intelligent systems need calm UX, transparent structure, and credible failure states.",
    readTime: "6 min read",
    tag: "AI UX"
  },
  {
    title: "What Hackathons Taught Me About Shipping",
    excerpt: "A reflection on prioritization, teamwork, and delivering clarity under time constraints.",
    readTime: "4 min read",
    tag: "Growth"
  },
  {
    title: "From Portfolio to Digital Identity",
    excerpt: "How personal websites can evolve into narrative products instead of project grids.",
    readTime: "7 min read",
    tag: "Brand"
  }
];

export const dashboard = [
  { label: "GitHub Contributions", value: "1,280", icon: FiCode },
  { label: "LeetCode Problems", value: "320", icon: FiTarget },
  { label: "Hackathons Attended", value: "7", icon: FiBriefcase },
  { label: "Certificates Earned", value: "12", icon: FiBookOpen }
];

export const testimonials = [
  {
    name: "Mentor Perspective",
    role: "Technical Mentor",
    quote:
      "Nitish combines implementation speed with unusual care for how the final experience feels to the user."
  },
  {
    name: "Teammate Perspective",
    role: "Hackathon Collaborator",
    quote:
      "He brings structure during chaos. When teams get stuck, he clarifies the problem and gets momentum back."
  },
  {
    name: "Peer Perspective",
    role: "Developer Friend",
    quote:
      "What stands out is the range: design sensitivity, backend thinking, and genuine curiosity about AI systems."
  }
];

export const chatbotPrompts = [
  "Ask about my AI journey",
  "What kind of roles am I targeting?",
  "Which project best represents my strengths?",
  "What drives my work ethic?"
];
