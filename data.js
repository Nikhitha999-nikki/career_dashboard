const DASHBOARD_DATA = {
  profile: {
    name: "Nikhitha Malapula",
    email: "nikhithamalapala@gmail.com",
    phone: "+91-9701118967",
    headline: "B.Tech CSE 2027 (CGPA 8.64) | Java, Spring Boot, Microservices & Angular",
    summary:
      "Final-year Computer Science undergraduate (2024–2027, CGPA 8.64) with a prior Diploma in Computer Engineering (2021–2024, CGPA 8.9). Demonstrates strong backend engineering depth in Java, Spring Boot, Spring Security, OAuth 2.0, Microservices (Eureka, API Gateway), and REST APIs, paired with Angular frontend capability, MySQL/MongoDB, 300+ LeetCode DSA problems, a 5-Star Java rating, and GSSoC open-source collaboration (16+ repos, 140+ commits).",
    tags: [
      "2027 Graduate",
      "Java (5-Star)",
      "Spring Boot & Security",
      "Microservices",
      "Angular",
      "MySQL & MongoDB",
      "300+ LeetCode",
      "GSSoC (140+ commits)",
      "AWS Foundations"
    ],
    seniority: {
      level: "Final-Year Student / Intern / Entry-Level (0–1 yr)",
      graduation: "2027 (B.Tech CSE, Lateral Entry after 3-year Diploma)",
      readiness:
        "Immediately competitive for Winter/Summer 2027 SWE Internships (including PPO tracks), 2027 Graduate Trainee programs, and Fresher / Associate Backend or Java Full-Stack roles (0–1 yr). Roles asking for 2–3+ yrs are realistic stretches only when Java + Spring Boot + Angular directly match.",
      bestCities: "Bengaluru, Hyderabad, Pune, Chennai, Mumbai & Remote India"
    },
    education: [
      {
        title: "B.Tech – Computer Science Engineering",
        org: "RVR & JC College of Engineering, Guntur",
        period: "2024 – 2027 · CGPA: 8.64",
        note: "Clears strict 8.0+ CGPA cutoffs used by product companies like Rubrik and MNC campus/off-campus screens."
      },
      {
        title: "Diploma – Computer Engineering",
        org: "Government Polytechnic for Women, Kadapa",
        period: "2021 – 2024 · CGPA: 8.90",
        note: "5+ years of cumulative formal CS/CE training — a strong academic consistency signal."
      }
    ],
    skillsMatrix: [
      {
        category: "Programming Languages",
        items: ["Java (Core, OOP, Collections)", "Python", "JavaScript"]
      },
      {
        category: "Backend & Architecture",
        items: ["Spring Boot", "Spring MVC", "Spring Security & OAuth 2.0", "REST APIs", "Microservices (Eureka, API Gateway)", "Hibernate (Basics)"]
      },
      {
        category: "Frontend Technologies",
        items: ["Angular", "HTML5", "CSS3", "Responsive UI"]
      },
      {
        category: "Databases",
        items: ["MySQL", "MongoDB"]
      },
      {
        category: "Developer Tools & Cloud",
        items: ["Git & GitHub", "Postman", "IntelliJ IDEA", "VS Code", "Figma", "AWS Cloud Foundations"]
      },
      {
        category: "Core CS Fundamentals",
        items: ["Data Structures & Algorithms (300+ LeetCode)", "OOP", "DBMS", "Exception Handling", "OS", "Computer Networks"]
      }
    ],
    experience: [
      {
        title: "Infosys Springboard – Virtual Internship 6.0",
        period: "December 2025 – January 2026",
        bullets: [
          "Built a Banking Activity Simulation Platform using Java, OOP, and SDLC practices.",
          "Implemented account management and transaction processing workflows with Git/GitHub version control."
        ]
      },
      {
        title: "Open Source Contributor – GirlScript Summer of Code (GSSoC)",
        period: "July 2025 – November 2025",
        bullets: [
          "Contributed to 16+ open-source repositories via 6 pull requests, bug fixes, docs, and features.",
          "Delivered 140+ commits collaborating with mentors through code reviews and Git workflows."
        ]
      },
      {
        title: "Notable Training & Simulations",
        period: "2025 – October 2026",
        bullets: [
          "Completed Wipro TalentNext Java Full Stack course (July–October 2026).",
          "Completed Walmart Global Tech Advanced Software Engineering Job Simulation (DSA, Architecture, RDBMS, Data Munging).",
          "AWS Cloud Computing & Cloud Solution Architecture foundational training."
        ]
      }
    ],
    projects: [
      {
        title: "Banking Simulator Application",
        period: "Java · Spring Boot · Spring Security · OAuth 2.0 · MySQL",
        bullets: [
          "Secure REST APIs for account management, deposits, withdrawals, and transactions.",
          "Full auth lifecycle: registration/login, OAuth 2.0, email verification, BCrypt hashing, token-based forgot password.",
          "Strong FinTech / RegTech / Identity domain relevance for banks, payment companies, and SaaS platforms."
        ]
      },
      {
        title: "Microservices Quiz Application",
        period: "Spring Boot · Eureka Server · API Gateway · REST",
        bullets: [
          "Distributed architecture using service discovery (Eureka), centralized routing (API Gateway), and layered design.",
          "Measurable engineering metric: optimized API routing and request handling to reduce latency by 25%."
        ]
      }
    ],
    strengths: [
      "Rarely strong auth/security portfolio for a student: OAuth 2.0, BCrypt, token-based resets, Spring Security, and API Gateway routing.",
      "Quantified backend performance result (25% latency reduction) — directly differentiates you in backend/microservices screens.",
      "Verified DSA & Core Java rigor: 300+ LeetCode problems + 5-Star Java rating + Walmart & Wipro TalentNext completions.",
      "Strong collaboration proof: 16+ OSS repos, 6 PRs, and 140+ commits during GSSoC.",
      "Consistent high academic record (8.64 B.Tech + 8.90 Diploma) qualifying for strict 8.0+ CGPA filters.",
      "Directly relevant FinTech/Banking project domain plus both SQL (MySQL) and NoSQL (MongoDB) exposure."
    ],
    gaps: [
      "Automated testing missing: Add JUnit 5 & Mockito unit/integration tests to both GitHub projects and state coverage.",
      "Containers & CI/CD gap: Dockerize both Spring Boot apps and add a simple GitHub Actions CI pipeline (builds, tests, lints).",
      "ORM depth: Upgrade 'Hibernate (Basics)' to hands-on Spring Data JPA, transactions, indexing, and PostgreSQL.",
      "Production & observability gaps: Deploy at least one project live (Render/Railway/AWS EC2/RDS) and add Swagger/OpenAPI + Actuator metrics.",
      "Frontend depth for Angular roles: Explicitly add TypeScript, RxJS, and state management if targeting full-stack roles.",
      "ATS hygiene: Display full readable GitHub/LinkedIn URLs (not just hyperlinked anchor text) and mention Maven/Gradle & Java 17+ explicitly."
    ]
  },

  recommendedRoles: [
    {
      rank: 1,
      title: "SWE Intern (2027 Batch)",
      roleType: "SWE Intern",
      fit: "95%",
      desc: "Winter/Summer 2027 internships at product companies (Rubrik, Zycus, Enterpret) with high PPO conversion potential."
    },
    {
      rank: 2,
      title: "Java / Spring Boot Backend Engineer",
      roleType: "Backend Java",
      fit: "92%",
      desc: "Your strongest direct match: Core Java, Spring Boot, REST APIs, Spring Security, Microservices, and MySQL."
    },
    {
      rank: 3,
      title: "Associate SDE / Graduate Engineer",
      roleType: "Associate SDE",
      fit: "90%",
      desc: "0–1 yr product/SaaS roles (Hevo Data, NielsenIQ, AiPrise) valuing strong DSA, OOP, APIs, and internships."
    },
    {
      rank: 4,
      title: "Java Full-Stack (Spring + Angular)",
      roleType: "Full-Stack",
      fit: "84%",
      desc: "Leverages both Spring Boot backend and Wipro TalentNext + Angular frontend experience across GCCs & MNCs."
    },
    {
      rank: 5,
      title: "API / Systems / Cloud Dev Engineer",
      roleType: "Cloud / Systems",
      fit: "76%",
      desc: "Roles like Amazon SysDE, Oracle OCI, or Secfix backend pipelines leveraging Java/Python, AWS foundations, and REST."
    }
  ],

  jobs: [
    {
      id: "rubrik-winter-intern",
      priorityRank: 1,
      title: "Software Engineer (CPD) - Winter Intern",
      company: "Rubrik",
      location: "Bengaluru",
      workMode: "Onsite",
      experience: "Internship (2027 Batch)",
      expBucket: "Internship",
      roleType: "SWE Intern",
      category: "Apply First",
      fitScore: 96,
      posted: "2026-12-18",
      source: "Greenhouse (Rubrik)",
      applyUrl: "https://www.rubrik.com/company/careers/departments/job.8166537?gh_jid=8166537",
      summary:
        "Onsite Winter Internship (Jan–May 2027) on Rubrik's Continuous Product Development team. You will identify and resolve software stack bottlenecks end-to-end across established cloud security and data resilience products.",
      whyMatch:
        "Exact eligibility hit: 2027 graduate in a circuital branch (B.Tech CSE), CGPA 8.64 clears the 8.0+ cutoff, proficient in Java and Python, strong OOP/DSA (300+ LeetCode), and proven debugging via GSSoC.",
      missingSkills:
        "No explicit production internship at a SaaS product company yet; onsite availability in Bengaluru from Jan–May 2027 must be confirmed with college NOC.",
      resumeImprovements: {
        keywords: ["Java", "Python", "Object-Oriented Programming", "Debugging & Root-Cause Analysis", "Distributed Systems", "Testing", "CGPA 8.64 / 10 (2027 Batch)"],
        emphasize: [
          "Put 'B.Tech CSE (2027 Graduate) · CGPA: 8.64' prominently at the top of the Education section for instant cutoff verification.",
          "Lead project bullets with your 25% latency reduction (matches 'solve bottlenecks within our software stack').",
          "Highlight GSSoC 140+ commits & 6 PRs as evidence of owning real codebases independently."
        ]
      }
    },
    {
      id: "zycus-intern-2027",
      priorityRank: 2,
      title: "Software Intern – 2027 Graduates",
      company: "Zycus",
      location: "Mumbai",
      workMode: "Onsite / Hybrid",
      experience: "Internship (2027 Batch)",
      expBucket: "Internship",
      roleType: "SWE Intern",
      category: "Apply First",
      fitScore: 94,
      posted: "2026-12-01",
      source: "SenseHQ (Zycus)",
      applyUrl: "https://zycus.sensehq.com/careers/jobs/57687",
      summary:
        "Structured 2027-batch software internship (Req SOF06063) working on enterprise backend platforms with Java, Spring Boot, REST APIs, microservices, and SQL, alongside AI-assisted engineering workflows.",
      whyMatch:
        "100% alignment across target batch (2027 B.Tech CSE), core stack (Java, Spring Boot, REST APIs, Microservices, SQL), and strong DSA fundamentals (300+ LeetCode + 5-Star Java).",
      missingSkills:
        "Explicit mention of AI-assisted coding tools (Copilot, Cursor, Claude/Gemini) and enterprise agentic AI/LLM workflow exposure.",
      resumeImprovements: {
        keywords: ["Java", "Spring Boot", "REST APIs", "Microservices", "SQL / MySQL", "AI-Assisted Development (Cursor / Copilot)", "SOF06063"],
        emphasize: [
          "Feature both Spring Boot projects above certifications with clear tech stack tags right next to each title.",
          "Add a concise line on how you use AI coding assistants responsibly for debugging, test generation, or refactoring.",
          "Include full readable GitHub repository URLs and mention Maven/Gradle build tools."
        ]
      }
    },
    {
      id: "hevo-associate-sde",
      priorityRank: 3,
      title: "Associate SDE",
      company: "Hevo Data",
      location: "Bengaluru",
      workMode: "Onsite / Hybrid",
      experience: "Fresher (0 yrs)",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Associate SDE",
      category: "Apply First",
      fitScore: 93,
      posted: "2026-12-10",
      source: "Lever (Hevo Data)",
      applyUrl: "https://jobs.lever.co/hevodata/4eccaf98-ba19-42ea-b040-e0976d4dadfe",
      summary:
        "Build autonomous SaaS data connectors, REST API components, and AI-assisted internal tools for Hevo's Series B ($42M) data infrastructure platform serving DoorDash, Shopify, and Pinterest.",
      whyMatch:
        "Specifically welcomes freshers with software dev internships. Matches Java/Python, REST APIs, JSON handling, OOP design principles, and strong DSA/analytical problem-solving.",
      missingSkills:
        "Data pipeline / ETL connector exposure, concurrency basics, and TypeScript (optional alternative to Java/Python).",
      resumeImprovements: {
        keywords: ["Java", "Python", "REST APIs", "JSON", "Data Integrations", "OOP Design Principles", "Unit Testing", "Concurrency"],
        emphasize: [
          "Reframe the Banking Simulator's third-party OAuth 2.0 + email verification flows as 'API integration & token-based auth'.",
          "Quantify error handling, validation, and modular service communication in your Microservices Quiz app.",
          "Highlight your Walmart Global Tech simulation ('Data Munging' & 'Relational Database Design') to signal data-tooling fit."
        ]
      }
    },
    {
      id: "hevo-sde1",
      priorityRank: 4,
      title: "SDE I",
      company: "Hevo Data",
      location: "Bengaluru",
      workMode: "Onsite / Hybrid",
      experience: "0–1 yrs",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Backend Java",
      category: "Apply First",
      fitScore: 91,
      posted: "2026-12-10",
      source: "Lever (Hevo Data)",
      applyUrl: "https://jobs.lever.co/hevodata/6cbbe304-e065-4711-bf3e-756795d2bc2a",
      summary:
        "Entry-level SDE I role focused on implementing SaaS connectors, building clean REST API components, testing, debugging, and optimizing data pipeline efficiency under senior mentorship.",
      whyMatch:
        "Explicitly targets 0–1 yrs with Java/Python, OOP, REST APIs, and B.Tech CSE. Your Infosys Springboard internship + GSSoC + 2 backend apps hit every core requirement.",
      missingSkills:
        "No prior data-pipeline/ETL production role yet; concurrency & multithreading depth should be emphasized during prep.",
      resumeImprovements: {
        keywords: ["0–1 Years Equivalent Experience", "Java Collections & Multithreading", "REST API Integration", "Debugging & Optimization", "SDLC"],
        emphasize: [
          "Bundle Infosys Springboard + GSSoC clearly under Experience with measurable outputs (140+ commits, 6 merged PRs, 25% latency drop).",
          "Add Java 8+/17 features (Streams, Lambdas, CompletableFuture) if you have used them in projects.",
          "Prepare one connector-style REST client example in Java or Python showing pagination, retries, and rate-limit handling."
        ]
      }
    },
    {
      id: "niq-ase-java",
      priorityRank: 5,
      title: "Associate Software Engineer (Java, Spring Boot, AKS, Cloud)",
      company: "NielsenIQ",
      location: "Pune",
      workMode: "Hybrid",
      experience: "Entry / Associate",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Backend Java",
      category: "Apply First",
      fitScore: 88,
      posted: "2026-12-03",
      source: "SmartRecruiters (NIQ)",
      applyUrl: "https://jobs.smartrecruiters.com/NielsenIQ/744000165021209-associate-software-engineer-java-spring-boot-devops-aks-cloud-",
      summary:
        "Develop and maintain cloud-native Java/Spring Boot applications, RESTful APIs, and Azure/AKS services while troubleshooting and supporting CI/CD pipelines.",
      whyMatch:
        "Title explicitly calls for Associate Software Engineer with Java 8+, Spring Boot, Spring Framework, RESTful APIs, SQL, and Git — all central strengths on your resume.",
      missingSkills:
        "Azure / AKS (Kubernetes), Docker, PostgreSQL, and CI/CD (Azure DevOps / Jenkins / GitHub Actions). Your cloud training is AWS-focused rather than Azure.",
      resumeImprovements: {
        keywords: ["Java 8+", "Spring Boot", "Spring Framework", "RESTful APIs", "SQL", "GitHub Actions", "Docker", "Cloud-Native Architecture"],
        emphasize: [
          "Spend 1 weekend adding a Dockerfile + GitHub Actions CI workflow to your Banking Simulator repo so you legitimately list Docker & CI/CD.",
          "Explicitly mention 'Java 8+ (Streams, Lambdas)' under Programming Skills.",
          "Connect your AWS Cloud Solution Architecture coursework to transferable cloud concepts (containers, networking, IAM, storage)."
        ]
      }
    },
    {
      id: "enterpret-backend-intern",
      priorityRank: 6,
      title: "[Backend, Onsite] Software Engineering Intern",
      company: "Enterpret",
      location: "Bengaluru",
      workMode: "Onsite",
      experience: "Internship (+ PPO)",
      expBucket: "Internship",
      roleType: "SWE Intern",
      category: "Apply First",
      fitScore: 87,
      posted: "2026-10-07",
      source: "Greenhouse (Enterpret)",
      applyUrl: "https://job-boards.greenhouse.io/enterpret/jobs/7847134003",
      summary:
        "High-ownership onsite backend internship building serverless AWS services, real-time analytics pipelines, and AI-native customer intelligence features used by Canva, Notion, and Wispr Flow.",
      whyMatch:
        "Explicitly values open-source contributions (GSSoC: 16+ repos, 140+ commits!) and backend/cloud project experience plus AWS foundational training. Includes a PPO pathway.",
      missingSkills:
        "JD prefers 'Tier 1 college' students and production serverless/AWS Lambda + AI integration exposure — your OSS record and projects must stand out to pass screening.",
      resumeImprovements: {
        keywords: ["Open Source Contributor", "Backend Architecture", "AWS Serverless", "API Routing & Latency", "System Design", "High Ownership"],
        emphasize: [
          "Put GSSoC Open Source Contributor at the very top of Experience (or call out PR links in a tight 1-line highlight) since Enterpret specifically looks for OSS builders.",
          "Add concrete architecture notes (service discovery, API gateway, stateless auth) to show system design maturity.",
          "Highlight your AWS Cloud Architecture hands-on tasks clearly under Projects or Skills."
        ]
      }
    },
    {
      id: "aiprise-swe1",
      priorityRank: 7,
      title: "Software Engineer I (Bangalore, India)",
      company: "AiPrise",
      location: "Bengaluru",
      workMode: "Onsite",
      experience: "0–2 yrs",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Backend Java",
      category: "Apply First",
      fitScore: 85,
      posted: "2026-08-24",
      source: "Ashby (AiPrise)",
      applyUrl: "https://jobs.ashbyhq.com/aiprise/3763c791-a387-4078-9ca4-00cbfbf9b1a6",
      summary:
        "YC-backed fintech compliance orchestration platform hiring SWE I to build end-to-end backend APIs, microservices, data pipelines, and integrations across 80+ identity/KYC/AML vendors.",
      whyMatch:
        "0–2 yrs bar explicitly lists Java/Python, REST APIs, microservices, MySQL/data modeling, and Git — plus your Banking Simulator (OAuth 2.0, verification, transactions) is a direct FinTech/identity domain match!",
      missingSkills:
        "Docker, CI/CD, Kafka/RabbitMQ/SQS, and production monitoring/observability (all listed as core or nice-to-have). Also note 2027 full-time start timing.",
      resumeImprovements: {
        keywords: ["FinTech / Compliance Domain", "REST APIs", "Microservices", "MySQL Data Modeling", "OAuth 2.0 & Verification", "Third-Party Integrations", "MongoDB"],
        emphasize: [
          "Rename/sub-tag Banking Simulator to highlight 'FinTech Transaction & Identity Verification Platform' — huge domain resonance for AiPrise.",
          "List both MySQL (relational schema modeling) and MongoDB (NoSQL bonus in JD!) explicitly in project bullets.",
          "Include mention of input validation, exception handling, and failure-safe token workflows."
        ]
      }
    },
    {
      id: "secfix-backend-gtm",
      priorityRank: 8,
      title: "Backend Engineer – GTM Engineering (Fresh grad, India)",
      company: "Secfix",
      location: "Remote – India",
      workMode: "Remote",
      experience: "Fresh Grad (0–1 yr)",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Cloud / Systems",
      category: "Apply First",
      fitScore: 84,
      posted: "2026-11-06",
      source: "Ashby (Secfix)",
      applyUrl: "https://jobs.ashbyhq.com/secfix/583140f4-b26c-47b4-a9be-c7a88dc3c0f5",
      summary:
        "100% remote fresh-grad role ($20k–$32k/yr + equity, 4h CET overlap) building Python/SQL backend data pipelines, REST/webhook integrations, scoring logic, and internal AI workflows.",
      whyMatch:
        "Explicitly targets Indian fresh graduates! Uses Python, SQL, REST APIs, webhooks, and data modeling — and pays above-market remote compensation.",
      missingSkills:
        "Primary language is Python (not Java), plus ETL/CRM APIs, webhooks, scheduled jobs, and AI-agent workflow building. Must apply ONLY via form (no LinkedIn DM!).",
      resumeImprovements: {
        keywords: ["Python", "SQL / Data Modeling", "REST APIs & Webhooks", "Data Pipelines", "Automation", "Monitoring & Error Handling"],
        emphasize: [
          "Create a Python-leaning variant of your resume putting Python beside Java and highlighting API/database modeling first.",
          "Highlight Walmart's 'Data Munging & Relational Database Design' simulation directly inside Skills/Projects context.",
          "Showcase strong written English clarity — critical for a 100% remote European startup."
        ]
      }
    },
    {
      id: "superapp-fullstack-early",
      priorityRank: 9,
      title: "Software Engineer, Full-Stack (Early Careers)",
      company: "SuperApp",
      location: "Bengaluru",
      workMode: "Hybrid",
      experience: "0–2 yrs (Early Careers)",
      expBucket: "0–2 yrs",
      roleType: "Full-Stack",
      category: "Apply First",
      fitScore: 82,
      posted: "2026-10-01",
      source: "Greenhouse (SuperApp)",
      applyUrl: "https://job-boards.greenhouse.io/superapp/jobs/8829824002",
      summary:
        "Build end-to-end AI Hub web experiences, REST APIs, backend workflows, and human-review interfaces for enterprise intelligent document processing and multi-model AI collaboration.",
      whyMatch:
        "Early-careers track explicitly preferring post-May 2024 grads with CS fundamentals, Python, REST APIs, data modeling, and full-stack curiosity. Explicitly encourages women engineers to apply even at ~60% match!",
      missingSkills:
        "React/Go experience (you have Angular + Java/Python) and production AI-workflow orchestration experience.",
      resumeImprovements: {
        keywords: ["Full-Stack Development", "REST APIs", "Python", "Data Modeling", "Frontend UI", "AI-Assisted Development", "Ownership"],
        emphasize: [
          "Highlight the Wipro TalentNext Java Full Stack completion (July–Oct 2026) and your Angular/HTML/CSS skills clearly.",
          "Emphasize API design, clean layered architecture, and 25% latency improvement to demonstrate production instincts.",
          "Add a live link or screenshots/README architecture diagram for at least one full-stack app."
        ]
      }
    },
    {
      id: "superapp-backend-early",
      priorityRank: 10,
      title: "Software Engineer, Backend (Early Careers)",
      company: "SuperApp",
      location: "Bengaluru",
      workMode: "Hybrid",
      experience: "1–2 yrs (Early Careers)",
      expBucket: "0–2 yrs",
      roleType: "Backend Java",
      category: "Good Match",
      fitScore: 80,
      posted: "2026-10-01",
      source: "Greenhouse (SuperApp)",
      applyUrl: "https://job-boards.greenhouse.io/superapp/jobs/8859685002",
      summary:
        "Own core backend capabilities across authentication/authorization, workflow & job orchestration, database-backed services, APIs, and reliability for SuperApp's AI Hub.",
      whyMatch:
        "Direct overlap with your Banking Simulator's auth & authorization domain (OAuth 2.0, BCrypt, token workflows), database-backed APIs (MySQL/MongoDB), and microservices architecture.",
      missingSkills:
        "Go, gRPC, Kafka/RabbitMQ, Redis, and 1–2 yrs formal production experience (strong stretch on stack depth, though Early Careers explicitly encourages applying!).",
      resumeImprovements: {
        keywords: ["Authentication & Authorization", "OAuth 2.0", "Microservices", "SQL & NoSQL (MySQL, MongoDB)", "API Security", "Observability"],
        emphasize: [
          "Move your Authentication & Authorization bullets (OAuth 2.0, BCrypt, email verification, secure forgot-password token) to the very top of Projects.",
          "Explicitly pair MySQL (RDBMS) and MongoDB (NoSQL) under Database Design to align with their relational/non-relational bar.",
          "Mention structured exception handling and input validation as evidence of enterprise reliability."
        ]
      }
    },
    {
      id: "oracle-cgis-java-angular",
      priorityRank: 11,
      title: "Core Infrastructure Engineer 2 (Java & Angular)",
      company: "Oracle",
      location: "Bengaluru",
      workMode: "Hybrid / Onsite",
      experience: "1+ yrs",
      expBucket: "1–3 yrs",
      roleType: "Full-Stack",
      category: "Good Match",
      fitScore: 79,
      posted: "2026-12-18",
      source: "Oracle Careers",
      applyUrl: "https://careers.oracle.com/en/sites/jobsearch/job/354715",
      summary:
        "Early-career full-stack/backend role in OCI's Cloud Guard Instance Security (CGIS) team building Java REST services, Angular/React interfaces, SQL persistence, and automated tests.",
      whyMatch:
        "JD explicitly calls this 'suited to an early-career engineer with solid Java programming skills' using Java + Angular + REST APIs + SQL + distributed systems — nearly a 1:1 stack match!",
      missingSkills:
        "Asks for 1+ yrs experience and automated unit/integration testing; security-domain cloud tooling (OCI) is learned on the job."
    },
    {
      id: "secfix-gtm-freshgrad",
      priorityRank: 12,
      title: "GTM Engineer (Fresh grad, India)",
      company: "Secfix",
      location: "Remote – India",
      workMode: "Remote",
      experience: "Fresh Grad (0–1 yr)",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Cloud / Systems",
      category: "Good Match",
      fitScore: 78,
      posted: "2026-11-06",
      source: "Ashby (Secfix)",
      applyUrl: "https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf",
      summary:
        "Remote fresh-grad role ($20k–$32k/yr) building central CRM data layers, signal-based routing, REST/webhook integrations, and AI automation pipelines for a fast-growing European SaaS team.",
      whyMatch:
        "Explicitly open to fresh graduates in India with Python, SQL, REST APIs, and strong debugging/documentation habits.",
      missingSkills:
        "Python-first pipeline work, GTM/CRM automation concepts, and webhook scheduling. Note: apply strictly via Ashby form; do NOT DM on LinkedIn."
    },
    {
      id: "aiprise-swe1-fe",
      priorityRank: 13,
      title: "Software Engineer I, Frontend (Bangalore, India)",
      company: "AiPrise",
      location: "Bengaluru",
      workMode: "Onsite",
      experience: "0–2 yrs",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Full-Stack",
      category: "Good Match",
      fitScore: 77,
      posted: "2026-11-11",
      source: "Ashby (AiPrise)",
      applyUrl: "https://jobs.ashbyhq.com/aiprise/4994f7fc-b974-420f-9823-32d6c493f5c2",
      summary:
        "Own AiPrise's user-facing KYC/KYB onboarding web flows, responsive mobile-first UI, camera/document capture, and embeddable SDKs alongside occasional Python backend work.",
      whyMatch:
        "0–2 yr experience bar matches JavaScript, HTML, CSS, responsive UI, Figma familiarity, solid DSA, and Python nice-to-have.",
      missingSkills:
        "Strong React + TypeScript production experience and mobile browser/SDK handling (your frontend background is Angular)."
    },
    {
      id: "amazon-sysde-10634022",
      priorityRank: 14,
      title: "System Development Engineer, Amazon Global Logistics",
      company: "Amazon",
      location: "Hyderabad",
      workMode: "Onsite",
      experience: "0–2 yrs (B.Tech + Modern Lang)",
      expBucket: "Fresher / 0–1 yr",
      roleType: "Cloud / Systems",
      category: "Good Match",
      fitScore: 76,
      posted: "2026-12-21",
      source: "Amazon Jobs",
      applyUrl: "https://www.amazon.jobs/en/jobs/10634022/system-development-engineer-amazon-global-logistics",
      summary:
        "Build automation frameworks, CI/CD pipelines, monitoring dashboards, and resilient operational systems for Amazon Global Logistics' newly formed engineering excellence org.",
      whyMatch:
        "No fixed minimum years in basic qualifications — accepts Java or Python, CS degree, AWS foundational knowledge, and strong analytical/RCA skills. Freshly posted Dec 21, 2026.",
      missingSkills:
        "Hands-on Linux/Unix administration, CI/CD pipeline tooling, and production observability/dashboards."
    },
    {
      id: "amazon-sysde-10634021",
      priorityRank: 15,
      title: "System Development Engineer, AGL (Automation & AWS)",
      company: "Amazon",
      location: "Hyderabad",
      workMode: "Onsite",
      experience: "Early / 0–2 yrs",
      expBucket: "0–2 yrs",
      roleType: "Cloud / Systems",
      category: "Good Match",
      fitScore: 75,
      posted: "2026-12-21",
      source: "Amazon Jobs",
      applyUrl: "https://www.amazon.jobs/en/jobs/10634021/system-development-engineer-amazon-global-logistics",
      summary:
        "Design test automation frameworks, AWS-based operational tooling, CI/CD pipelines, and alarms for Amazon Global Logistics quality and engineering productivity.",
      whyMatch:
        "Matches Java/Python coding, AWS Cloud Foundations training, and your location proximity to Hyderabad (Guntur → Hyderabad is ~4 hrs).",
      missingSkills:
        "Large-scale infrastructure deployment, Linux/Unix shell depth, CI/CD pipelines, and automated testing frameworks."
    },
    {
      id: "amazon-sysde-10634023",
      priorityRank: 16,
      title: "System Development Engineer, AGL (Tooling)",
      company: "Amazon",
      location: "Hyderabad",
      workMode: "Onsite",
      experience: "1+ yrs",
      expBucket: "1–3 yrs",
      roleType: "Cloud / Systems",
      category: "Good Match",
      fitScore: 74,
      posted: "2026-12-21",
      source: "Amazon Jobs",
      applyUrl: "https://www.amazon.jobs/en/jobs/10634023/system-development-engineer-amazon-global-logistics",
      summary:
        "Ground-floor engineering productivity team building automation tools, AWS services, monitoring dashboards, and resilient CI/CD pipelines across cross-border logistics.",
      whyMatch:
        "Java/Python + AWS basics + CS fundamentals (OS, Networks, DSA) align well with Amazon's technical interview bar.",
      missingSkills:
        "Requires 1+ years of systems development experience, Linux/Unix, and CI/CD pipeline tooling."
    },
    {
      id: "deliveroo-swe",
      priorityRank: 17,
      title: "Software Engineer (Market Accelerator)",
      company: "Deliveroo",
      location: "Hyderabad",
      workMode: "Hybrid",
      experience: "Early / Mid",
      expBucket: "0–2 yrs",
      roleType: "Backend Java",
      category: "Good Match",
      fitScore: 73,
      posted: "2026-12-16",
      source: "Greenhouse (Deliveroo)",
      applyUrl: "https://job-boards.greenhouse.io/deliveroo/jobs/8456045",
      summary:
        "Deliveroo (now part of DoorDash) is hiring in Hyderabad to build backend services, APIs, and 0-to-1 marketplace features across Merchant, Consumer, and Rider platforms.",
      whyMatch:
        "Focuses on well-scoped backend services and APIs with mentorship from senior engineers — matches your REST API, microservices, and OOP background.",
      missingSkills:
        "Feature flags, event instrumentation/experimentation, and commercial backend production experience."
    },
    {
      id: "paypal-fullstack",
      priorityRank: 18,
      title: "Software Engineer, Fullstack",
      company: "PayPal",
      location: "Chennai",
      workMode: "Hybrid",
      experience: "Early / Mid",
      expBucket: "0–2 yrs",
      roleType: "Full-Stack",
      category: "Good Match",
      fitScore: 72,
      posted: "2026-12-17",
      source: "Workday (PayPal)",
      applyUrl: "https://wd1.myworkdaysite.com/recruiting/paypal/jobs/job/Chennai-Tamil-Nadu-India/Software-Engineer--Fullstack_R0139730-1",
      summary:
        "Join PayPal's Payouts team in Chennai to deliver well-defined front-end and back-end features alongside tech leads and senior engineers for global payments.",
      whyMatch:
        "Payments/banking domain directly mirrors your Banking Simulator & Infosys Springboard platform; full-stack Java/web foundation aligns strongly.",
      missingSkills:
        "Formal enterprise payment-system experience and modern JS framework/testing depth."
    },
    {
      id: "salesforce-mts",
      priorityRank: 19,
      title: "Software Engineering MTS",
      company: "Salesforce",
      location: "Hyderabad",
      workMode: "Hybrid",
      experience: "Early / Mid",
      expBucket: "0–2 yrs",
      roleType: "Full-Stack",
      category: "Good Match",
      fitScore: 71,
      posted: "2026-12-21",
      source: "Workday (Salesforce)",
      applyUrl: "https://salesforce.wd12.myworkdayjobs.com/External_Career_Site/job/India---Hyderabad/Software-Engineering-MTS--Salesforce-Developer_JR366273",
      summary:
        "Member of Technical Staff full-stack role building client- and server-side components for Salesforce's next-gen AI-enabled analytics platform in Hyderabad.",
      whyMatch:
        "Emphasizes owning well-scoped features with senior mentorship, strong CS fundamentals, and code quality. Great brand upside in Hyderabad.",
      missingSkills:
        "Enterprise analytics/CRM ecosystem experience, automated unit & integration testing, and full-time SaaS tenure."
    },
    {
      id: "amazon-sde1-hyd",
      priorityRank: 20,
      title: "Software Development Engineer I",
      company: "Amazon",
      location: "Hyderabad",
      workMode: "Onsite",
      experience: "1+ yrs non-internship",
      expBucket: "1–3 yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 71,
      posted: "2026-10-15",
      source: "Amazon Jobs",
      applyUrl: "https://www.amazon.jobs/en/jobs/10580008/software-development-engineer-i",
      summary:
        "Full-lifecycle SDE I role building scalable, production-ready customer-facing software with code reviews, optimal DSA, operational support, and AI-augmented development.",
      whyMatch:
        "Strong DSA (300+ LeetCode), Core Java, OOP, and Hyderabad location match Amazon's SDE-I engineering bar well.",
      missingSkills:
        "Basic qualifications explicitly require 1+ years of non-internship professional software development experience."
    },
    {
      id: "aqr-analyst-java",
      priorityRank: 21,
      title: "Quant Research Development Analyst (Java & Microservices)",
      company: "AQR Capital",
      location: "Bengaluru",
      workMode: "Onsite",
      experience: "1–3 yrs",
      expBucket: "1–3 yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 70,
      posted: "2026-12-01",
      source: "Greenhouse (AQR)",
      applyUrl: "https://careers.aqr.com/jobs?gh_jid=8432928",
      summary:
        "Build high-performance Java microservices and cloud-based portfolio implementation platforms powering quantitative systematic investing.",
      whyMatch:
        "Strong Java + Python bonus + microservices + relational DB + high academic scores (8.64 / 8.9) fit AQR's research-oriented engineering culture.",
      missingSkills:
        "1–3 yrs professional Java experience plus Elasticsearch, Redis, RabbitMQ, and finance/quant domain exposure."
    },
    {
      id: "motorola-java-angular",
      priorityRank: 22,
      title: "JAVA + NodeJS + Angular Developer",
      company: "Motorola Solutions",
      location: "Bengaluru",
      workMode: "Hybrid",
      experience: "Experienced (est. 1–3+ yrs)",
      expBucket: "1–3 yrs",
      roleType: "Full-Stack",
      category: "Stretch Role",
      fitScore: 69,
      posted: "2026-10-05",
      source: "Workday (Motorola)",
      applyUrl: "https://motorolasolutions.wd5.myworkdayjobs.com/Careers/job/Bangalore-India/JAVA-NodeJS-Angular-Developer_R69466",
      summary:
        "Platform team role building Java Spring Boot and Angular microservices applications with REST/SOAP APIs, SQL, JUnit, and Node.js.",
      whyMatch:
        "Hits your exact Spring Boot + Angular + Microservices + REST + SQL + OOP combo.",
      missingSkills:
        "Listed as Experienced; missing Node.js production apps, JUnit/automation testing, and Jenkins/CI-CD."
    },
    {
      id: "nice-java-fullstack",
      priorityRank: 23,
      title: "Software Engineer, CX (Java Full Stack — Spring Boot & Angular)",
      company: "NICE",
      location: "Pune",
      workMode: "Hybrid",
      experience: "2+ yrs",
      expBucket: "2+ yrs",
      roleType: "Full-Stack",
      category: "Stretch Role",
      fitScore: 68,
      posted: "2026-12-10",
      source: "Greenhouse (NICE)",
      applyUrl: "https://boards.eu.greenhouse.io/nice/jobs/5073612101?gh_jid=5073612101",
      summary:
        "Java Full Stack developer building scalable CX applications with Core Java, Spring Boot, Angular 12+, Hibernate, and RESTful Web APIs.",
      whyMatch:
        "Direct technology mirror of your resume: Core Java, DSA, Spring Boot, Angular, Hibernate, and RESTful APIs.",
      missingSkills:
        "2+ yrs experience requirement plus Tomcat, Elasticsearch, Redis Cache, Jenkins CI/CD, and deeper Hibernate."
    },
    {
      id: "nice-java-backend",
      priorityRank: 24,
      title: "Software Engineer, CX (Java Backend — Spring Boot & AWS)",
      company: "NICE",
      location: "Pune",
      workMode: "Hybrid",
      experience: "2–4 yrs",
      expBucket: "2+ yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 66,
      posted: "2026-12-16",
      source: "Greenhouse (NICE)",
      applyUrl: "https://boards.eu.greenhouse.io/nice/jobs/5078898101?gh_jid=5078898101",
      summary:
        "Backend Java role designing high-performance, scalable services using Core Java, Spring Boot, AWS, Hibernate, and RESTful APIs.",
      whyMatch:
        "Strong overlap on Core Java, DSA, Spring Boot, REST APIs, Hibernate basics, and AWS foundational knowledge.",
      missingSkills:
        "2–4 yrs experience bar plus Redis, Elasticsearch, Tomcat, and Jenkins CI/CD."
    },
    {
      id: "bosch-java-angular",
      priorityRank: 25,
      title: "Java Developer / UX (Spring Boot, Microservices, Angular)",
      company: "Bosch Group",
      location: "Bengaluru",
      workMode: "Hybrid / Onsite",
      experience: "2+ yrs (est.)",
      expBucket: "2+ yrs",
      roleType: "Full-Stack",
      category: "Stretch Role",
      fitScore: 65,
      posted: "2026-11-04",
      source: "SmartRecruiters (Bosch)",
      applyUrl: "https://jobs.smartrecruiters.com/BoschGroup/744000159553918-ux-designer-java-developer",
      summary:
        "Develop scalable Spring Boot & Spring Cloud microservices with responsive Angular/HTML/CSS/JS interfaces and UI/UX sensibility at Bosch Global Software Technologies.",
      whyMatch:
        "Uniquely blends your exact stack (Spring Boot, Microservices, Angular, HTML/CSS/JS) with your Figma UI/UX tool exposure!",
      missingSkills:
        "Full-time enterprise experience, Oracle Database, Splunk reporting, and Spring Cloud depth beyond Eureka/Gateway."
    },
    {
      id: "eurofins-java-fullstack",
      priorityRank: 26,
      title: "Software Engineer (Java, Spring Boot, Angular, Microservices)",
      company: "Eurofins",
      location: "Bengaluru",
      workMode: "Hybrid",
      experience: "2–5 yrs",
      expBucket: "2+ yrs",
      roleType: "Full-Stack",
      category: "Stretch Role",
      fitScore: 64,
      posted: "2026-11-16",
      source: "SmartRecruiters (Eurofins)",
      applyUrl: "https://jobs.smartrecruiters.com/Eurofins/744000161732359-software-engineer",
      summary:
        "Enterprise Java 8+, Spring Boot, REST, SQL, Angular/React, MongoDB, and microservices engineering in Eurofins' global life sciences software center.",
      whyMatch:
        "Checks nearly every tech keyword on your resume: Java, Spring Boot, REST, SQL, Angular, MongoDB, and microservices.",
      missingSkills:
        "2–5 yrs experience bar plus JUnit/Mockito, Azure/AKS, Docker, CI/CD, and event-driven messaging."
    },
    {
      id: "rubrik-enterprise-apps",
      priorityRank: 27,
      title: "Software Engineer - Enterprise Apps",
      company: "Rubrik",
      location: "Bengaluru",
      workMode: "Onsite / Hybrid",
      experience: "2+ yrs",
      expBucket: "2+ yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 62,
      posted: "2026-12-14",
      source: "Greenhouse (Rubrik)",
      applyUrl: "https://www.rubrik.com/company/careers/departments/job.8405589?gh_jid=8405589",
      summary:
        "Build cloud-native enterprise protection software at Rubrik using distributed systems, Java/Python/Go, cloud infrastructure, and SDLC best practices.",
      whyMatch:
        "Accepts Java or Python, values AWS basics, microservices, and strong SDLC fundamentals. Great benchmark after targeting the Winter Intern role first.",
      missingSkills:
        "Requires 2+ yrs of relevant work experience plus production Docker/Kubernetes/cloud depth."
    },
    {
      id: "oracle-cost-mgmt",
      priorityRank: 28,
      title: "Core Infrastructure Engineer 2 (OCI Cost Management)",
      company: "Oracle",
      location: "Bengaluru",
      workMode: "Hybrid / Onsite",
      experience: "2+ yrs",
      expBucket: "2+ yrs",
      roleType: "Cloud / Systems",
      category: "Stretch Role",
      fitScore: 60,
      posted: "2026-12-14",
      source: "Oracle Careers",
      applyUrl: "https://careers.oracle.com/en/sites/jobsearch/job/348486",
      summary:
        "Build cloud spending and subscription billing integrations for Oracle Cloud Infrastructure using Java, SQL/NoSQL, distributed persistence, and Docker/Kubernetes.",
      whyMatch:
        "Strong Java, SQL/NoSQL (MySQL + MongoDB), OS, DSA, and cloud fundamentals align with OCI's engineering standards.",
      missingSkills:
        "2+ yrs distributed systems experience, Docker/Kubernetes, PL/SQL, and Spark/data pipeline familiarity."
    },
    {
      id: "oracle-app-sol-dev",
      priorityRank: 29,
      title: "Application Solution Developer 2 (Java, Spring Boot)",
      company: "Oracle",
      location: "Bengaluru",
      workMode: "Hybrid / Onsite",
      experience: "3+ yrs",
      expBucket: "2+ yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 59,
      posted: "2026-12-14",
      source: "Oracle Careers",
      applyUrl: "https://careers.oracle.com/en/sites/jobsearch/job/353801",
      summary:
        "Design, develop, and maintain Java & Spring Boot microservices, REST APIs, and scalable SQL-backed cloud applications within Oracle.",
      whyMatch:
        "Direct stack alignment: Java, Spring Boot, Microservices, REST/JSON, SQL, Git, HTML/CSS/JS, and cloud foundations.",
      missingSkills:
        "3+ yrs production software development requirement, automated testing, Docker/K8s, Elasticsearch, and CI/CD."
    },
    {
      id: "imc-java-data",
      priorityRank: 30,
      title: "Software Engineer (Java) - Research Data Platform",
      company: "IMC Trading",
      location: "Mumbai",
      workMode: "Onsite",
      experience: "3+ yrs",
      expBucket: "2+ yrs",
      roleType: "Backend Java",
      category: "Stretch Role",
      fitScore: 58,
      posted: "2026-12-15",
      source: "Greenhouse (IMC)",
      applyUrl: "https://job-boards.eu.greenhouse.io/imc/jobs/4988565101",
      summary:
        "Maintain high-reliability options research data pipelines in Java and Python powering quantitative trading teams globally from IMC's Mumbai office.",
      whyMatch:
        "Java + Python + DSA/complexity analysis match IMC's core engineering focus — valuable long-term stretch benchmark.",
      missingSkills:
        "3+ yrs software engineering, Linux/containers/Kubernetes, concurrency, and large-scale data pipeline experience."
    }
  ],

  outreachMessages: [
    {
      rank: 1,
      jobId: "rubrik-winter-intern",
      company: "Rubrik",
      role: "Software Engineer (CPD) - Winter Intern",
      targetPerson: "University Recruiter or CPD Engineering Manager (Bengaluru)",
      tip: "Send a connection request + short note referencing your 2027 batch & 8.64 CGPA immediately after applying.",
      message: `Hi [Name], I just applied for the Software Engineer (CPD) – Winter Intern role (Jan–May 2027) in Bengaluru and wanted to briefly introduce myself.

I'm a 2027 B.Tech CSE student (8.64 CGPA) focused on Java/Python backend engineering — recently cut API latency by 25% in a Spring Boot microservices project, built an OAuth 2.0 banking simulator, solved 300+ LeetCode problems, and made 140+ commits across 16+ repos in GSSoC.

I'd love to be considered for the CPD team — happy to share my GitHub or resume directly. Thanks for your time!`
    },
    {
      rank: 2,
      jobId: "zycus-intern-2027",
      company: "Zycus",
      role: "Software Intern – 2027 Graduates (SOF06063)",
      targetPerson: "Campus / Early Careers Recruiter at Zycus (Mumbai)",
      tip: "Include Job ID SOF06063 in the first sentence so recruiters can quickly locate your application in SenseHQ.",
      message: `Hi [Name], I recently submitted my application for the Software Intern – 2027 Graduates role (ID: SOF06063) in Mumbai.

My core stack aligns closely with the role: Java (5-Star rating), Spring Boot, REST APIs, Microservices (Eureka & API Gateway), and MySQL — plus 300+ LeetCode DSA problems and a Wipro TalentNext Java Full Stack certification (Oct 2026). I also contributed 140+ commits during GSSoC.

Would greatly appreciate a look at my profile whenever you're reviewing 2027 batch applicants. Thank you!`
    },
    {
      rank: 3,
      jobId: "hevo-associate-sde",
      company: "Hevo Data",
      role: "Associate SDE",
      targetPerson: "Engineering Manager (Integrations/Connectors) or Talent Lead at Hevo Data",
      tip: "Hevo values builders who ship reliable APIs — link your Banking Simulator GitHub repo if messaging directly.",
      message: `Hi [Name], I applied for the Associate SDE role at Hevo Data in Bengaluru — the autonomous AI data connector problem really stood out to me.

I'm a final-year CSE student (2027, 8.64 CGPA) with hands-on experience building Java/Spring Boot REST APIs, OAuth 2.0 integrations, and microservices (cut routing latency by 25%). I also completed Infosys Springboard (Java banking platform), GSSoC (16+ open-source repos, 140+ commits), and 300+ LeetCode problems.

Happy to share my GitHub links or do a quick technical screen if helpful. Thanks!`
    },
    {
      rank: 4,
      jobId: "niq-ase-java",
      company: "NielsenIQ",
      role: "Associate Software Engineer (Java, Spring Boot, AKS, Cloud)",
      targetPerson: "NIQ India Technical Recruiter (Pune)",
      tip: "Highlight Java + Spring Boot + REST APIs + AWS cloud fundamentals upfront since AKS/Azure is learnable on top.",
      message: `Hi [Name], I just applied for the Associate Software Engineer (Java, Spring Boot, AKS, Cloud) opening in Pune and wanted to connect.

I bring strong hands-on work in Core Java (5-Star), Spring Boot, Spring MVC, REST APIs, and SQL — demonstrated through a secure Banking Simulator (Spring Security/OAuth 2.0) and a Microservices Quiz platform (25% lower latency) — alongside foundational AWS cloud architecture training and 300+ LeetCode DSA problems.

Would love to stay on your radar for this team. Best, Nikhitha`
    },
    {
      rank: 5,
      jobId: "enterpret-backend-intern",
      company: "Enterpret",
      role: "[Backend, Onsite] Software Engineering Intern",
      targetPerson: "Backend Engineer or Hiring Manager at Enterpret (Bengaluru)",
      tip: "Lead with your GSSoC open-source work — Enterpret's JD explicitly highlights open-source builders!",
      message: `Hi [Name], I applied for the Onsite Backend Software Engineering Intern role in Bengaluru — love how Enterpret turns messy feedback into structured intelligence on AWS.

Two highlights that match what your team looks for: I contributed 140+ commits across 16+ open-source repositories during GSSoC, and built a Spring Boot microservices backend cutting API routing latency by 25% alongside an OAuth 2.0 banking API platform and AWS cloud architecture labs.

I'm ready to work onsite in Bengaluru and learn fast — would love to connect if the role is still open!`
    }
  ]
};
