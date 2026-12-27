/**
 * ============================================================
 *  PORTFOLIO CONFIGURATION — PUGAZHMATHI B
 *  Edit this single file to update every section automatically.
 * ============================================================
 */

window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Pugazhmathi B — Portfolio",
    resumeFileName: "Pugazhmathi-B-Resume.pdf",
    resumePdfUrl: "assets/Pugazhmathi-B-Resume.pdf",
    portfolioUrl: "github.com/Pugazhmathy",
    year: "2026",
  },

  profile: {
    firstName: "Pugazhmathi",
    fullName: "Pugazhmathi B",
    signature: "Pugazhmathi",
    role: "CSE Undergraduate · Aspiring Software Developer",
    statusLabel: "Open to opportunities",
    location: "Chennai, Tamil Nadu, India",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST",
    heroTagline: "I turn curiosity into practical software and smart IoT systems.",
    heroBio:
      "Computer Science Engineering undergraduate at Karpaga Vinayaga College of Engineering and Technology. Passionate about full-stack web development, AI-powered health tech, IoT sensors, and solving real-world problems through code.",
    heroStack: ["Python", "Java", "C++", "React.js", "MongoDB"],
    availabilityNote: "Open to internships, collaborations & software dev roles.",
    polaroidCaption: "PUGAZHMATHI B",
    polaroidPhoto: "", // Optional: set to "assets/photo.jpg" when ready
    email: "mathypugazh24@gmail.com",
    phone: "+91 8825777927",
    linkedinLabel: "in/pugazh-mathy",
    linkedinUrl: "https://www.linkedin.com/in/pugazh-mathy",
    githubLabel: "github.com/Pugazhmathy",
    githubUrl: "https://github.com/Pugazhmathy",
  },

  // Code shown on the interactive hero desk monitor
  monitorCode: {
    filename: "pugazh.ts",
    objectName: "developer",
    fields: [
      { key: "name", value: '"Pugazhmathi B"', type: "string" },
      { key: "role", value: '"CSE Student & Aspiring Dev"', type: "string" },
      { key: "city", value: '"Chennai, Tamil Nadu"', type: "string" },
      { key: "stack", value: '["Python", "Java", "C++", "React", "MongoDB"]', type: "array" },
      { key: "highlights", value: "{", type: "open" },
      { key: "  yogaMat", value: '"4 layers · 12 asanas · AI + IoT",', type: "nested" },
      { key: "  cgpa", value: '"8.39 (S1) · 8.14 (S2)",', type: "nested" },
      { key: "  graduating", value: "2029,", type: "nested-num" },
      { key: "}", value: "", type: "close" },
    ],
  },

  // Burgundy 3D Skills Notebook on the hero desk
  skillsBook: {
    chapter: "CHAPTER",
    title: "Skills",
    subtitle: "The toolbox",
    pages: [
      {
        heading: "TECHNICAL SKILLS",
        pageNumber: "01",
        groups: [
          {
            label: "PROGRAMMING",
            items: ["C", "C++", "Java", "Python"],
          },
          {
            label: "FRONTEND",
            items: ["HTML5", "CSS3", "JavaScript", "React.js"],
          },
          {
            label: "DATABASE",
            items: ["MongoDB"],
          },
          {
            label: "CORE CONCEPTS",
            items: ["Object-Oriented Programming", "Data Structures & Algorithms", "IoT & Arduino Sensors"],
          },
        ],
      },
      {
        heading: "TOOLS & INTERESTS",
        pageNumber: "02",
        groups: [
          {
            label: "TOOLS & PLATFORMS",
            items: ["Visual Studio Code", "Git", "GitHub", "LeetCode"],
          },
          {
            label: "INTERESTS & LEARNING",
            items: [
              "Full-Stack Web Development",
              "AI & Emerging Technologies",
              "Space Technology",
              "Software Engineering",
            ],
          },
          {
            label: "SOFT SKILLS",
            items: [
              "Communication",
              "Quick Learning",
              "Problem Solving",
              "Adaptability",
              "Attention to Detail",
              "Independent Learning",
            ],
          },
        ],
      },
    ],
    backNote: "Always learning forward — B.E. CSE (2025–2029).",
  },

  // Side Projects section ("Things I've built.")
  sideProjects: {
    eyebrow: "SIDE PROJECTS & BUILDS",
    heading: "Things I build along the way.",
    items: [
      {
        id: "bookstore-app",
        category: "WEB APP · E-COMMERCE",
        title: "Online Bookstore Management",
        description:
          "Reader-friendly bookstore platform where users can browse collections, pick titles, and purchase books directly from the app.",
        tags: ["HTML5", "CSS3", "JavaScript", "Full-Stack", "Database"],
        liveUrl: "https://github.com/Pugazhmathy",
        repoUrl: "https://github.com/Pugazhmathy",
        previewType: "bookstore",
        details:
          "Designed to make discovering and purchasing books simple and smooth. Built during early college years to strengthen full-stack CRUD workflows, catalog organization, and user-first interface design.",
      },
      {
        id: "portfolio-site",
        category: "FRONTEND · INTERACTIVE",
        title: "Personal Portfolio Website",
        description:
          "Responsive interactive portfolio inspired by a cozy night desk — complete with a lamp toggle, 3D flipping books, mini-game, and draggable desk mat.",
        tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
        liveUrl: "#home",
        repoUrl: "https://github.com/Pugazhmathy",
        previewType: "portfolio",
        details:
          "Built to showcase technical skills, IoT innovations, and full-stack projects with clear navigation, playful interactions, and responsive design across desktop and mobile.",
      },
      {
        id: "dsa-practice",
        category: "PROBLEM SOLVING · CORE CS",
        title: "DSA & Coding Lab",
        description:
          "Consistent hands-on practice across C, C++, Java, and Python covering Object-Oriented Programming and Data Structures & Algorithms on LeetCode.",
        tags: ["C", "C++", "Java", "Python", "OOP", "LeetCode"],
        liveUrl: "https://github.com/Pugazhmathy",
        repoUrl: "https://github.com/Pugazhmathy",
        previewType: "terminal",
        details:
          "Strengthening core computer science fundamentals through daily coding implementations, algorithmic problem solving, and clean code structure.",
      },
    ],
  },

  // Flagship Systems section ("Systems I built end to end.")
  work: {
    eyebrow: "MY WORKS & FLAGSHIP BUILDS",
    heading: "Systems I built end to end.",
    subtitle:
      "Hands-on projects across IoT health tech, full-stack web platforms, and software engineering built during my first and second years.",
    items: [
      {
        index: "01",
        eyebrow: "IOT · HEALTH TECH · AI",
        title: "Smart AI Yoga Mat for guided, therapeutic practice.",
        summary:
          "An intelligent 4-layer yoga mat (sweat-resistant, grip, Arduino motion sensors, and base) paired with a Python webcam app that tracks all 12 Surya Namaskarams and plays therapeutic Om sound.",
        stats: [
          { value: "4", label: "engineered mat layers" },
          { value: "12", label: "Surya Namaskarams" },
          { value: "Best", label: "Project recognition" },
        ],
        tags: ["Python", "Arduino", "IoT Sensors", "Computer Vision", "Health Tech"],
        pipeline: ["Step on mat", "Arduino sensors", "Webcam vision", "Asana check", "Om + feedback"],
        details: {
          problem:
            "Practicing yoga solo makes it hard to tell whether each asana posture is aligned properly and to maintain a calm, rhythmic session.",
          approach:
            "Designed a 4-layer mat combining sweat resistance, strong grip, and embedded Arduino sensors to detect motion, paired with a Python webcam vision app covering all 12 Surya Namaskarams and therapeutic Om audio.",
          outcome:
            "Delivered a practical health-tech prototype blending hardware sensors and software vision — recognized as the Best Project (IQ).",
        },
      },
      {
        index: "02",
        eyebrow: "EDTECH · FULL-STACK",
        title: "Online Examination System with three role portals.",
        summary:
          "A web-based examination management platform with dedicated portals for Students to attend quizzes, Faculty to enter questions and conduct tests, and HODs to view results.",
        stats: [
          { value: "3", label: "dedicated role portals" },
          { value: "100%", label: "digital quiz workflow" },
        ],
        tags: ["React.js", "HTML5", "CSS3", "JavaScript", "Python", "MongoDB"],
        pipeline: ["Role login", "Faculty setup", "Student quiz", "Evaluation", "HOD results"],
        details: {
          problem:
            "Paper-based or scattered quiz workflows make question management, conducting assessments, and sharing results slow for colleges.",
          approach:
            "Built separate role-based portals for Administrators/HODs, Faculty, and Students backed by MongoDB and Python, focusing on clean authentication, exam management, and database connectivity.",
          outcome:
            "Streamlines the full exam lifecycle from question authoring to student quiz attempts and HOD result review in one unified web app.",
        },
      },
      {
        index: "03",
        eyebrow: "WEB APP · E-COMMERCE",
        title: "Online Bookstore Management System.",
        summary:
          "A straightforward digital bookstore where readers can explore available books, manage selections, and purchase directly from the application.",
        stats: [
          { value: "Direct", label: "in-app purchasing" },
          { value: "End-to-End", label: "catalog & orders" },
        ],
        tags: ["HTML5", "CSS3", "JavaScript", "Web Development", "Database"],
        pipeline: ["Browse books", "View details", "Select title", "Direct purchase", "Order saved"],
        details: {
          problem:
            "Readers needed a simple, distraction-free interface to find books and buy them directly without clunky multi-step workflows.",
          approach:
            "Structured a clean storefront and management flow handling book listings, selection, and direct purchasing.",
          outcome:
            "Strengthened practical web architecture skills and delivered an easy-to-use digital bookstore experience.",
        },
      },
    ],
  },

  // Roadmap / Journey section ("From curiosity to code.")
  roadmap: {
    eyebrow: "THE ROADMAP",
    heading: "From curiosity to code.",
    hint: "CLICK A NODE OR USE ARROWS TO TRAVEL THE ROAD",
    milestones: [
      {
        id: "m1",
        step: "01",
        year: "2024",
        shortLabel: "2024",
        badge: "SCHOOLING & SPARK",
        title: "From curiosity to code",
        place: "Fatima Matriculation Hr. Sec. School",
        description:
          "Scored 84% in 10th and 80% in 12th. Built the curiosity to understand how technology works behind the scenes and began exploring programming.",
      },
      {
        id: "m2",
        step: "02",
        year: "2025",
        shortLabel: "2025",
        badge: "COLLEGE ADMISSION",
        title: "Started B.E. Computer Science",
        place: "Karpaga Vinayaga College of Engineering & Technology",
        description:
          "Secured admission under the Government Quota. Built a strong academic start with Semester 1 CGPA of 8.39 and Semester 2 CGPA of 8.14.",
      },
      {
        id: "m3",
        step: "03",
        year: "'25–'26",
        shortLabel: "'25–'26",
        badge: "SKILL BUILDING",
        title: "Languages, OOP, DSA & Full-Stack",
        place: "Hands-on Learning & LeetCode",
        description:
          "Learned C, C++, Java, Python, Object-Oriented Programming, and Data Structures & Algorithms, while diving into HTML, CSS, JavaScript, React.js, and MongoDB.",
      },
      {
        id: "m4",
        step: "04",
        year: "2026",
        shortLabel: "2026",
        badge: "PROJECTS & IOT",
        title: "Smart AI Yoga Mat & Web Platforms",
        place: "First & Second Year Builds",
        description:
          "Built the 4-layer IoT Smart AI Yoga Mat with Arduino and Python webcam vision, the Online Examination System, Online Bookstore, and this portfolio.",
      },
      {
        id: "m5",
        step: "05",
        year: "2029",
        shortLabel: "2029",
        badge: "LEARN FORWARD",
        title: "Completing B.E. CSE Journey",
        place: "Class of 2029 · Expected",
        description:
          "Continuing to learn forward toward full-stack engineering, AI & emerging tech, and space technology — building real-world software that matters.",
      },
    ],
  },

  // Structured résumé content (used inside monitor PDF viewer & 3D Navy Résumé book)
  resume: {
    summary:
      "Curious Computer Science Engineering undergraduate interested in understanding how technology works behind the scenes and turning ideas into practical applications. Passionate about software development, emerging technologies, and solving real-world problems through programming. Building skills in programming fundamentals and full-stack development through hands-on projects and continuous learning.",
    experience: [
      {
        role: "IoT-Based Smart AI Yoga Mat",
        company: "Health Tech · Best Project (IQ)",
        period: "College Project",
        location: "Python · Arduino · Sensors · Webcam Vision",
        bullets: [
          "Engineered a 4-layer smart yoga mat designed for sweat resistance, grip, and embedded Arduino motion sensing.",
          "Built a Python webcam application to verify posture across all 12 Surya Namaskarams with therapeutic Om audio.",
        ],
      },
      {
        role: "Online Examination System",
        company: "Full-Stack Web Platform",
        period: "Developing / College Project",
        location: "React.js · HTML · CSS · JS · Python · MongoDB",
        bullets: [
          "Built separate role portals for Students (quizzes), Faculty (question entry & test conduction), and HODs/Admins (results).",
          "Focused on authentication, examination management, and MongoDB database connectivity.",
        ],
      },
      {
        role: "Online Bookstore Management & Portfolio",
        company: "Web Applications",
        period: "First & Second Year",
        location: "HTML5 · CSS3 · JavaScript",
        bullets: [
          "Created an online bookstore management app enabling readers to browse and purchase books directly.",
          "Independently built an interactive responsive portfolio showcasing technical skills and projects.",
        ],
      },
    ],
    education: [
      {
        degree: "B.E. – Computer Science and Engineering (Govt. Quota)",
        school: "Karpaga Vinayaga College of Engineering and Technology",
        period: "2025 – 2029 (Expected) · S1: 8.39 | S2: 8.14",
      },
      {
        degree: "Higher Secondary & SSLC (12th: 80% | 10th: 84%)",
        school: "Fatima Matriculation Higher Secondary School",
        period: "Completed 2024",
      },
    ],
    achievements: [
      "Best Project (IQ) — IoT-Based Smart AI Yoga Mat featuring 4-layer hardware design, Arduino sensors, and Python vision.",
      "Academic Start — Semester 1 CGPA: 8.39 | Semester 2 CGPA: 8.14 at KVCET.",
      "Practicing Data Structures & Algorithms on LeetCode across C, C++, Java, and Python.",
      "Interests: Full-Stack Web Development, AI & Emerging Technologies, Space Technology, Software Engineering.",
    ],
  },

  // Contact section
  contact: {
    eyebrow: "ABOUT & CONTACT",
    headingLead: "Let's",
    headingAccent: "talk.",
    description:
      "Everything about me is on this desk. Drag things around, open my résumé, grab my contact card, or jump straight to LinkedIn and GitHub.",
  },
};
