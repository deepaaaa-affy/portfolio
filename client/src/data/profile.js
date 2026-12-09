// Everything about you lives here. Edit this file to update the site's text.

const profile = {
  name: "Deepa Wagle",
  role: "Junior Full Stack Developer",
  roles: ["MERN developer", "Flutter app builder", "IoT tinkerer", "NEC licensed engineer"],
  location: "Kathmandu, Nepal",
  // Set VITE_CONTACT_EMAIL in client/.env (see .env.example).
  email: (import.meta.env && import.meta.env.VITE_CONTACT_EMAIL) || "your-email@example.com",
  phone: "+977 9814126483",
  linkedin: "https://linkedin.com/in/deepa-wagle-a3641534a",
  github: "https://github.com/deepaaaa-affy",
  resume: "/Deepa_Wagle_Resume.pdf",
  openToWork: true,

  intro:
    "I build web and mobile apps that real people use: from a booking platform for a car care business in Australia to a rental app that cuts out brokers in Nepal.",

  about: [
    "I'm an Information Technology engineer (B.E. IT, Pokhara University) and an NEC licensed professional. I enjoy the whole journey of a product: sitting with the client, sketching the idea, building the frontend and backend, and handing over something that works.",
    "Before freelancing full time, I taught Computer Science to Grade 11 and 12 students at Maharshi College. Explaining programming, web technology and databases every day made me a clearer communicator and a calmer problem solver.",
    "Right now I'm looking for a junior full stack role where I can contribute to production-grade products and keep learning from a strong team.",
  ],

  stats: [
    { value: "3+", label: "Projects shipped" },
    { value: "NEC", label: "Licensed engineer" },
    { value: "B.E.", label: "Information Technology" },
  ],

  skills: [
    { group: "Frontend", items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive UI"] },
    { group: "Backend & data", items: ["Node.js", "Express.js", "REST APIs", "PHP", "MongoDB", "MySQL", "Firebase"] },
    { group: "Mobile & cloud", items: ["Flutter", "Dart", "AWS Fundamentals"] },
    { group: "Tools & more", items: ["Git", "GitHub", "Python", "C++", "WordPress"] },
  ],

  experience: [
    {
      title: "Freelance Full Stack Developer",
      org: "Contract · Remote",
      period: "Nov 2025 – Present",
      points: [
        "Deliver end-to-end web solutions for small business clients: requirements, prototyping, development and handover.",
        "Work with clients in feedback rounds so each product meets its business needs.",
      ],
    },
    {
      title: "Computer Science Teacher (Grade 11–12)",
      org: "Maharshi College, Kathmandu",
      period: "Jan 2026 – Nov 2026",
      points: [
        "Taught the NEB Computer Science curriculum: programming, web technology and database management.",
        "Mentored students through lab sessions and programming projects.",
      ],
    },
    {
      title: "B.E. in Information Technology",
      org: "Cosmos College of Management and Technology · Pokhara University",
      period: "2022 – 2026",
      points: ["Projects in IoT, mobile development and full stack web."],
    },
  ],

  certifications: [
    "NEC Licensed Engineer · Nepal Engineering Council",
    "AWS Cloud Quest: Cloud Practitioner",
    "Data Analytics Certificate",
    "WordPress & Web Interface Design Workshop (coreQ)",
  ],

  languages: ["English (fluent)", "Nepali (native)"],
};

export default profile;
