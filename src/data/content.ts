// All personal content lives here. Fill the empty fields below and they appear on the site automatically.
export type AppId = "about" | "projects" | "experience" | "education" | "contact" | "resume" | "terminal";
export type DocItem = { title: string; caption: string; folder: string; images?: string[] };
export type Project = {
  id: string;
  name: string;
  category: string;
  period: string;
  status?: string;
  summary: string;
  details: string[];
  stack: string[];
  github?: string;
  demo?: string;
};

export const profile = {
  name: "Gabriella Natalya Rumapea",
  headline: "Informatics Graduate | Exploring Artificial Intelligence, Machine Learning, and Software Development",
  tagline: "A little space on the internet that represents me.",
  photo: "/assets/profile.jpg",
  intro: [
    "Hi, I’m Gabriella, a recent Informatics Engineering graduate from Institut Teknologi Sumatera (ITERA). I’m drawn to applied AI, especially retrieval-augmented generation and language models, and I like turning ideas into systems people can actually use.",
    "My thesis evaluated DIMA, a RAG chatbot that helps applicants with ITERA admissions data. Outside class, I supported IT operations at PT Prima Multi Terminal (Pelindo Group) and served in the Internal Department of HMIF ITERA.",
  ],
  interests: ["Retrieval-augmented generation", "Natural language processing", "Machine learning", "LLMOps", "Software development"],
  traits: [
    "Organized: Secretary of the Internal Department at HMIF ITERA in 2025",
    "Careful with data: handled administrative data processing during my IT operations internship",
    "Curious: built and evaluated a RAG chatbot for my thesis",
  ],
  languages: ["Indonesian (native)", "English (professional working)"],
};

export const projects: Project[] = [
  {
    id: "dima",
    name: "DIMA",
    category: "AI chatbot · Final-year thesis",
    period: "Mar–May 2026",
    status: "Featured",
    summary: "A RAG chatbot that helps applicants fill in ITERA’s PMB admissions data (DIM PMB).",
    details: [
      "Built on the Dify framework with GPT-4o mini to answer questions about DIM PMB ITERA.",
      "Evaluated retrieval with IR metrics and answer quality with RAGAS for my thesis, “Evaluasi Chatbot Berbasis RAG Sebagai Asisten Pengisian DIM PMB ITERA Menggunakan IR Metrics dan RAGAS”.",
      "A one-month test reached 672 active users and 2,324 messages.",
    ],
    stack: ["Dify", "GPT-4o mini", "RAG", "RAGAS"],
  },
];

export const experience: {
  role: string;
  org: string;
  period: string;
  kind: string;
  text: string;
  gallery?: DocItem[];
}[] = [
  {
    role: "IT Operations Intern",
    org: "PT Prima Multi Terminal (Pelindo Group), Medan",
    period: "Jul–Aug 2025",
    kind: "Internship",
    text: "Supported IT operations and handled administrative data processing.",
    gallery: [
      {
        title: "Internship at Pelindo Group",
        caption: "Internship activities and workplace moments at PT Prima Multi Terminal, Medan.",
        folder: "/assets/docs/experience/pelindo",
      },
    ],
  },
  {
    role: "Secretary, Internal Department",
    org: "HMIF ITERA",
    period: "2025",
    kind: "Organization",
    text: "Handled the department’s secretarial and administrative work.",
    gallery: [
      {
        title: "HMIF Internal Department 2025",
        caption: "Organizational coordination and secretarial activities at HMIF ITERA.",
        folder: "/assets/docs/experience/hmif-2025",
      },
    ],
  },
  {
    role: "Staff, Internal Department",
    org: "HMIF ITERA",
    period: "2024",
    kind: "Organization",
    text: "Part of the department’s staff team.",
    gallery: [
      {
        title: "HMIF Staff Team 2024",
        caption: "Internal Department student association events and team collaboration.",
        folder: "/assets/docs/experience/hmif-2024",
      },
    ],
  },
];

export const education = {
  school: "Institut Teknologi Sumatera (ITERA)",
  degree: "Bachelor of Informatics Engineering",
  period: "Jul 2022 – Sep 2026",
  gpa: "3.15 / 4.00",
  thesis: "Evaluasi Chatbot Berbasis RAG Sebagai Asisten Pengisian DIM PMB ITERA Menggunakan IR Metrics dan RAGAS",
  skills: ["Python", "SQL", "RAG", "NLP", "Machine Learning", "LLMOps"],
  gallery: [
    {
      title: "Graduation Day at ITERA",
      caption: "Bachelor of Informatics Engineering graduation celebration at Institut Teknologi Sumatera.",
      folder: "/assets/docs/education/graduation",
    },
    {
      title: "Final Thesis Defense",
      caption: "Thesis defense presenting the evaluation of the DIMA RAG admissions chatbot.",
      folder: "/assets/docs/education/thesis-defense",
    },
    {
      title: "Campus & Lab Activities",
      caption: "Academic coursework, lab sessions, and campus life at ITERA.",
      folder: "/assets/docs/education/campus-activities",
    },
  ] satisfies DocItem[],
};

export const contact = { email: "gabriellaaanr@gmail.com", linkedin: "https://www.linkedin.com/in/gabriellarumapea", github: "https://github.com/gabriellarumapea" };
export const cv = {
  href: "/assets/cv-english.pdf",
  versions: [
    { label: "English Version", lang: "EN", href: "/assets/cv-english.pdf", filename: "CV-Gabriella-EN.pdf" },
    { label: "Indonesian Version", lang: "ID", href: "/assets/cv-indonesia.pdf", filename: "CV-Gabriella-ID.pdf" },
  ],
};
