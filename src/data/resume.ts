export type ResumeLocale = "en" | "it";

export interface ResumeDataLocalized {
  personal: {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    email: string;
    location: string;
    drivingLicense: string;
    drivingLicenseLabel: string;
    summaryTitle: string;
    status: string;
    avatar: string;
    social: {
      github: string;
      linkedin: string;
      twitter: string;
      instagram: string;
      portfolio: string;
    };
  };
  labels: {
    skillsTitle: string;
    experienceTitle: string;
    educationTitle: string;
    certificationsTitle: string;
    communicationSkillsLabel: string;
    communicationSkillsDesc: string;
    toolsLabel: string;
    frontendLabel: string;
    backendLabel: string;
    animationsLabel: string;
    backToPortfolio: string;
    copyEmail: string;
    copiedEmail: string;
    downloadPdf: string;
    contactForm: string;
    privacyClause: string;
  };
  skills: {
    category: "tools" | "frontend" | "backend" | "animations";
    categoryLabel: string;
    items: {
      name: string;
      label: string;
    }[];
  }[];
  experiences: {
    id: string;
    title: string;
    company: string;
    companyType: string;
    period: string;
    location: string;
    summary: string;
    achievements: string[];
  }[];
  education: {
    id: string;
    institution: string;
    degree: string;
    field: string;
    period: string;
    location: string;
    description: string;
    highlights: string[];
  }[];
  certifications: {
    id: string;
    title: string;
    level: string;
    description: string;
  }[];
}

export type ResumeData = ResumeDataLocalized;

export const resumeDataByLocale: Record<ResumeLocale, ResumeDataLocalized> = {
  en: {
    personal: {
      name: "Leonardo Malannino",
      title: "Full-Stack Developer",
      tagline: "Full-stack developer specializing in TypeScript, Next.js, and AI-assisted workflows.",
      bio: "Full-stack developer building web applications with TypeScript, React, Next.js, and Node.js. I work across the whole stack, from PostgreSQL and Supabase data models to responsive, accessible Tailwind CSS frontends. I use AI agents inside the IDE to speed up prototyping, testing, and shipping.",
      email: "leonardo.malannino@gmail.com",
      location: "Friuli-Venezia-Giulia, Italy",
      drivingLicense: "Category B",
      drivingLicenseLabel: "Driving license",
      summaryTitle: "Professional Summary",
      status: "Available for freelance & collaborative projects",
      avatar: "/assets/me.webp",
      social: {
        github: "https://github.com/malannino-leonardo",
        linkedin: "https://www.linkedin.com/in/leonardo-malannino-0b5160341/",
        twitter: "https://x.com/Cronixey",
        instagram: "https://instagram.com/leonardo.malannino",
        portfolio: "https://malannino-leonardo.vercel.app",
      },
    },
    labels: {
      skillsTitle: "Skills",
      experienceTitle: "Experience",
      educationTitle: "Education",
      certificationsTitle: "Certifications",
      communicationSkillsLabel: "Communication skills",
      communicationSkillsDesc:
        "Communication and teamwork skills built through school projects, freelance client work, and collaborative online projects.",
      toolsLabel: "Tools & Deployment",
      frontendLabel: "Frontend",
      backendLabel: "Backend & Databases",
      animationsLabel: "Animations & 3D",
      backToPortfolio: "Back to Portfolio",
      copyEmail: "Copy Email",
      copiedEmail: "Email Copied!",
      downloadPdf: "Download PDF",
      contactForm: "Contact Form",
      privacyClause:
        "I authorize the processing of my personal data pursuant to D. Lgs. 196/2003 and GDPR (EU 2016/679).",
    },
    skills: [
      {
        category: "tools",
        categoryLabel: "Tools & Deployment",
        items: [
          { name: "github", label: "GitHub" },
          { name: "git", label: "Git" },
          { name: "vscode", label: "VS Code" },
          { name: "antigravity", label: "Antigravity" },
          { name: "claude-code", label: "Claude Code" },
          { name: "copilot", label: "GitHub Copilot" },
          { name: "xampp", label: "XAMPP" },
          { name: "vercel", label: "Vercel" },
          { name: "netlify", label: "Netlify" },
        ],
      },
      {
        category: "frontend",
        categoryLabel: "Frontend",
        items: [
          { name: "html5", label: "HTML" },
          { name: "css3", label: "CSS" },
          { name: "javascript", label: "JavaScript" },
          { name: "react", label: "React" },
          { name: "nextjs", label: "Next.js" },
          { name: "typescript", label: "TypeScript" },
          { name: "tailwindcss", label: "Tailwind CSS" },
        ],
      },
      {
        category: "backend",
        categoryLabel: "Backend & Databases",
        items: [
          { name: "php", label: "PHP" },
          { name: "mysql", label: "MySQL" },
          { name: "postgresql", label: "PostgreSQL" },
          { name: "nodejs", label: "Node.js" },
          { name: "supabase", label: "Supabase" },
          { name: "prisma", label: "Prisma" },
          { name: "apache", label: "Apache" },
        ],
      },
      {
        category: "animations",
        categoryLabel: "Animations & 3D",
        items: [
          { name: "python", label: "Python" },
          { name: "pyopengl", label: "PyOpenGL" },
          { name: "pygame", label: "PyGame" },
          { name: "spline", label: "Spline" },
        ],
      },
    ],
    experiences: [
      {
        id: "hyrise-studios",
        title: "Freelance Full-Stack Developer",
        company: "Hyrise Studios",
        companyType: "Freelancer studio",
        period: "SEP 2025 – PRESENT",
        location: "Friuli-Venezia-Giulia, Italy",
        summary:
          "I build and maintain web applications for clients, with most of my attention on how they look and how they feel to use. I work with AI agents inside the IDE, which speeds up delivery without lowering code quality.",
        achievements: [
          "Built custom web applications with Next.js, React, and TypeScript.",
          "Use AI coding assistants in the IDE to ship features faster.",
          "Turn client requirements into clean, intuitive interfaces that scale.",
          "Connected backend APIs and databases with Supabase, Node.js, and PostgreSQL for real-time features.",
        ],
      },
      {
        id: "ublox-spa",
        title: "IT Support & Networking Intern",
        company: "u-blox S.p.A.",
        companyType: "Corporate IoT & Wireless Semiconductor Leader",
        period: "JUL 2024 – AUG 2024",
        location: "Sgonico (TS), Italy",
        summary:
          "School internship in networking and IT support at a corporate company. I helped configure network devices and maintain the network infrastructure.",
        achievements: [
          "Worked alongside the IT infrastructure team in a high-tech company.",
          "Configured enterprise network hardware and monitored the infrastructure.",
          "Troubleshot hardware, software, and connectivity problems for on-site employees.",
          "Saw how access controls, network protocols and topologies, and basic cybersecurity work in practice.",
        ],
      },
      {
        id: "school-developer",
        title: "Student Developer & Project Collaborator",
        company: "I.S.I.S. “Brignoli-Einaudi-Marconi”",
        companyType: "Technical Institute",
        period: "SEP 2021 – JUN 2026",
        location: "Staranzano (GO), Italy",
        summary:
          "Built responsive, optimized web interfaces and worked with design teams to turn their UI/UX into working code.",
        achievements: [
          "Built web applications with database connectivity, authentication, and responsive design, front to back.",
          "Designed, prototyped, and implemented software in team projects.",
          "Learned programming fundamentals in C++, Python, PHP, and modern JavaScript and TypeScript.",
        ],
      },
    ],
    education: [
      {
        id: "university-of-udine",
        institution: "University of Udine",
        degree: "Bachelor's Degree",
        field: "Computer Science",
        period: "SEP 2026 – PRESENT",
        location: "Udine (UD), Italy",
        description:
          "Studying Computer Science at the University of Udine, with coursework in software development, algorithms, data structures, and emerging technologies.",
        highlights: [
          "Core computer science fundamentals: programming, data structures, and algorithms.",
          "Building problem-solving and critical-thinking skills on a base of software engineering principles.",
          "Studying logic, math, and advanced computer science topics.",
        ],
      },
      {
        id: "isis-bem",
        institution: "I.T.T. Guglielmo Marconi",
        degree: "Technical Diploma",
        field: "Information Technology and Telecommunications",
        period: "SEP 2021 – JUN 2026",
        location: "Staranzano (GO), Italy",
        description:
          "My studies here taught me to build secure, responsive web applications and to work well in project teams.",
        highlights: [
          "Coursework in secure web development, SQL database systems, and object-oriented programming.",
          "Network design, switching and routing protocols, network security, and telecommunications theory.",
          "Group projects, code reviews, and hands-on lab work.",
        ],
      },
    ],
    certifications: [
      {
        id: "cambridge-b2",
        title: "English B2 – Cambridge First Certificate",
        level: "CEFR B2 Upper-Intermediate",
        description:
          "Demonstrates the linguistic competence to communicate fluently and effectively in professional and international technical settings.",
      },
      {
        id: "cisco-ite",
        title: "Cisco ITE – IT Essentials",
        level: "Foundational",
        description:
          "Entry-level certificate that validates the ability to build, secure, and troubleshoot computer hardware, software, and basic networks.",
      },
      {
        id: "cisco-ccna",
        title: "Cisco CCNA – Introduction to Networks",
        level: "Intermediate",
        description:
          "Intermediate-level certification that validates the ability to install, configure, and manage advanced switched and routed networks using industry-standard protocols.",
      },
      {
        id: "icdl-full",
        title: "ICDL – Full Standard",
        level: "International Standard",
        description:
          "A comprehensive, internationally recognized certification that proves the mastery of essential digital skills, ranging from office productivity applications to online security and collaboration.",
      },
    ],
  },
  it: {
    personal: {
      name: "Leonardo Malannino",
      title: "Sviluppatore Full-Stack",
      tagline: "Sviluppatore full-stack specializzato in TypeScript, Next.js e workflow assistiti da AI.",
      bio: "Sviluppatore full-stack, realizzo applicazioni web con TypeScript, React, Next.js e Node.js. Lavoro su tutto lo stack, dai modelli di dati in PostgreSQL e Supabase fino a interfacce Tailwind CSS responsive e accessibili. Uso agenti AI nell'IDE per velocizzare prototipazione, test e rilascio.",
      email: "leonardo.malannino@gmail.com",
      location: "Friuli-Venezia Giulia, Italia",
      drivingLicense: "Patente B",
      drivingLicenseLabel: "Patente di guida",
      summaryTitle: "Profilo Professionale",
      status: "Disponibile per progetti freelance e collaborazioni",
      avatar: "/assets/me.webp",
      social: {
        github: "https://github.com/malannino-leonardo",
        linkedin: "https://www.linkedin.com/in/leonardo-malannino-0b5160341/",
        twitter: "https://x.com/Cronixey",
        instagram: "https://instagram.com/leonardo.malannino",
        portfolio: "https://malannino-leonardo.vercel.app",
      },
    },
    labels: {
      skillsTitle: "Competenze",
      experienceTitle: "Esperienza",
      educationTitle: "Istruzione",
      certificationsTitle: "Certificazioni",
      communicationSkillsLabel: "Competenze comunicative",
      communicationSkillsDesc:
        "Capacità comunicative e di lavoro in team maturate nei progetti scolastici e nei progetti collaborativi online.",
      toolsLabel: "Strumenti & Deployment",
      frontendLabel: "Frontend",
      backendLabel: "Backend & Database",
      animationsLabel: "Animazioni & 3D",
      backToPortfolio: "Torna al Portfolio",
      copyEmail: "Copia Email",
      copiedEmail: "Email Copiata!",
      downloadPdf: "Scarica PDF",
      contactForm: "Modulo di Contatto",
      privacyClause:
        "Autorizzo il trattamento dei miei dati personali ai sensi del Dlgs. 196 del 30 giugno 2003 e dell'art. 13 GDPR (Regolamento UE 2016/679).",
    },
    skills: [
      {
        category: "tools",
        categoryLabel: "Strumenti & Deployment",
        items: [
          { name: "github", label: "GitHub" },
          { name: "git", label: "Git" },
          { name: "vscode", label: "VS Code" },
          { name: "antigravity", label: "Antigravity" },
          { name: "claude-code", label: "Claude Code" },
          { name: "copilot", label: "GitHub Copilot" },
          { name: "xampp", label: "XAMPP" },
          { name: "vercel", label: "Vercel" },
          { name: "netlify", label: "Netlify" },
        ],
      },
      {
        category: "frontend",
        categoryLabel: "Frontend",
        items: [
          { name: "html5", label: "HTML" },
          { name: "css3", label: "CSS" },
          { name: "javascript", label: "JavaScript" },
          { name: "react", label: "React" },
          { name: "nextjs", label: "Next.js" },
          { name: "typescript", label: "TypeScript" },
          { name: "tailwindcss", label: "Tailwind CSS" },
        ],
      },
      {
        category: "backend",
        categoryLabel: "Backend & Database",
        items: [
          { name: "php", label: "PHP" },
          { name: "mysql", label: "MySQL" },
          { name: "postgresql", label: "PostgreSQL" },
          { name: "nodejs", label: "Node.js" },
          { name: "supabase", label: "Supabase" },
          { name: "prisma", label: "Prisma" },
          { name: "apache", label: "Apache" },
        ],
      },
      {
        category: "animations",
        categoryLabel: "Animazioni & 3D",
        items: [
          { name: "python", label: "Python" },
          { name: "pyopengl", label: "PyOpenGL" },
          { name: "pygame", label: "PyGame" },
          { name: "spline", label: "Spline" },
        ],
      },
    ],
    experiences: [
      {
        id: "hyrise-studios",
        title: "Sviluppatore Full-Stack Freelance",
        company: "Hyrise Studios",
        companyType: "Studio Freelance",
        period: "SET 2025 – PRESENTE",
        location: "Friuli-Venezia Giulia, Italia",
        summary:
          "Sviluppo e mantengo applicazioni web per i clienti, curando soprattutto l'aspetto grafico e l'esperienza d'uso. Lavoro con agenti AI nell'IDE, che accelerano la consegna senza abbassare la qualità del codice.",
        achievements: [
          "Progetto e sviluppo siti web moderni, veloci e completamente responsive.",
          "Uso agenti AI nell'IDE per rilasciare funzionalità più in fretta.",
          "Parlo con i clienti per capire le loro esigenze e costruire soluzioni su misura.",
          "Collego database relazionali e API sicure.",
        ],
      },
      {
        id: "ublox-spa",
        title: "Tirocinio IT Support & Networking",
        company: "u-blox S.p.A.",
        companyType: "Azienda Leader nel settore IoT e Semiconduttori Wireless",
        period: "LUG 2024 – AGO 2024",
        location: "Sgonico (TS), Italia",
        summary:
          "Tirocinio scolastico di networking e supporto IT in un'azienda strutturata. Ho aiutato a configurare i dispositivi di rete e a mantenere l'infrastruttura.",
        achievements: [
          "Ho affiancato il reparto IT di un'azienda ad alta tecnologia.",
          "Ho configurato apparati di rete aziendali e monitorato le prestazioni della rete.",
          "Ho visto da vicino cybersecurity, policy di accesso e connettività sicura.",
        ],
      },
      {
        id: "school-developer",
        title: "Sviluppatore Studente & Progetti",
        company: "I.S.I.S. “Brignoli-Einaudi-Marconi”",
        companyType: "Istituto Tecnico",
        period: "SET 2021 – GIU 2026",
        location: "Staranzano (GO), Italia",
        summary:
          "Sviluppo di interfacce web responsive e ottimizzate, con progetti di gruppo a scuola in cui abbiamo risolto problemi concreti.",
        achievements: [
          "Ho sviluppato applicazioni web.",
          "Ho lavorato con database MySQL e PostgreSQL e con architetture client-server.",
          "Ho progettato e realizzato progetti scolastici in team.",
          "Ho imparato C++, HTML, CSS, JavaScript, Python, PHP e MySQL.",
        ],
      },
    ],
    education: [
      {
        id: "university-of-udine",
        institution: "Università di Udine",
        degree: "Laurea Triennale",
        field: "Informatica",
        period: "SET 2026 – PRESENTE",
        location: "Udine (UD), Italia",
        description:
          "Sto seguendo la laurea triennale in Informatica a Udine, dove studio algoritmi, strutture dati, programmazione avanzata, sistemi operativi e intelligenza artificiale.",
        highlights: [
          "Basi teoriche e pratiche di algoritmi, strutture dati e programmazione avanzata.",
          "Sviluppo le capacità analitiche e critiche che servono per affrontare problemi complessi.",
          "Studio logica, matematica e concetti avanzati di informatica.",
        ],
      },
      {
        id: "isis-bem",
        institution: "I.T.T. Guglielmo Marconi",
        degree: "Diploma di Istruzione Tecnica",
        field: "Informatica e Telecomunicazioni",
        period: "SET 2021 – GIU 2026",
        location: "Staranzano (GO), Italia",
        description:
          "Il percorso di studi mi ha insegnato a costruire applicazioni web sicure e responsive e a lavorare bene nei progetti di gruppo.",
        highlights: [
          "Sviluppo web, programmazione orientata agli oggetti, database relazionali e sicurezza informatica.",
          "Progettazione di reti, protocolli di switching e routing Cisco e sistemi di telecomunicazione.",
          "Laboratori pratici e progetti di gruppo.",
        ],
      },
    ],
    certifications: [
      {
        id: "cambridge-b2",
        title: "English B2 – Cambridge First Certificate",
        level: "QCER B2 Intermedio-Superiore",
        description:
          "Certificazione linguistica che attesta la capacità di comunicare fluentemente ed efficacemente in contesti professionali e internazionali.",
      },
      {
        id: "cisco-ite",
        title: "Cisco ITE – IT Essentials",
        level: "Livello Base",
        description:
          "Certificato entry-level che convalida la capacità di assemblare, proteggere e risolvere problemi relativi a hardware, software e reti di base per computer.",
      },
      {
        id: "cisco-ccna",
        title: "Cisco CCNA – Introduction to Networks",
        level: "Livello Intermedio",
        description:
          "Certificazione di livello intermedio che convalida la capacità di installare, configurare e gestire reti avanzate commutate e instradate utilizzando protocolli standard di settore.",
      },
      {
        id: "icdl-full",
        title: "ICDL – Full Standard",
        level: "Standard Internazionale",
        description:
          "Una certificazione completa e riconosciuta a livello internazionale che attesta la padronanza delle competenze digitali essenziali, dalla produttività d'ufficio alla sicurezza online e alla collaborazione.",
      },
    ],
  },
};

// Default export for backward compatibility
export const resumeData = resumeDataByLocale.en;
