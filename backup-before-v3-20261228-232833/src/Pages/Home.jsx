import "./Home.css";

const content = {
  en: {
    eyebrow: "SOFTWARE ENGINEER / FULL STACK / DEVOPS / QA",
    headline: <>I build software<br /><span>with purpose.</span></>,
    intro: "I'm Roaa Alswidany. I turn ideas and requirements into reliable web products — from thoughtful interfaces to backend systems, deployment, and quality.",
    cta: "Explore selected work", cv: "Download CV", scroll: "SCROLL TO EXPLORE",
    panelLabel: "CURRENT FOCUS", panelTitle: "Full-stack engineering", panelText: "Building, testing and shipping practical web applications.", panelFoot: "SYRIA · AVAILABLE FOR OPPORTUNITIES",
    aboutLabel: "01 — PROFILE", aboutTitle: "Curious by nature. Practical by design.", aboutText: "I enjoy understanding how a product works as a whole — not just how it looks. I work across frontend and backend development, and I’m building deeper experience in DevOps practices and software quality. I value clear decisions, maintainable code, and solutions that solve real user problems.",
    stackLabel: "02 — CAPABILITIES", stackTitle: "A practical, growing toolkit",
    groups: [
      ["01", "Frontend", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux"],
      ["02", "Backend & data", "Node.js", "Express", "Prisma", "PostgreSQL", "REST APIs", "JWT"],
      ["03", "Delivery & quality", "Docker", "Linux", "Git", "GitHub Actions", "CI/CD", "API testing"]
    ],
    workLabel: "03 — SELECTED WORK", workTitle: "A closer look at what I've built.",
    projects: [
      { n: "01", name: "EduSpark", type: "LEARNING PLATFORM / FREELANCE MARKETPLACE", desc: "An integrated learning and certified freelance platform. It brings together role-based access, course workflows, assessments, certificates, real-time communication, and file storage in one product.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"], link: "https://github.com/roaaalswidany/EduSpark-WorkSpace.git", live: null, mark: "ES", summary: "LEARN · BUILD · EARN" },
      { n: "02", name: "TaskFlow", type: "FULL-STACK TASK MANAGEMENT", desc: "A deployed task management application with JWT authentication, task workflows, PostgreSQL persistence, Docker Compose services, health checks, and a GitHub Actions CI pipeline.", tags: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"], link: "https://github.com/roaaalswidany/taskflow-api", live: "https://taskflow-frontend-sable-kappa.vercel.app/", mark: "TF", summary: "PLAN · TRACK · SHIP" }
    ],
    expLabel: "04 — EXPERIENCE", expTitle: "Experience & contribution",
    experience: [
      ["2026 — PRESENT", "SharafAI", "Research & Expert Acquisition Team Lead", "Coordinate expert research and outreach, support learning initiatives, and help connect technical talent with educational opportunities."],
      ["2025 — 2026", "Full-stack development", "Training & independent projects", "Built web applications with React, Next.js, TypeScript, Node.js, and relational databases; applied testing, deployment, and collaborative development workflows."],
      ["2024 — 2025", "Vica", "Frontend development trainee", "Hands-on training in responsive interfaces, JavaScript, React, Tailwind CSS, Git, and translating designs into working web pages."]
    ],
    contactLabel: "05 — CONTACT", contactTitle: "Let's build something useful.", contactText: "Open to junior opportunities, meaningful collaborations, and projects where I can contribute, learn, and grow.", email: "Start a conversation", footer: "Designed & developed by Roaa Alswidany."
  },
  ar: {
    eyebrow: "مهندسة برمجيات / FULL STACK / DEVOPS / QA",
    headline: <>أبني برمجيات<br /><span>لها معنى.</span></>,
    intro: "أنا رؤى السويداني. أحوّل الأفكار والمتطلبات إلى منتجات ويب موثوقة؛ من الواجهات المدروسة إلى الأنظمة الخلفية والنشر وضمان الجودة.",
    cta: "استكشف أبرز المشاريع", cv: "تحميل السيرة الذاتية", scroll: "مرّر للاستكشاف",
    panelLabel: "مجال التركيز الحالي", panelTitle: "تطوير Full Stack", panelText: "بناء تطبيقات ويب عملية واختبارها وإطلاقها.", panelFoot: "سوريا · متاحة للفرص المهنية",
    aboutLabel: "01 — نبذة", aboutTitle: "فضول في التفكير. وعملية في التنفيذ.", aboutText: "أهتم بفهم المنتج ككل، وليس بمظهره فقط. أعمل في تطوير الواجهات والخلفية، وأسعى إلى تعميق خبرتي في ممارسات DevOps وجودة البرمجيات. أقدّر القرارات الواضحة والكود القابل للصيانة والحلول التي تعالج مشكلات حقيقية.",
    stackLabel: "02 — المهارات", stackTitle: "مجموعة أدوات عملية ومتطورة",
    groups: [
      ["01", "الواجهة الأمامية", "React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux"],
      ["02", "الخلفية والبيانات", "Node.js", "Express", "Prisma", "PostgreSQL", "REST APIs", "JWT"],
      ["03", "النشر والجودة", "Docker", "Linux", "Git", "GitHub Actions", "CI/CD", "API Testing"]
    ],
    workLabel: "03 — مشاريع مختارة", workTitle: "نظرة أقرب إلى ما بنيته.",
    projects: [
      { n: "01", name: "EduSpark", type: "منصة تعليمية / سوق للعمل الحر", desc: "منصة متكاملة للتعلم والعمل الحر الموثّق، تجمع بين الصلاحيات حسب الأدوار وإدارة الدورات والتقييمات والشهادات والتواصل الفوري وتخزين الملفات.", tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"], link: "https://github.com/roaaalswidany/EduSpark-WorkSpace.git", live: null, mark: "ES", summary: "تعلّم · أنجز · اعمل" },
      { n: "02", name: "TaskFlow", type: "تطبيق متكامل لإدارة المهام", desc: "تطبيق منشور لإدارة المهام، يتضمن مصادقة JWT وقاعدة PostgreSQL وخدمات Docker Compose وفحوصات الصحة وخط CI باستخدام GitHub Actions.", tags: ["Next.js", "Express", "TypeScript", "PostgreSQL", "Docker", "GitHub Actions"], link: "https://github.com/roaaalswidany/taskflow-api", live: "https://taskflow-frontend-sable-kappa.vercel.app/", mark: "TF", summary: "خطّط · تابع · أطلق" }
    ],
    expLabel: "04 — الخبرة", expTitle: "الخبرة والمساهمة",
    experience: [
      ["2026 — الآن", "SharafAI", "قائدة فريق البحث واستقطاب الخبراء", "تنسيق البحث عن الخبراء والتواصل معهم، ودعم المبادرات التعليمية وربط المواهب التقنية بالفرص التعليمية."],
      ["2025 — 2026", "تطوير Full Stack", "تدريب ومشاريع مستقلة", "بناء تطبيقات باستخدام React وNext.js وTypeScript وNode.js وقواعد البيانات العلائقية، وتطبيق الاختبار والنشر وسير العمل التعاوني."],
      ["2024 — 2025", "Vica", "متدربة تطوير واجهات أمامية", "تدريب عملي على الواجهات المتجاوبة وJavaScript وReact وTailwind CSS وGit وتحويل التصاميم إلى صفحات ويب عملية."]
    ],
    contactLabel: "05 — تواصل", contactTitle: "لنبنِ شيئاً مفيداً.", contactText: "منفتحة على الفرص المهنية بمستوى Junior والتعاونات الجادة والمشاريع التي أستطيع أن أساهم فيها وأتعلم وأنمو.", email: "ابدأ محادثة", footer: "تصميم وتطوير رؤى السويداني."
  }
};

export default function Home({ language }) {
  const t = content[language];
  const isAr = language === "ar";
  return (
    <div className="portfolio-page" id="top">
      <section className="hero-section section-shell">
        <div className="hero-copy">
          <p className="eyebrow"><span />{t.eyebrow}</p>
          <h1>{t.headline}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">{t.cta}<span>↗</span></a>
            <a className="button button-secondary" href="/cv.pdf" download>{t.cv}<span>↓</span></a>
          </div>
          <p className="scroll-hint">{t.scroll} <span>↓</span></p>
        </div>
        <aside className="hero-panel">
          <div className="panel-top"><span className="panel-dot" /><span>{t.panelLabel}</span><span className="panel-code">ROAA / 01</span></div>
          <div className="panel-visual"><div className="panel-cross">+</div><div className="panel-orbit" /><div className="panel-core">R<span>.</span></div><span className="panel-coordinate">34°48' N<br />38°59' E</span></div>
          <div className="panel-bottom"><h2>{t.panelTitle}</h2><p>{t.panelText}</p><small>{t.panelFoot}</small></div>
        </aside>
      </section>

      <section className="content-section section-shell" id="about">
        <p className="section-kicker">{t.aboutLabel}</p>
        <div className="about-layout"><h2>{t.aboutTitle}</h2><p className="section-copy">{t.aboutText}</p></div>
      </section>

      <section className="content-section section-shell" id="stack">
        <p className="section-kicker">{t.stackLabel}</p><h2 className="section-heading">{t.stackTitle}</h2>
        <div className="stack-grid">{t.groups.map(([number, name, ...items]) => <article className="stack-card" key={name}><div className="stack-card-top"><span>{number}</span><span> / 03</span></div><h3>{name}</h3><div className="tag-list">{items.map(item => <span className="tech-tag" key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="content-section section-shell" id="work">
        <p className="section-kicker">{t.workLabel}</p><h2 className="section-heading">{t.workTitle}</h2>
        <div className="projects-list">{t.projects.map(project => <article className="project-row" key={project.n}>
          <div className="project-number">{project.n}</div>
          <div className="project-main"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.desc}</p><div className="tag-list">{project.tags.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
            <div className="project-links"><a href={project.link} target="_blank" rel="noreferrer">{isAr ? "عرض المستودع" : "Explore repository"} ↗</a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">{isAr ? "التطبيق المباشر" : "Live application"} ↗</a>}</div>
          </div>
          <div className={`project-art project-art-${project.n}`}><span className="art-grid" /><strong>{project.mark}</strong><small>{project.summary}</small><i>{project.n} / 02</i></div>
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