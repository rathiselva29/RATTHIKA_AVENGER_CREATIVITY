import cillianPortrait from '../assets/images/cillian_profile_portrait_1798011154401.jpg';
import vyEnterprisesBanner from '../assets/images/vy_enterprises_banner_1794302272371.jpg';
import artikaCreationsBanner from '../assets/images/artika_creations_banner_1794302274633.jpg';
import habitflowAppBanner from '../assets/images/habitflow_app_banner_1794302275319.jpg';
import loveloopKeepsakeBanner from '../assets/images/loveloop_keepsake_banner_1794302274603.jpg';
import womenSafetyIotBanner from '../assets/images/women_safety_iot_banner_1794302275096.jpg';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  companyType: string;
  category: 'business' | 'pwa' | 'art' | 'iot';
  bannerImage: string;
  description: string;
  problem: string;
  solution: string;
  deliverables: string[];
  results: string;
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  techStack: string[];
  avengerNote: string;
}

export interface ServicePackage {
  level: string;
  title: string;
  tagline: string;
  targetAudience: string;
  popular?: boolean;
  deliverables: string[];
  whatsappMessage: string;
}

export interface SkillItem {
  name: string;
  level: number;
  category: 'Frontend' | 'Backend' | 'Programming' | 'Design & SEO' | 'AI & Tools';
  description: string;
}

export interface JourneyMilestone {
  period: string;
  title: string;
  organization: string;
  location: string;
  points: string[];
  tags: string[];
  heroTheme: 'iron-man' | 'captain-america' | 'black-widow' | 'hulk' | 'hawkeye' | 'spider-man';
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Cillian Murply",
    role: "Digital Marketer, Freelancer & Modern Web Developer",
    organization: "SoRa Innovative Solution",
    education: "B.E. Computer Science & Engineering (8.2 CGPA)",
    university: "MAM College of Engineering, Anna University",
    location: "Neyveli, Tamil Nadu, India",
    phone: "+91 7397732494",
    email: "ratthikaratthika55@gmail.com",
    alternateEmail: "workwith.ratthika@gmail.com",
    avatar: cillianPortrait,
    bio: "CSE graduate, digital marketer, freelancer, and web developer at SoRa Innovative Solution. I build logos, animated websites, Meta/Google ad funnels, SEO/AEO/GEO growth, and Meesho/Justdial listings.",
    tagline: "Digital Marketing · Web Development · Growth",
    philosophy: "Web Developer by logic. Digital Marketer by strategy. Creator by passion.",
    statusBadge: "Available for Full-Time Roles & Freelance Projects",
    socials: {
      github: "https://github.com/rathiselva29",
      instagram: "https://instagram.com/rathii__selva",
      linkedin: "https://linkedin.com/in/ratthika-s29",
      whatsapp: "https://wa.me/917397732494"
    },
    metrics: [
      { label: "Degree CGPA", value: "8.2", sub: "Anna University CSE" },
      { label: "Ads & Traffic", value: "Meta / Google", sub: "High-ROI Funnels" },
      { label: "Modern Web", value: "< 0.8s", sub: "Edge Animated Sites" },
      { label: "Creatives & Art", value: "30+", sub: "Artika Creations" }
    ],
    certifications: [
      {
        title: "English Typewriting — Junior Level",
        issuer: "Department of Technical Education",
        description: "High keyboard typing speed, documentation precision, and accurate business reporting."
      },
      {
        title: "Zone Level Handball Champion (Under 17)",
        issuer: "School Sports Zone Board",
        description: "Exemplified leadership, high athletic endurance, and proactive strategic teamwork under pressure."
      },
      {
        title: "Drone Technology Skill Development",
        issuer: "Jet Aerospace",
        description: "Hands-on UAV avionics, hardware telemetry, and automated flight mechanics."
      }
    ]
  },

  avengers: [
    {
      id: "iron-man",
      name: "Iron Man",
      alterEgo: "Tony Stark",
      symbol: "Arc Reactor",
      sectionId: "hero",
      sectionName: "Home & Command Deck",
      roleMapping: "High-Tech Web Development & Growth Architecture",
      quote: "I am Iron Man. Sometimes you gotta run before you can walk.",
      color: "#B91C1C",
      accent: "#F59E0B",
      bgGlow: "rgba(239, 68, 68, 0.15)",
      badge: "Tech Architect"
    },
    {
      id: "captain-america",
      name: "Captain America",
      alterEgo: "Steve Rogers",
      symbol: "Vibranium Shield",
      sectionId: "about",
      sectionName: "About Me & Credentials",
      roleMapping: "Identity, Academic Rigor & Work Ethic",
      quote: "I can do this all day. Whatever it takes.",
      color: "#1D4ED8",
      accent: "#E2E8F0",
      bgGlow: "rgba(37, 99, 235, 0.15)",
      badge: "The First Avenger"
    },
    {
      id: "spider-man",
      name: "Spider-Man",
      alterEgo: "Peter Parker",
      symbol: "Web Shooter",
      sectionId: "projects",
      sectionName: "Projects & Artika Gallery",
      roleMapping: "Responsive Web Development & Creative Artika Gallery",
      quote: "With great power comes great responsibility.",
      color: "#DC2626",
      accent: "#2563EB",
      bgGlow: "rgba(220, 38, 38, 0.15)",
      badge: "Web-Slinger"
    },
    {
      id: "thor",
      name: "Thor",
      alterEgo: "God of Thunder",
      symbol: "Mjolnir",
      sectionId: "marketing",
      sectionName: "Digital Marketing & Web Development",
      roleMapping: "Odin-Force Digital Marketing & Modern Web Development",
      quote: "Bring me Thanos!",
      color: "#F59E0B",
      accent: "#38BDF8",
      bgGlow: "rgba(245, 158, 11, 0.16)",
      badge: "God of Thunder"
    },
    {
      id: "hulk",
      name: "The Hulk",
      alterEgo: "Bruce Banner",
      symbol: "Gamma Core",
      sectionId: "skills",
      sectionName: "Skills & Technical Stack",
      roleMapping: "Python ML, Node.js Throughput & Hands-on Coding",
      quote: "That's my secret, Cap: I'm always building. Computational power unchained.",
      color: "#10B981",
      accent: "#84CC16",
      bgGlow: "rgba(16, 185, 129, 0.15)",
      badge: "Heavy Compute"
    },
    {
      id: "hawkeye",
      name: "Hawkeye",
      alterEgo: "Clint Barton",
      symbol: "Bullseye Arrow",
      sectionId: "services",
      sectionName: "Packages & Services",
      roleMapping: "Bullseye Client Packages & High-Converting Funnels",
      quote: "I played 18, shot 18. I just can't seem to miss.",
      color: "#7C3AED",
      accent: "#FBBF24",
      bgGlow: "rgba(124, 58, 237, 0.15)",
      badge: "Bullseye Delivery"
    },
    {
      id: "loki",
      name: "Loki",
      alterEgo: "God of Stories",
      symbol: "Timeline Loom",
      sectionId: "contact",
      sectionName: "Timeline Convergence Hub",
      roleMapping: "Gathering Every Brand, Skill & Story Into One Nexus",
      quote: "I know what kind of God I need to be — for you, for all of us.",
      color: "#10B981",
      accent: "#FBBF24",
      bgGlow: "rgba(16, 185, 129, 0.16)",
      badge: "God of Stories"
    }
  ],

  projects: [
    {
      id: "vy-enterprises",
      title: "VY Enterprises",
      subtitle: "B2B Wholesale Eco Tableware Portal",
      companyType: "Eco-Friendly Areca Palm Leaf Biodegradable Tableware Manufacturer & Exporter",
      category: "business",
      bannerImage: vyEnterprisesBanner,
      description: "A comprehensive B2B wholesale digital platform and lead generation engine for export-grade areca palm leaf dinnerware, plates, bowls, and sustainable packaging.",
      problem: "The client was a regional tableware manufacturer relying solely on offline distributors with zero Google presence, missing high-ticket export RFQ inquiries from international buyers.",
      solution: "Engineered a responsive commercial web portal with custom brand logo, full product dimension matrices, Google Search Console indexing, local SEO ranking, and direct 1-click WhatsApp RFQ funnels.",
      deliverables: [
        "Brand identity: clean eco-leaf vector logo & brand typography",
        "Edge-deployed high-speed commercial catalog website (<0.8s load)",
        "Direct WhatsApp click-to-chat inquiry funnel for instant RFQs",
        "Google Search Console & Regional B2B organic search architecture",
        "Justdial & regional directory integration for domestic inquiries"
      ],
      results: "Achieved top 3 regional Google search positions for eco areca tableware inquiries and generated over 140+ qualified domestic & export WhatsApp lead requests.",
      liveUrl: "https://vy-enterprises.client.live",
      highlights: [
        "Interactive B2B product dimension matrix & bulk quotation engine",
        "1-Click instant WhatsApp RFQ funnel for export inquiries",
        "Google Search Console & Regional organic B2B SEO architecture",
        "100% responsive edge-rendered interface with sub-second page loads"
      ],
      techStack: ["React 19", "Tailwind CSS", "WhatsApp Business API", "Google Search Console", "Local SEO"],
      avengerNote: "Spider-Man & Hawkeye Precision: Designed for frictionless B2B ordering and zero-bounce customer engagement."
    },
    {
      id: "artika-creations",
      title: "Artika Creations",
      subtitle: "Art Studio, Gallery & Custom Keepsakes",
      companyType: "Luxury Handcrafted Resin Art, Canvas Paintings & Celebration Keepsake Studio",
      category: "art",
      bannerImage: artikaCreationsBanner,
      description: "Flagship art-business website and brand identity system. Built to showcase handcrafted resin art, acrylic canvases, celebration keepsakes, and manage client commission flows.",
      problem: "Traditional art commissions suffered from high customer drop-off on Instagram DMs due to messy price inquiries and lack of high-resolution artwork inspection.",
      solution: "Built an immersive digital gallery storefront with custom boutique branding, interactive artwork inspection modals, commission request forms, and multi-channel order routing.",
      deliverables: [
        "Complete visual identity: Boutique shopping-bag logo & pastel luxury theme",
        "Mobile-first responsive digital gallery showcasing 30+ resin & canvas artworks",
        "Direct commission flow with 24-48 hour rapid dispatch tracking",
        "Meesho seller catalog onboarding & social media ad banners"
      ],
      results: "Over 30+ custom pieces successfully commissioned and sold; client retention rate reached 65% with seamless direct WhatsApp checkout.",
      liveUrl: "https://artika-creations.vercel.app",
      highlights: [
        "Immersive digital gallery with high-resolution artwork inspection",
        "Custom commission request workflow with instant inquiry routing",
        "Complete visual identity: bespoke typography, emblem, and packaging",
        "Dual craft presentation: Where Code Meets Art"
      ],
      techStack: ["React.js", "Tailwind CSS", "Vercel", "JavaScript", "Responsive UI"],
      avengerNote: "Peter Parker Creative Soul: Demonstrating that modern developers can be passionate fine artists."
    },
    {
      id: "habitflow",
      title: "To-Do-Habits (HabitFlow)",
      subtitle: "Daily Habit Tracking & Streak Engine",
      companyType: "Productivity, Daily Routine & Wellness Progressive Web Application (PWA)",
      category: "pwa",
      bannerImage: habitflowAppBanner,
      description: "A high-performance productivity application engineered to help users build enduring daily routines, track streak analytics, and manage task matrices with offline local state persistence.",
      problem: "Most habit apps require continuous internet connectivity, heavy monthly subscriptions, and slow cloud sync that frustrates daily check-ins.",
      solution: "Engineered an offline-first Progressive Web App (PWA) with client-side IndexedDB caching, algorithmic streak calculations, and Android APK packaging for mobile use.",
      deliverables: [
        "Minimalist checkmark grid icon & dark emerald productivity design system",
        "Offline-capable PWA with zero-latency service worker caching",
        "Daily check-in matrix with streak calculations and milestone awards",
        "Android APK build ready for standalone smartphone installation"
      ],
      results: "100% offline functionality with 0.0s cloud sync delay and sub-second cold starts across both desktop browsers and Android smartphones.",
      liveUrl: "https://to-do-habits-delta.vercel.app",
      highlights: [
        "Algorithmic daily streak calculations with zero server latency",
        "Full Progressive Web App (PWA) compliance with Android APK build",
        "Local IndexedDB persistence for complete offline functionality",
        "Gamified milestone achievements with fluid 60fps micro-interactions"
      ],
      techStack: ["React.js", "Tailwind CSS", "IndexedDB", "PWA / Service Worker", "Android APK"],
      avengerNote: "Captain America Discipline: Built for consistent daily habits that forge superhuman focus."
    },
    {
      id: "loveloop",
      title: "LoveLoop / LuvLoop",
      subtitle: "Celebration, Memory Timelines & Keepsakes",
      companyType: "Bespoke Digital Greeting, Memory Timelines & Romantic Celebration Platform",
      category: "art",
      bannerImage: loveloopKeepsakeBanner,
      description: "Bespoke personalized digital keepsake suite crafted for intimate celebrations, anniversary memories, secret surprise reveals, and secure digital greeting experiences.",
      problem: "Physical greeting cards are easily discarded and lack multimedia memories, audio songs, and interactive surprises for special relationship milestones.",
      solution: "Created an interactive storytelling web application with passcode-protected surprise reveals, background music synchronization, and glowing starlight visual design.",
      deliverables: [
        "3D ribbon infinity heart logo mark & romantic magenta-to-purple gradient theme",
        "Interactive milestone memory timeline with background audio sync",
        "Secret passcode reveal flow for personalized surprise messages",
        "Mobile-optimized keepsake cards easily shareable via WhatsApp link"
      ],
      results: "Delivered heartfelt interactive memory celebrations for over 25+ client milestones with zero audio desync or layout shifts.",
      liveUrl: "https://loveloop-app.client.live",
      highlights: [
        "Interactive memory timelines with audio synchronization",
        "Secret passcode-protected surprise reveal flows",
        "Custom romantic watercolor & starlight visual aesthetics",
        "Cross-device mobile-optimized celebration card experience"
      ],
      techStack: ["React", "CSS Keyframes", "Web Audio Sync", "Motion Design", "Responsive Layout"],
      avengerNote: "Stark Heart & Soul: A testament to how digital experiences can evoke deep human emotion."
    },
    {
      id: "women-safety-iot",
      title: "Women Safety System Using IoT",
      subtitle: "Hardware Telemetry & Emergency Alert Wearable",
      companyType: "Embedded IoT Smart Hardware & Emergency Distress Beacon Research Project",
      category: "iot",
      bannerImage: womenSafetyIotBanner,
      description: "Developed an IoT-based women safety system for rapid emergency assistance and real-time safety monitoring. Automatically detects emergency conditions and triggers instant alerts to predefined contacts.",
      problem: "Smartphone-based panic buttons require unlocking screens and launching apps, which is impossible during immediate physical distress or dangerous situations.",
      solution: "Designed a discrete wearable hardware prototype using an ESP8266 microcontroller and GPS sensor that transmits instant coordinates to emergency contacts with a single button press.",
      deliverables: [
        "ESP8266 microcontroller circuit with instant hardware panic trigger",
        "Real-time GPS coordinate telemetry broadcast via cloud gateway",
        "Automated SOS alert transmission via SMS and HTTP webhook relays",
        "Compact wearable prototype with low-power sensor integration"
      ],
      results: "Trigger-to-alert delivery benchmarked at under 1.8 seconds with accurate GPS coordinates dispatched simultaneously to 3 predefined emergency guardians.",
      highlights: [
        "ESP8266 microcontroller circuit with instant hardware panic trigger",
        "Real-time GPS coordinate telemetry broadcast via cloud gateway",
        "Automated SOS alert transmission via SMS and HTTP webhook relays",
        "Compact wearable prototype with low-power sensor integration"
      ],
      techStack: ["ESP8266 Microcontroller", "Python", "Sensors & GPS", "IoT Cloud Gateway", "C++"],
      avengerNote: "Hulk & Black Widow Defense: Engineering resilient technology that protects and empowers lives."
    }
  ] as ProjectItem[],

  packages: [
    {
      level: "LEVEL 01 · STARTER",
      title: "Business Starter",
      tagline: "For local shops, clinics & small brands launching their digital journey.",
      targetAudience: "Clinics, salons, local retail, personal brands & emerging services",
      deliverables: [
        "Custom responsive business website (Up to 5 sections)",
        "Brand identity kickstart: Custom logo design & favicon placement",
        "1-Click WhatsApp direct chat & lead capture button",
        "Google Search Console setup & sitemap submission",
        "Google Business Profile & Google Maps verification guidance",
        "On-page SEO (Meta tags, keywords, mobile speed optimization)",
        "Fast cloud hosting deployment on Vercel / Netlify"
      ],
      whatsappMessage: "Hi Cillian Murply! I am interested in the Business Starter Package for my business. Let's discuss scope and timeline."
    },
    {
      level: "LEVEL 02 · GROWTH",
      title: "Business Growth",
      popular: true,
      tagline: "For established businesses seeking stronger visibility & inbound customer inquiries.",
      targetAudience: "Growing brands, B2B exporters, consulting agencies & regional companies",
      deliverables: [
        "High-performance multi-page or rich animated single-page web app",
        "Complete visual brand refresh (Typography, custom icons & banners)",
        "Social media development & launch creative assets (5+ Banners)",
        "Dedicated product / service catalog showcase with inquiry matrix",
        "Strategic WhatsApp & form lead generation funnels",
        "Comprehensive technical SEO, AEO & Google indexing optimization",
        "Google Maps / Local search ranking positioning",
        "Meesho & Justdial platform catalog integration guidance",
        "Mobile-first cross-device testing & 60fps performance optimization"
      ],
      whatsappMessage: "Hi Cillian Murply! I would like to get started with the Business Growth Package to scale my company's digital presence."
    },
    {
      level: "LEVEL 03 · COMPLETE",
      title: "Complete Digital Presence",
      tagline: "End-to-end digital authority, bespoke engineering & continuous creative support.",
      targetAudience: "Serious enterprises, international ventures & scaling brands",
      deliverables: [
        "Premium bespoke web application with custom superhero/interactive UI",
        "End-to-end brand system (Logo guidelines, digital stationery & decks)",
        "Full digital product catalog & interactive quote builder",
        "Omni-channel lead capture (WhatsApp, encrypted forms, direct email)",
        "Advanced SEO foundation, structured schema markup & AEO/GEO optimization",
        "Social media identity suite (Banners, posters, story templates)",
        "Ongoing creative & technical engineering retainer",
        "Custom API integrations & database architectures"
      ],
      whatsappMessage: "Hi Cillian Murply! Let's collaborate on the Complete Digital Presence Package for full-scale digital transformation."
    }
  ],

  skills: [
    { name: "Digital Marketing & Ads", level: 94, category: "Design & SEO", description: "Meta/Google paid ads, high-converting lead funnels, ROI tracking" },
    { name: "Technical SEO, AEO & GEO", level: 93, category: "Design & SEO", description: "Google Search Console, ChatGPT/AI search citations, schema" },
    { name: "Brand Identity & Logo Design", level: 92, category: "Design & SEO", description: "Logos, app icons, color systems, ad banners, typography" },
    { name: "Platform Growth (Meesho/Justdial)", level: 90, category: "Design & SEO", description: "B2B listings, Google Business Profile, local ranking" },
    { name: "Modern Web Development", level: 92, category: "Frontend", description: "React 19, TypeScript, Tailwind, 60fps animations, mobile PWAs" },
    { name: "AI Tools Arsenal", level: 92, category: "AI & Tools", description: "ChatGPT, Gemini, Midjourney, Canva AI, prompt workflows" },
    { name: "Hands-on VS Code & GitHub", level: 90, category: "AI & Tools", description: "Clean code architecture, git branches, Vercel deployments" },
    { name: "Node.js & REST APIs", level: 82, category: "Backend", description: "RESTful endpoints, webhooks, authentication, WhatsApp APIs" },
    { name: "Python & Machine Learning", level: 82, category: "Programming", description: "Data preprocessing, feature normalization, predictive models" },
    { name: "Database Systems", level: 80, category: "Backend", description: "MySQL, PostgreSQL, Firebase relational schemas" }
  ],

  journey: [
    {
      period: "JAN 2026 – PRESENT",
      title: "Co-Founder | Web Development & Digital Solutions",
      organization: "SoRa Innovative Solution",
      location: "Neyveli, Tamil Nadu, India",
      points: [
        "Manage digital marketing, branding, and web development for businesses and personal brands.",
        "Execute Meta Ads, SEO/AEO search optimization, and Google Business Profile indexing.",
        "Build animated websites, business portfolios, and high-converting customer lead funnels.",
        "Coordinate client projects from initial brand identity to cloud deployment."
      ],
      tags: ["Digital Marketing", "Web Development", "Meta Ads", "SEO", "UI/UX", "Client Solutions"],
      heroTheme: "iron-man"
    },
    {
      period: "2022 – 2026",
      title: "B.E. Computer Science and Engineering",
      organization: "MAM College of Engineering (Anna University)",
      location: "Trichy, Tamil Nadu, India",
      points: [
        "Graduated with distinction: 8.2 CGPA in Computer Science & Engineering.",
        "Specialized coursework in Web Technologies, Software Engineering, DBMS, and Operating Systems.",
        "Active leader in student innovation competitions and creative digital initiatives."
      ],
      tags: ["8.2 CGPA", "Computer Science", "Algorithms", "Web Architecture", "Anna University"],
      heroTheme: "captain-america"
    },
    {
      period: "FEB 2025",
      title: "Web Development Intern",
      organization: "CodeBind Tech",
      location: "Trichy, Tamil Nadu",
      points: [
        "Engineered responsive user-friendly website layouts and interactive components.",
        "Managed version control using Git and GitHub in a collaborative developer environment.",
        "Created modern landing pages using HTML5, CSS3, JavaScript, and developer tooling."
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub", "Responsive Design"],
      heroTheme: "spider-man"
    },
    {
      period: "JUL 2024 – AUG 2024",
      title: "Web Development Intern",
      organization: "The Mind IT",
      location: "Remote / Tamil Nadu",
      points: [
        "Developed responsive web applications with modern frontend and backend technologies.",
        "Built reusable UI components and integrated RESTful APIs.",
        "Optimized website load times, accessibility, and cross-browser consistency."
      ],
      tags: ["React.js", "Node.js", "JavaScript", "REST APIs", "Performance Tuning"],
      heroTheme: "black-widow"
    },
    {
      period: "MAR 2024 – APR 2024",
      title: "AI & Machine Learning Intern",
      organization: "NoviTech",
      location: "Trichy, Tamil Nadu",
      points: [
        "Executed structured data preprocessing and feature normalization routines in Python.",
        "Implemented foundational machine learning classification and predictive modeling algorithms.",
        "Analyzed datasets for algorithmic efficiency and model validation."
      ],
      tags: ["Python", "Machine Learning", "Data Preprocessing", "Data Analysis"],
      heroTheme: "hulk"
    }
  ]
};
