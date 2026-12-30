import project1 from "../../assets/image/project1.jpg";
import project2 from "../../assets/image/project2.jpg";
import project3 from "../../assets/image/project3.jpg";
import project4 from "../../assets/image/project4.jpg";
import project5 from "../../assets/image/project5.jpg";
import project6 from "../../assets/image/project6.jpg";
import project7 from "../../assets/image/project7.jpg";
import project8 from "../../assets/image/project8.jpg";

const projects = [
  {
    id: 10,
    slug: "eduspark",
    title: "EduSpark",
    tagline: "Learning & Freelance Marketplace",
    featured: true,
    images: "/projects/eduspark-home.webp",
    description:
      "Full-stack graduation project combining a Learning Management System with a freelance marketplace — role-based access, courses and quizzes, certificate generation, real-time messaging, file uploads, multilingual support, and gamification.",
    longDescription:
      "EduSpark is a full-stack platform that combines a Learning Management System (LMS) with a freelance marketplace, allowing users to learn, earn certificates, offer services, and collaborate through an integrated digital environment. The platform supports student-to-creator progression based on achievement, and provides a complete ecosystem for both learning and freelancing.",
    highlights: [
      "Role-based authentication and authorization",
      "Courses, quizzes, and certificate generation",
      "Student-to-Creator role progression based on achievement",
      "Freelance services and order management",
      "Real-time messaging using Socket.IO",
      "File uploads using MinIO",
      "Multilingual support",
      "Gamification and XP tracking",
    ],
    contribution:
      "Full-stack development, application architecture, authentication, database integration, real-time communication, and feature implementation.",
    framework: ["Next.js", "TypeScript"],
    languages: ["Prisma", "PostgreSQL", "Socket.IO", "MinIO", "JWT"],
    link: "https://edu-spark-work-space.vercel.app/",
    repo: "https://github.com/roaaalswidany/EduSpark-WorkSpace",
    year: "2026",
  },
  {
    id: 11,
    slug: "taskflow",
    title: "TaskFlow",
    tagline: "Task Management Platform",
    featured: true,
    images: "/projects/taskflow-dashboard.webp",
    description:
      "Deployed full-stack task manager with JWT authentication, CRUD workflows, PostgreSQL persistence via Prisma, automated API tests, GitHub Actions CI pipeline, Docker Compose orchestration, and cloud deployment.",
    longDescription:
      "TaskFlow is a task management application designed to help users organize their work, manage tasks, and track progress through an interactive dashboard. The project emphasizes DevOps practices with containerization, CI/CD automation, and cloud deployment.",
    highlights: [
      "User registration and JWT authentication",
      "Secure, user-specific task management",
      "Create, update, delete, and retrieve tasks",
      "Task status management",
      "Dashboard statistics and task filtering",
      "Input validation and error handling",
      "Automated API testing",
      "CI pipeline using GitHub Actions",
      "Docker multi-stage build and Compose orchestration",
      "Cloud deployment with environment configuration",
    ],
    contribution:
      "Designed and implemented the backend API, database integration, authentication, automated tests, CI workflow, containerization, and deployment setup.",
    framework: ["Next.js", "TypeScript", "Node.js"],
    languages: ["Express", "PostgreSQL", "Prisma", "Docker", "GitHub Actions"],
    link: "https://taskflow-frontend-sable-kappa.vercel.app/",
    repo: "https://github.com/roaaalswidany/taskflow-api",
    year: "2026",
  },
  {
    id: 1,
    link: "https://roaaalswidany.github.io/project-1/",
    repo: "https://github.com/roaaalswidany/project-1.git",
    images: project1,
    title: "EduPress",
    languages: ["HTML", "CSS"],
    libraries: ["Bootstrap"],
    description:
      "This website is an online platform for displaying courses in an organized and visually appealing way. It is developed using HTML, CSS, and Bootstrap to ensure a responsive and user-friendly design. The platform offers a seamless experience, allowing users to browse courses, view details, and register easily. It also includes a section for sharing articles and educational content, along with a map feature to help users locate course venues.",
  },
  {
    id: 2,
    link: "#",
    repo: "https://github.com/roaaalswidany/project-5.git",
    images: project2,
    title: "Blog",
    framework: ["React", "React Router"],
    languages: ["HTML", "CSS", "JavaScript"],
    description:
      "A simple blog platform developed using React, HTML, CSS, and JavaScript. It allows users to browse all posts, along with a sign-in and sign-up system. The project features a responsive and user-friendly design, providing a seamless experience for reading and interacting with blog posts.",
  },
  {
    id: 3,
    link: "https://roaaalswidany.github.io/project-2/",
    repo: "https://github.com/roaaalswidany/project-2.git",
    images: project3,
    title: "Demo Site",
    languages: ["HTML", "CSS", "JavaScript"],
    description:
      "An interactive website I'm developing to showcase my front-end programming skills using HTML, CSS, and JavaScript. It features a dynamic interface that allows for changing lighting settings, customizing text colors, and an interactive image gallery that displays images on click.",
  },
  {
    id: 4,
    link: "https://roaaalswidany.github.io/project-3/",
    repo: "https://github.com/roaaalswidany/project-3.git",
    images: project4,
    title: "Cozy",
    languages: ["HTML", "CSS", "JavaScript"],
    description:
      "A responsive shopping interface with product search, cart management, quantity controls, and offers. Features an elegant user interface with smooth animations and a full shopping flow from selection to confirmation.",
  },
  {
    id: 5,
    link: "https://roaaalswidany.github.io/project-4/",
    repo: "https://github.com/roaaalswidany/project-4.git",
    images: project5,
    title: "Manage Posts",
    languages: ["HTML", "CSS", "JavaScript"],
    description:
      "A post management interface supporting create, edit, delete, and automatic saving. Built with HTML, CSS, and JavaScript to combine advanced functionality with a seamless user experience.",
  },
  {
    id: 6,
    link: "https://roaaalswidany.github.io/Dashboard/",
    repo: "https://github.com/roaaalswidany/Dashboard.git",
    images: project6,
    title: "Dashboard",
    framework: ["React", "React Router"],
    languages: ["HTML", "CSS", "JavaScript"],
    description:
      "An administrative platform built with React technologies: secure login/logout, dynamic dashboard, product management with instant updates, and a clean user interface that adapts to different devices.",
  },
  {
    id: 7,
    link: "https://dashboard-typescript-2w6f.vercel.app/",
    repo: "https://github.com/roaaalswidany/dashboard-typescript.git",
    images: project8,
    title: "Dashboard with TypeScript",
    framework: ["React", "React Router"],
    languages: ["Tailwind", "TypeScript"],
    description:
      "E-Commerce Dashboard built with React, TypeScript, and Firebase — admin panel with full CRUD operations, authentication, dark mode, real-time notifications, and chat. Built with Vite and Axios.",
  },
  {
    id: 8,
    link: "https://edu-press-next-js.vercel.app/",
    repo: "https://github.com/roaaalswidany/EduPress-next.js.git",
    images: project7,
    title: "EduPress with Next.js",
    framework: ["Next.js"],
    languages: ["TypeScript", "Tailwind"],
    description:
      "EduPlatform — a Next.js educational platform with centralized Redux state management. Features user authentication, dynamic course catalog, and smart pagination.",
  },
  {
    id: 9,
    link: "https://social-media-brown-omega.vercel.app/",
    repo: "https://github.com/roaaalswidany/social-media.git",
    images: "not found image",
    title: "Social Media API",
    framework: ["Next.js"],
    languages: ["Prisma", "PostgreSQL"],
    description:
      "Social Media API — Next.js backend with JWT authentication, post management, follow system, likes, and image upload. Built with Prisma, TypeScript, and Route Handlers.",
  },
];

export default projects;