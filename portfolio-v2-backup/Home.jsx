import "./Home.css";

const content = {
  en: {
    eyebrow: "SOFTWARE ENGINEER · FULL STACK · DEVOPS · QA",
    headline: <>Building useful<br /><em>digital experiences.</em></>,
    intro: "I'm Roaa Alswidany — a software engineer focused on building reliable web applications, thoughtful interfaces, and practical solutions from frontend to backend.",
    cta: "Explore my work", cv: "Download CV", scroll: "SCROLL TO EXPLORE",
    aboutLabel: "01 / ABOUT", aboutTitle: "Engineering with curiosity and purpose.",
    aboutText: "I enjoy turning complex requirements into clear, maintainable products. My work spans full-stack development, deployment workflows, and software quality — with a strong focus on learning by building and improving through feedback.",
    stackLabel: "02 / TOOLKIT", stackTitle: "Tools I work with",
    groups: [
      ["Frontend", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux"],
      ["Backend & Data", "Node.js", "Express", "Prisma", "PostgreSQL", "REST APIs", "JWT"],
      ["DevOps & Quality", "Docker", "Linux", "Git", "GitHub Actions", "CI/CD", "API Testing"]
    ],
    workLabel: "03 / SELECTED WORK", workTitle: "Projects built to solve real problems.",
    projects: [
      { n: "01", name: "EduSpark", type: "Learning platform & freelance marketplace", desc: "An integrated learning and certified freelance platform with role-based access, course workflows, assessments, certificates, real-time communication, and file storage.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"], link: "https://github.com/roaaalswidany/EduSpark-WorkSpace.git", action: "View repository", featured: true },
      { n: "02", name: "TaskFlow", type: "Full-stack task management application", desc: "A deployed task management application with JWT authentication, CRUD workflows, PostgreSQL persistence, Docker Compose services, health checks, and GitHub Actions CI.", tags: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"], link: "https://github.com/roaaalswidany/taskflow-api", live: "https://taskflow-frontend-sable-kappa.vercel.app/", action: "View repository", featured: false }
    ],
    expLabel: "04 / EXPERIENCE", expTitle: "Where I've contributed",
    experience: [
      ["2026 — Present", "SharafAI", "Research & Expert Acquisition Team Lead", "Coordinating expert research and outreach, supporting learning initiatives, and helping connect technical talent with educational opportunities."],
      ["2025 — 2026", "Full Stack Development", "Training & Independent Projects", "Developed web applications using React, Next.js, TypeScript, Node.js, and relational databases; practiced deployment, testing, and collaborative workflows."],
      ["2024 — 2025", "Vica", "Frontend Development Trainee", "Hands-on training in responsive interfaces, JavaScript, React, Tailwind CSS, Git, and translating designs into working web pages."]
    ],
    contactLabel: "05 / CONTACT", contactTitle: "Have a project in mind?", contactText: "I'm interested in thoughtful collaborations, junior opportunities, and projects where I can build, learn, and contribute.", email: "Get in touch", footer: "Designed & built by Roaa Alswidany."
  },
  ar: {
    eyebrow: "مهندسة برمجيات · Full Stack · DevOps · QA",
    headline: <>أبني تجارب رقمية<br /><em>مفيدة ومدروسة.</em></>,
    intro: "أنا رؤى السويداني، مهندسة برمجيات أركز على تطوير تطبيقات ويب موثوقة وواجهات مدروسة وحلول عملية تمتد من الواجهة الأمامية إلى الخلفية.",
    cta: "استكشف أعمالي", cv: "تحميل السيرة الذاتية", scroll: "مرّر للاستكشاف",
    aboutLabel: "01 / نبذة", aboutTitle: "هندسة البرمجيات بفضول وهدف.",
    aboutText: "أستمتع بتحويل المتطلبات المعقدة إلى منتجات واضحة وقابلة للصيانة. تشمل مجالات عملي تطوير Full Stack، وسير عمل النشر، وجودة البرمجيات، مع تركيز على التعلم بالتطبيق والتحسين المستمر.",
    stackLabel: "02 / الأدوات", stackTitle: "تقنيات أعمل بها",
    groups: [
      ["الواجهة الأمامية", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux"],
      ["الخلفية والبيانات", "Node.js", "Express", "Prisma", "PostgreSQL", "REST APIs", "JWT"],
      ["DevOps والجودة", "Docker", "Linux", "Git", "GitHub Actions", "CI/CD", "API Testing"]
    ],
    workLabel: "03 / مشاريع مختارة", workTitle: "مشاريع مبنية لحل مشكلات فعلية.",
    projects: [
      { n: "01", name: "EduSpark", type: "منصة تعليمية وسوق للعمل الحر", desc: "منصة متكاملة للتعلم والعمل الحر الموثّق، تتضمن صلاحيات حسب الأدوار، وإدارة الدورات والتقييمات والشهادات، والتواصل الفوري وتخزين الملفات.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"], link: "https://github.com/roaaalswidany/EduSpark-WorkSpace.git", action: "عرض المستودع", featured: true },
      { n: "02", name: "TaskFlow", type: "تطبيق متكامل لإدارة المهام", desc: "تطبيق منشور لإدارة المهام، يتضمن مصادقة JWT وعمليات CRUD وقاعدة PostgreSQL وخدمات Docker Compose وفحوصات الصحة وخط CI عبر GitHub Actions.", tags: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"], link: "https://github.com/roaaalswidany/taskflow-api", live: "https://taskflow-frontend-sable-kappa.vercel.app/", action: "عرض المستودع" }
    ],
    expLabel: "04 / الخبرة", expTitle: "محطات من عملي",
    experience: [
      ["2026 — الآن", "SharafAI", "قائدة فريق البحث واستقطاب الخبراء", "تنسيق البحث عن الخبراء والتواصل معهم، ودعم المبادرات التعليمية وربط المواهب التقنية بالفرص التعليمية."],
      ["2025 — 2026", "تطوير Full Stack", "تدريب ومشاريع مستقلة", "تطوير تطبيقات ويب باستخدام React وNext.js وTypeScript وNode.js وقواعد البيانات العلائقية، مع تطبيق مفاهيم النشر والاختبار والعمل التعاوني."],
      ["2024 — 2025", "Vica", "متدربة تطوير واجهات أمامية", "تدريب عملي على الواجهات المتجاوبة وJavaScript وReact وTailwind CSS وGit وتحويل التصاميم إلى صفحات ويب عملية."]
    ],
    contactLabel: "05 / تواصل", contactTitle: "لديك فكرة مشروع؟",
    contactText: "أرحب بالتعاونات الجادة والفرص المهنية للمستوى Junior والمشاريع التي تتيح لي البناء والتعلم وتقديم قيمة حقيقية.",
    email: "تواصل معي", footer: "تصميم وتطوير رؤى السويداني."
  }
};

export default function Home({ language }) {
  const t = content[language];
  const isAr = language === "ar";
  return (
    <div className="portfolio-page" id="top">
      <section className="hero-section section-shell">
        <div className="hero-grid-mark" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <h1>{t.headline}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">{t.cta}<span>↗</span></a>
            <a className="button button-quiet" href="/cv.pdf" download>{t.cv}<span>↓</span></a>
          </div>
          <p className="scroll-hint">{t.scroll} <span>↓</span></p>
        </div>
        <div className="hero-aside">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-monogram">R<span>.</span></div>
          <div className="hero-aside-caption"><span>BASED IN</span><strong>{isAr ? "سوريا" : "SYRIA"}</strong><span>BUILDING FOR THE WEB</span></div>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </div>
      </section>

      <section className="content-section section-shell" id="about">
        <p className="section-kicker">{t.aboutLabel}</p>
        <div className="about-layout"><h2>{t.aboutTitle}</h2><p className="section-copy">{t.aboutText}</p></div>
      </section>

      <section className="content-section section-shell" id="stack">
        <p className="section-kicker">{t.stackLabel}</p><h2 className="section-heading">{t.stackTitle}</h2>
        <div className="stack-grid">{t.groups.map(([name, ...items]) => <article className="stack-card" key={name}><h3>{name}</h3><div className="tag-list">{items.map(item => <span className="tech-tag" key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="content-section section-shell" id="work">
        <p className="section-kicker">{t.workLabel}</p><h2 className="section-heading">{t.workTitle}</h2>
        <div className="projects-list">{t.projects.map(project => <article className={`project-row ${project.featured ? "project-featured" : ""}`} key={project.n}>
          <div className="project-number">{project.n}</div>
          <div className="project-main"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.desc}</p><div className="tag-list">{project.tags.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
            <div className="project-links"><a href={project.link} target="_blank" rel="noreferrer">{project.action} ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">{isAr ? "التطبيق المباشر" : "Live application"} ↗</a>}</div>
          </div>
          <div className="project-symbol" aria-hidden="true">{project.name === "EduSpark" ? "E/" : "T_"}</div>
        </article>)}</div>
      </section>

      <section className="content-section section-shell" id="experience">
        <p className="section-kicker">{t.expLabel}</p><h2 className="section-heading">{t.expTitle}</h2>
        <div className="experience-list">{t.experience.map(([date, company, role, desc]) => <article className="experience-row" key={company}><p className="experience-date">{date}</p><div><h3>{company}</h3><p className="experience-role">{role}</p><p className="experience-description">{desc}</p></div></article>)}</div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <p className="section-kicker">{t.contactLabel}</p><h2>{t.contactTitle}</h2><p>{t.contactText}</p>
        <a className="button button-primary contact-button" href="mailto:roaaswidany@gmail.com">{t.email} ↗</a>
        <div className="contact-socials"><a href="https://github.com/roaaalswidany" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/%D8%B1%D8%A4%D9%89-%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86%D9%8A-a6174533b" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:roaaswidany@gmail.com">Email ↗</a></div>
      </section>
    </div>
  );
}