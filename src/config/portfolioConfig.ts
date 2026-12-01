export const portfolioConfig = {
  personal: {
    name: "Ahmed Hossam",
    title: "Full Stack Web Developer",
    headline:
      "I build thoughtful web products with React, TypeScript, Node.js, and Laravel — from the first screen to the data behind it.",
    subheadline:
      "Building scalable, responsive, and user-focused web applications with modern technologies.",
    profileImage: "/images/hero-img-1.jpg",
    AboutImage: "/images/hero-img-2.jpg",
  },
  social: {
    github: "https://github.com/ahmed-hossaam",
    linkedin: "https://www.linkedin.com/in/ahmed-hossam-9204602a1/",
    email: "ahmed.hossam.23098@gmail.com",
    phone: "+201557359110",
  },
  about: {
    story: [
      "I’m a first-year Computer Science student and a graduate of the web development program at WE School for Applied Technology.",
      "I build React and TypeScript interfaces and Node.js APIs, and have worked with PostgreSQL, authentication, and appointment booking across my projects.",
      "At FlyRank, I worked in a Git-based team workflow on React and TypeScript components and frontend features powered by LLMs.",
    ],
    details: [
      {
        label: "University",
        value: "B.Sc. Computer Science · First year",
      },
      {
        label: "Diploma",
        value: "Applied Technology, Full-Stack Web Development (Graduate)",
      },
      { label: "Location", value: "Tanta, Egypt" },
      {
        label: "Curriculum",
        value: "HTML, CSS, JS, React, PHP, Laravel, Node.js, MySQL",
      },
    ],
  },
  skills: {
    featured: ["React", "TypeScript", "Node.js", "PostgreSQL", "Laravel"],
    categories: [
      {
        title: "Frontend",
        items: [
          { name: "React", icon: "FaReact" },
          { name: "TypeScript", icon: "SiTypescript" },
          { name: "JavaScript", icon: "SiJavascript" },
          { name: "Tailwind CSS", icon: "SiTailwindcss" },
          { name: "Bootstrap", icon: "SiBootstrap" },
          { name: "HTML5", icon: "FaHtml5" },
          { name: "CSS3", icon: "FaCss3Alt" },
        ],
      },
      {
        title: "Backend",
        items: [
          { name: "Laravel", icon: "SiLaravel" },
          { name: "PHP", icon: "SiPhp" },
          { name: "Node.js", icon: "FaNode" },
          { name: "Express", icon: "Code2" },
        ],
      },
      {
        title: "Data",
        items: [
          { name: "PostgreSQL", icon: "SiPostgresql" },
          { name: "Drizzle ORM", icon: "Code2" },
          { name: "MySQL", icon: "SiMysql" },
        ],
      },
      {
        title: "Tools",
        items: [
          { name: "Git", icon: "SiGit" },
          { name: "GitHub", icon: "SiGithub" },
        ],
      },
    ],
  },
  projects: [
    {
      id: "mizan",
      title: "Mizan",
      description:
        "A private expense tracker for managing income, spending, monthly budgets, and category analysis in Egyptian pounds (EGP), with CSV export and secure per-account data.",
      category: "Finance",
      highlights: ["Income and expense tracking", "Monthly budgets and category insights", "CSV export and private accounts"],
      demoNote: null,
      problem:
        "Tracking personal finances with scattered notes or spreadsheets makes it hard to see where money goes, stay within a monthly budget, and keep financial data private.",
      solution:
        "Built a full-stack expense tracker where each user signs in securely and manages their own income and expenses, sets monthly budgets, analyzes spending by category, and exports records to CSV. Data access is scoped to the authenticated account on the API side.",
      techStack: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Drizzle ORM",
        "Supabase Auth",
        "Vite",
        "Vercel",
      ],
      keyFeatures: [
        "Income and expense tracking in EGP",
        "Monthly budgets",
        "Category-based spending analysis",
        "CSV export",
        "Secure authentication with Supabase Auth",
        "Per-account data isolation enforced by the API",
      ],
      githubLink: "https://github.com/ahmed-hossaam/mizan",
      liveDemo: "https://mizan-phi-nine.vercel.app/",
      image: "/images/projects/mizan-dashboard.png",
      imageFit: "cover",
      imageAlt: "Mizan monthly spending overview with budgets and category charts",
    },

    {
      id: "terramatch",
      title: "TerraMatch",
      description:
        "An evidence-led planetary research platform for exploring Earth analog environments, discovering candidate locations, and comparing scientific evidence to support Mars and Moon analog research.",
      category: "Research",
      highlights: ["Explore Earth analog locations", "Compare evidence across up to three locations", "Export map data and research reports"],
      demoNote: null,
      problem:
        "Finding suitable Earth environments for planetary analog research is challenging because relevant scientific datasets are distributed across different sources, use different scales and methods, and have limitations that make direct comparisons difficult.",
      solution:
        "Built a research platform that brings together planetary and Earth-based datasets into a unified workflow. Researchers can explore reference locations, discover candidate areas, inspect scientific evidence and data sources, and compare locations while keeping dataset limitations and evidence traceable.",
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "NASA POWER API",
        "MOLA",
        "LOLA",
        "USGS 3DEP",
        "MapLibre",
      ],
      keyFeatures: [
        "Interactive exploration of Earth analog locations",
        "Candidate location discovery using available scientific datasets",
        "Scientific evidence inspection with source traceability",
        "Comparison of up to 3 locations",
        "Mars and Moon elevation data exploration",
        "Climate data integration through NASA POWER",
        "Results and search history saved locally",
        "PDF and Excel report exports",
        "GeoJSON export for geographic data",
        "Responsive interface with interactive maps",
      ],
      githubLink: "https://github.com/ahmed-hossaam/terramatch",
      liveDemo: "https://terramatch-blue.vercel.app/",
      image: "/images/projects/terramatch-home.png",
      imageFit: "cover",
      imageAlt: "TerraMatch planetary research homepage with Earth, Moon, and Mars",
    },

    {
      id: "moshafak",
      title: "Moshafak",
      description:
        "An Islamic web application that provides easy access to the Holy Quran, Hadiths, Duas, Azkar, and prayer times through a clean, responsive, and user-friendly interface.",
      category: "Personal",
      highlights: ["Quran, hadith, and adhkar", "Prayer times by city", "Saved reading position"],
      demoNote: null,
      problem:
        "Accessing essential Islamic content across different platforms can be inconvenient, while unreliable external APIs may prevent users from accessing content when needed.",
      solution:
        "Developed an Islamic web application that brings essential religious content together in one place, focusing on intuitive navigation, responsive design, and a smooth user experience.",
      techStack: ["React", "TypeScript", "Tailwind CSS"],
      keyFeatures: [
        "Holy Quran and Islamic content",
        "Hadiths, Duas, and Azkar",
        "Prayer times",
        "Responsive user interface",
        "Intuitive navigation and user experience",
      ],
      githubLink: "https://github.com/ahmed-hossaam/moshafakk",
      liveDemo: "https://moshafk-two.vercel.app/",
      image: "/images/projects/moshafak-home.png",
      imageFit: "contain",
      imageAlt: "Moshafak Arabic Quran and prayer-times dashboard in right-to-left layout",
    },
    {
      id: "clinic-booking",
      title: "MediBook Clinic",
      description:
        "A full-stack appointment booking platform where patients browse doctors, book available time slots, and manage their appointments, while admins confirm or cancel bookings from a dedicated dashboard.",
      category: "Healthcare",
      highlights: ["Doctor discovery and available slots", "Patient appointment management", "Admin booking controls"],
      demoNote: "The public demo opens at sign-in. This preview shows the clinician directory after login.",
      liveDemo: "https://clinic-booking-psi.vercel.app/",
      problem:
        "Booking clinic appointments by phone or in person leads to scheduling conflicts, double bookings, and extra manual work for clinic staff.",
      solution:
        "Built a full-stack booking system with doctor availability, patient self-service booking and cancellation, and an admin panel for managing appointments. Double bookings are prevented at the database level with a partial unique index on active slots, and sessions are secured with JWT in HTTP-only cookies.",
      techStack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "React Router",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Drizzle ORM",
        "Zod",
        "JWT",
      ],
      keyFeatures: [
        "Patient signup and secure login (JWT in HTTP-only cookies, bcrypt-hashed passwords)",
        "Browse doctors and filter by specialty",
        "Real-time doctor availability and slot booking",
        "Patient appointment history and cancellation",
        "Admin dashboard to confirm or cancel appointments and filter by status",
        "Double-booking prevention enforced at the database level",
      ],
      githubLink: "https://github.com/ahmed-hossaam/clinic-booking",
      image: "/images/projects/medibook-doctors.png",
      imageFit: "contain",
      imageAlt: "MediBook clinician directory with specialty filter and appointment links",
    },
    {
      id: "e-shopper",
      title: "E-Shopper",
      description:
        "A PHP and MySQL storefront whose homepage brings product categories, search, cart, and favorites into one place.",
      category: "Commerce",
      highlights: ["Category-based product navigation", "Search, cart, and favorites controls", "Promotional storefront homepage"],
      demoNote: null,
      problem:
        "A storefront needs clear routes from product discovery to shopping actions, with the main catalog and categories easy to find.",
      solution:
        "The supplied homepage shows the catalog categories, product search, and shopping actions alongside a promotional entry point.",
      techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      keyFeatures: [
        "Product categories and search",
        "Cart and favorites controls",
        "Promotional storefront homepage",
      ],
      githubLink: "https://github.com/ahmed-hossaam/e-shopper",
      liveDemo: "https://e-shopper25.byethost22.com/index.php",
      image: "/images/projects/eshopper-home.png",
      imageFit: "cover",
      imageAlt: "E-Shopper storefront homepage with product categories and search",
    },

    // {
    // id: "E-shopper-admin",
    // title: "E-Shopper | Admin Dashboard",
    // description: "An administrative dashboard for an e-commerce platform, designed to simplify store management through a centralized interface for managing products, orders, and other essential store operations.",
    // problem: "Managing an online store requires an organized way to oversee products, orders, and operational tasks without navigating multiple disconnected interfaces.",
    // solution: "Developed an admin dashboard that centralizes essential e-commerce management operations in an organized interface, aiming to improve usability and simplify store administration.",
    // techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    // keyFeatures: ["Admin authentication","E-commerce management interface","Organized administrative navigation","Product and order management","Centralized store administration"],
    // githubLink: "#",
    // liveDemo: "https://e-shopper25.byethost22.com/Admin/login.php",
    // image: "/images/project-placeholder-5.png"
    // }
  ],
  experience: [
    {
      role: "Front-End AI Engineering Intern",
      company: "FlyRank",
      duration: "Jul – Aug 2026",
      description:
        "Built and maintained React and TypeScript components in a Git-based team workflow, contributing to LLM-powered frontend features and prompt design.",
    },
    {
      role: "Entrepreneurship & Innovation Trainee",
      company: "CREATIVA – Damanhur Innovation Hub | ICEALEX",
      duration: "1 Month (56-hour program)",
      description:
        "Completed comprehensive training covering business models, branding, startup fundamentals, and innovation strategies to bridge the gap between technical solutions and market needs.",
    },
    {
      role: "Technical Trainee – Data Infrastructure",
      company: "Telecom Egypt (WE)",
      duration: "Past",
      description:
        "Gained hands-on experience with data infrastructure, transmission systems, copper cabling, and fiber optics, building a strong foundation in networking and systems architecture.",
    },
  ],
  learningJourney: [
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
    },
    {
      title: "PHP Back-End Development",
      issuer: "freeCodeCamp",
    },
    {
      title: "React.js Complete Course",
      issuer: "Udemy (Mohamed Nagy)",
    },
    {
      title: "HTML CSS Bootstrap Complete Course",
      issuer: "Elzero Web School",
    },
    {
      title: "JavaScript Complete Course",
      issuer: "Elzero Web School",
    },
  ],
  sections: [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
};
