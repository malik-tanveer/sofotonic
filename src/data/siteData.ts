export interface ServiceItem {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  tagline: string;
  shortDesc: string;
  description: string;
  iconName:
    | "Globe"
    | "Smartphone"
    | "Palette"
    | "Share2"
    | "TrendingUp"
    | "ShoppingBag"
    | "Layers";
  highlights: string[];
  features: { title: string; detail: string }[];
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export interface ProjectItem {
  slug: string;
  path: string;
  name: string;
  category: string;
  tagline: string;
  shortDesc: string;
  overview: string;
  purpose: string;
  keyFeatures: string[];
  highlights: { title: string; description: string }[];
  audience: string[];
  techStack: string[];
  statusLabel: string;
  liveUrl?: string;
}

export interface FaqItem {
  id: string;
  category: "General" | "Services" | "Projects" | "Pricing" | "Support";
  question: string;
  answer: string;
}

export const BRAND = {
  name: "Sofotonic",
  founder: "Tanveer",
  tagline: "From Ideas to Powerful Digital Products",
  description:
    "Sofotonic is an independent digital studio that builds modern websites, scalable applications, and useful digital products for businesses.",
  footerDescription:
    "An independent digital studio building modern websites, applications, and useful digital products.",
  email: "mtanveerdev.33@gmail.com",
  phone: "+92 325 7048768",
  phoneHref: "tel:+923257048768",
  whatsappHref: "https://wa.me/923257048768",
  location: "Karachi, Pakistan",
  siteUrl: "https://sofotonic.com",
  social: [
    { label: "GitHub", href: "https://github.com/malaik-tanveer" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/",
    },
    { label: "Portfolio", href: "https://tanveer-49ddc.web.app/" },
  ],
};

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We clarify your business goals, target users, core requirements, and technical constraints before writing code.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We define the site architecture, feature scope, milestones, and technology stack for predictable delivery.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We craft clean interfaces, wireframes, and responsive layouts focused on readability and effortless navigation.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We build fast, maintainable, and scalable frontends and backends with clean code and modern standards.",
  },
  {
    step: "05",
    title: "Test",
    description:
      "We verify responsiveness, accessibility, browser compatibility, forms, and performance across devices.",
  },
  {
    step: "06",
    title: "Launch",
    description:
      "We deploy your website or product smoothly with SEO essentials, metadata, and post-launch support.",
  },
];

export const WHY_CHOOSE_SOFOTONIC = [
  {
    title: "Modern Technologies",
    description:
      "Built with proven, current frameworks like React, TypeScript, Next.js, and Tailwind CSS for long-term maintainability.",
  },
  {
    title: "Responsive Design",
    description:
      "Every layout adapts cleanly across desktop monitors, tablets, and mobile phones without broken grids or clipped text.",
  },
  {
    title: "User-Focused Development",
    description:
      "Clear navigation, intuitive user flows, and accessible interactions designed around real visitors and customers.",
  },
  {
    title: "Performance Optimization",
    description:
      "Lightweight assets, clean markup, and fast loading times that improve user experience and search visibility.",
  },
  {
    title: "Scalable Solutions",
    description:
      "Structured architectures that let your website, store, or web application grow as your business expands.",
  },
  {
    title: "Reliable Communication",
    description:
      "Direct communication with Tanveer from initial discovery through launch—no confusing handoffs or guesswork.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-development",
    path: "/services/web-development",
    title: "Website Development",
    shortTitle: "Website Development",
    tagline: "Fast, responsive websites and custom web applications built for clarity and growth.",
    shortDesc:
      "Responsive websites, React and Next.js applications, business sites, and SEO-friendly architecture.",
    description:
      "We design and engineer modern websites and custom web applications tailored to your business goals. Whether you need a clean company website, a product landing page, or an interactive React/Next.js web app, every build prioritizes speed, responsiveness, and search readiness.",
    iconName: "Globe",
    highlights: [
      "Responsive websites",
      "React and Next.js development",
      "Business websites",
      "Custom web applications",
      "Performance optimization",
      "SEO-friendly structure",
    ],
    features: [
      {
        title: "Responsive Websites",
        detail: "Fluid layouts engineered for mobile, tablet, and desktop screens with consistent visual hierarchy.",
      },
      {
        title: "React & Next.js Development",
        detail: "Component-driven interfaces with TypeScript, clean routing, and maintainable state management.",
      },
      {
        title: "Business Websites",
        detail: "Professional digital homes that present your services, products, and contact channels clearly.",
      },
      {
        title: "Custom Web Applications",
        detail: "Interactive dashboards, portals, and workflow tools built around your specific operations.",
      },
      {
        title: "Performance Optimization",
        detail: "Clean bundle structure, optimized assets, and fast initial rendering.",
      },
      {
        title: "SEO-Friendly Structure",
        detail: "Semantic HTML, proper heading hierarchy, metadata, sitemaps, and clean URL structures.",
      },
    ],
    benefits: [
      "Strong first impression with clean, modern software aesthetics",
      "Higher mobile usability and lower bounce rates",
      "Maintainable codebase ready for future features",
      "Search-ready technical foundation from day one",
    ],
    process: [
      { step: "Scope & Sitemap", detail: "Define pages, user journeys, and core functionality." },
      { step: "UI & Component Build", detail: "Develop responsive layouts with accessible, reusable components." },
      { step: "Integration & SEO", detail: "Connect forms, APIs, metadata, and performance checks." },
      { step: "QA & Deployment", detail: "Test across viewports and deploy to production hosting." },
    ],
    faqs: [
      {
        q: "What technologies do you use for web development?",
        a: "We primarily build with React, Next.js, TypeScript, Tailwind CSS, and modern web standards, choosing the right fit for your project's complexity.",
      },
      {
        q: "Will my website work properly on mobile phones?",
        a: "Yes. Every website is designed mobile-first and tested across mobile, tablet, and desktop breakpoints.",
      },
      {
        q: "Can you upgrade an existing website instead of starting over?",
        a: "Yes. We inspect your existing codebase and content first, preserving what works while upgrading layout, performance, and functionality.",
      },
    ],
    relatedSlugs: ["branding-design", "ecommerce-solutions", "digital-marketing-seo"],
  },
  {
    slug: "mobile-app-development",
    path: "/services/mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile App Development",
    tagline: "Cross-platform iOS and Android applications engineered for usability and scale.",
    shortDesc:
      "Cross-platform apps, iOS and Android solutions, backend integration, and scalable architecture.",
    description:
      "Sofotonic builds practical, user-friendly mobile applications that run smoothly on both iOS and Android. From product concept and interface design to backend API integration, we focus on reliable performance and clean user journeys.",
    iconName: "Smartphone",
    highlights: [
      "Cross-platform applications",
      "iOS and Android solutions",
      "Backend integration",
      "User-friendly interfaces",
      "Scalable application architecture",
    ],
    features: [
      {
        title: "Cross-Platform Applications",
        detail: "Shared codebases that deliver consistent experiences across iOS and Android efficiently.",
      },
      {
        title: "iOS & Android Solutions",
        detail: "Platform-aware navigation, touch targets, and responsive layouts for different screen sizes.",
      },
      {
        title: "Backend Integration",
        detail: "Secure REST/API connections, authentication flows, cloud databases, and real-time sync.",
      },
      {
        title: "User-Friendly Interfaces",
        detail: "Clean mobile screens designed to minimize friction and keep core actions effortless.",
      },
      {
        title: "Scalable Architecture",
        detail: "Modular app structure built to support new features and growing user bases.",
      },
    ],
    benefits: [
      "Faster time to market with unified cross-platform development",
      "Consistent user experience across iOS and Android devices",
      "Clean API and database integration tailored to your product",
      "Maintainable architecture ready for ongoing iteration",
    ],
    process: [
      { step: "Product Discovery", detail: "Map user roles, core screens, and data requirements." },
      { step: "Prototype & UX", detail: "Design intuitive mobile flows and navigation patterns." },
      { step: "App & API Build", detail: "Develop screens, state management, and backend integration." },
      { step: "Testing & Release", detail: "Verify device behavior, edge cases, and store readiness." },
    ],
    faqs: [
      {
        q: "Do you build for both iOS and Android?",
        a: "Yes. We focus on cross-platform development so your application can serve both iOS and Android users from a unified architecture.",
      },
      {
        q: "Can you connect the mobile app to an existing backend or web dashboard?",
        a: "Yes. We integrate mobile apps with existing APIs, Firebase/cloud backends, or custom web platforms.",
      },
    ],
    relatedSlugs: ["web-development", "branding-design", "ecommerce-solutions"],
  },
  {
    slug: "branding-design",
    path: "/services/branding-design",
    title: "Graphic Design & UI/UX",
    shortTitle: "Graphic Design & UI/UX",
    tagline: "Cohesive brand identities, logos, wireframes, and modern interface design systems.",
    shortDesc:
      "Brand identity, logo design, UI/UX design, wireframes, prototypes, and cohesive design systems.",
    description:
      "Clear design builds trust before a visitor reads a single paragraph. We craft intentional brand identities, clean logos, structured wireframes, interactive prototypes, and scalable UI/UX design systems that make digital products intuitive and memorable.",
    iconName: "Palette",
    highlights: [
      "Brand identity",
      "Logo design",
      "UI/UX design",
      "Wireframes",
      "Prototypes",
      "Design systems",
    ],
    features: [
      {
        title: "Brand Identity",
        detail: "Cohesive color palettes, typography pairings, and visual guidelines for digital consistency.",
      },
      {
        title: "Logo Design",
        detail: "Distinctive, versatile brand marks built to look sharp at favicon size and full header scale.",
      },
      {
        title: "UI/UX Design",
        detail: "User-centered layouts that prioritize readability, contrast, and clear calls to action.",
      },
      {
        title: "Wireframes",
        detail: "Low- and mid-fidelity structural layouts to validate page flow before visual polish.",
      },
      {
        title: "Interactive Prototypes",
        detail: "Clickable screen flows to test user journeys and gather feedback early.",
      },
      {
        title: "Design Systems",
        detail: "Reusable buttons, cards, form controls, and spacing rules for consistent product growth.",
      },
    ],
    benefits: [
      "Consistent visual identity across website, product, and social channels",
      "Clearer user journeys that reduce confusion and support requests",
      "Faster development handoff with structured design systems",
      "Strong contrast and accessible typography",
    ],
    process: [
      { step: "Brand & User Research", detail: "Understand your audience, tone, and visual positioning." },
      { step: "Wireframing", detail: "Establish layout hierarchy and content structure." },
      { step: "Visual Design", detail: "Apply brand colors, typography, and component styling." },
      { step: "System Handoff", detail: "Deliver clean assets, guidelines, and interactive prototypes." },
    ],
    faqs: [
      {
        q: "Can you design a UI/UX system before development starts?",
        a: "Yes. We can deliver wireframes, prototypes, and a complete UI design system first, or combine design and development into one studio workflow.",
      },
      {
        q: "Do you work with existing brand logos and colors?",
        a: "Yes. If you already have a logo and palette, we build a clean, modern system around them while preserving brand recognition.",
      },
    ],
    relatedSlugs: ["web-development", "social-media-management", "wordpress-shopify"],
  },
  {
    slug: "social-media-management",
    path: "/services/social-media-management",
    title: "Social Media Management",
    shortTitle: "Social Media Management",
    tagline: "Structured content planning, creative execution, and consistent audience growth.",
    shortDesc:
      "Content planning, content creation, posting strategy, audience growth, and performance tracking.",
    description:
      "Maintain an active, professional brand presence without scrambling for what to post next. We help businesses plan content calendars, create cohesive visual posts, refine posting schedules, and track audience engagement over time.",
    iconName: "Share2",
    highlights: [
      "Content planning",
      "Content creation",
      "Posting strategy",
      "Audience growth",
      "Performance tracking",
    ],
    features: [
      {
        title: "Content Planning",
        detail: "Structured monthly content themes aligned with your products, launches, and audience interests.",
      },
      {
        title: "Content Creation",
        detail: "On-brand graphics, clear copywriting, and product showcases tailored to each platform.",
      },
      {
        title: "Posting Strategy",
        detail: "Consistent publishing cadence and format mix designed for steady visibility.",
      },
      {
        title: "Audience Growth",
        detail: "Organic community engagement and brand positioning that attracts relevant followers.",
      },
      {
        title: "Performance Tracking",
        detail: "Clear reporting on reach, engagement, and content types that resonate best.",
      },
    ],
    benefits: [
      "Consistent, professional brand voice across social platforms",
      "Time saved from planning and designing posts in-house",
      "Better alignment between social content and website campaigns",
      "Clear insights into what content drives engagement",
    ],
    process: [
      { step: "Channel Audit", detail: "Review current profiles, messaging, and visual consistency." },
      { step: "Content Calendar", detail: "Plan topics, formats, and publishing frequency." },
      { step: "Design & Copy", detail: "Produce cohesive graphics and clear captions." },
      { step: "Review & Refine", detail: "Track metrics and adjust topics based on performance." },
    ],
    faqs: [
      {
        q: "Do you create both the visuals and the captions?",
        a: "Yes. We handle visual post design, caption copywriting, and content scheduling strategy together so everything stays on-brand.",
      },
      {
        q: "Can social media management align with my website launch?",
        a: "Absolutely. We coordinate launch announcements, product highlights, and traffic-driving links directly with your website.",
      },
    ],
    relatedSlugs: ["digital-marketing-seo", "branding-design", "ecommerce-solutions"],
  },
  {
    slug: "digital-marketing-seo",
    path: "/services/digital-marketing-seo",
    title: "Digital Marketing & SEO",
    shortTitle: "Digital Marketing & SEO",
    tagline: "Measurable search visibility, targeted campaigns, and conversion-focused analytics.",
    shortDesc:
      "SEO optimization, search engine visibility, paid advertising, analytics, and conversion tracking.",
    description:
      "A great website only works when the right people can find it. We combine technical SEO, on-page optimization, targeted paid advertising, and clean analytics tracking so you can grow traffic and measure real conversions.",
    iconName: "TrendingUp",
    highlights: [
      "SEO optimization",
      "Search engine visibility",
      "Paid advertising",
      "Analytics",
      "Conversion tracking",
    ],
    features: [
      {
        title: "SEO Optimization",
        detail: "On-page structure, metadata, semantic headings, internal linking, and page speed improvements.",
      },
      {
        title: "Search Engine Visibility",
        detail: "Clean sitemaps, robots configuration, canonical URLs, and indexability best practices.",
      },
      {
        title: "Paid Advertising",
        detail: "Focused campaign setup and landing page alignment to capture high-intent visitors.",
      },
      {
        title: "Analytics Setup",
        detail: "Clear tracking of traffic sources, user behavior, and key landing page performance.",
      },
      {
        title: "Conversion Tracking",
        detail: "Measure form submissions, inquiries, and key actions so marketing decisions stay data-led.",
      },
    ],
    benefits: [
      "Stronger organic search foundation without gimmicks",
      "Clear visibility into which channels bring real inquiries",
      "Better landing page alignment for paid campaigns",
      "Ongoing improvements backed by real analytics",
    ],
    process: [
      { step: "Technical & SEO Audit", detail: "Identify indexing, metadata, speed, and content gaps." },
      { step: "On-Page Optimization", detail: "Refine structure, headings, links, and search snippets." },
      { step: "Campaign & Tracking", detail: "Set up analytics, conversion events, and ad campaigns." },
      { step: "Measure & Iterate", detail: "Review performance data and refine targeting." },
    ],
    faqs: [
      {
        q: "Do you optimize websites built by other developers too?",
        a: "Yes. We can audit and improve technical SEO, metadata, page speed, and analytics on existing websites.",
      },
      {
        q: "How do you measure marketing results?",
        a: "We configure analytics and conversion tracking around meaningful actions—such as contact inquiries, sign-ups, or store checkouts.",
      },
    ],
    relatedSlugs: ["web-development", "social-media-management", "ecommerce-solutions"],
  },
  {
    slug: "ecommerce-solutions",
    path: "/services/ecommerce-solutions",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce Solutions",
    tagline: "Conversion-focused online stores with smooth product management and secure checkout.",
    shortDesc:
      "Online stores, product management, secure payment integration, sales optimization, and custom builds.",
    description:
      "Launch or upgrade an online store designed to turn browsers into buyers. We build structured product catalogs, clean cart and checkout flows, secure payment integrations, and custom e-commerce experiences tailored to your inventory.",
    iconName: "ShoppingBag",
    highlights: [
      "Online stores",
      "Product management",
      "Secure payment integration",
      "Sales optimization",
      "Custom e-commerce development",
    ],
    features: [
      {
        title: "Online Stores",
        detail: "Clean storefronts with fast category browsing, search, and mobile-friendly product pages.",
      },
      {
        title: "Product Management",
        detail: "Organized catalogs with variants, pricing, stock status, and easy inventory updates.",
      },
      {
        title: "Secure Payment Integration",
        detail: "Reliable checkout flows integrated with trusted payment gateways.",
      },
      {
        title: "Sales Optimization",
        detail: "Clear product presentation, streamlined checkout steps, and reduced friction on mobile.",
      },
      {
        title: "Custom E-commerce Development",
        detail: "Tailored storefront features when off-the-shelf templates aren't enough.",
      },
    ],
    benefits: [
      "Smooth mobile shopping experience where most buyers browse",
      "Easy-to-manage product catalogs and order workflows",
      "Trustworthy design that supports higher checkout completion",
      "Flexible architecture for custom business rules",
    ],
    process: [
      { step: "Catalog & Flow Planning", detail: "Structure categories, variants, shipping, and payment rules." },
      { step: "Storefront Design", detail: "Design clean product cards, filters, and checkout UI." },
      { step: "Payment & Store Build", detail: "Implement catalog, cart, payments, and order handling." },
      { step: "Checkout Testing & Launch", detail: "Test full order flows before going live." },
    ],
    faqs: [
      {
        q: "Should I choose a custom e-commerce build or Shopify/WooCommerce?",
        a: "It depends on your catalog complexity and budget. We help you pick the best fit—and we build both custom storefronts and Shopify/WordPress stores.",
      },
      {
        q: "Can I manage products and orders myself after launch?",
        a: "Yes. We ensure you have a clean dashboard to update products, pricing, and orders without needing a developer for daily changes.",
      },
    ],
    relatedSlugs: ["wordpress-shopify", "web-development", "digital-marketing-seo"],
  },
  {
    slug: "wordpress-shopify",
    path: "/services/wordpress-shopify",
    title: "WordPress & Shopify",
    shortTitle: "WordPress & Shopify",
    tagline: "Custom themes, CMS setups, and reliable maintenance for easy content management.",
    shortDesc:
      "WordPress websites, Shopify stores, custom themes, CMS development, and ongoing maintenance.",
    description:
      "Need a website or online store your team can update effortlessly? We build clean WordPress websites and Shopify stores with custom themes, structured CMS fields, reliable plugin/app setups, and ongoing maintenance.",
    iconName: "Layers",
    highlights: [
      "WordPress websites",
      "Shopify stores",
      "Custom themes",
      "CMS development",
      "Website maintenance",
      "Easy content management",
    ],
    features: [
      {
        title: "WordPress Websites",
        detail: "Clean, fast WordPress builds structured for business sites, blogs, and service showcases.",
      },
      {
        title: "Shopify Stores",
        detail: "Conversion-ready Shopify storefronts with clean navigation, collections, and checkout setup.",
      },
      {
        title: "Custom Themes",
        detail: "Tailored theme styling and layouts that match your brand instead of generic templates.",
      },
      {
        title: "CMS Development",
        detail: "Organized content types and editable sections so you can publish updates confidently.",
      },
      {
        title: "Website Maintenance",
        detail: "Updates, backups, performance checks, and troubleshooting to keep your site healthy.",
      },
      {
        title: "Easy Content Management",
        detail: "Intuitive editing workflows with zero code required for day-to-day content updates.",
      },
    ],
    benefits: [
      "Update text, images, products, and blog posts yourself in minutes",
      "Avoid bloated, slow themes with clean, purposeful customization",
      "Dependable maintenance and technical support when you need it",
      "Fast launch timeline for content-driven websites and stores",
    ],
    process: [
      { step: "Platform & Scope", detail: "Confirm WordPress or Shopify setup, pages, and integrations." },
      { step: "Theme Customization", detail: "Build a clean, responsive layout aligned with your brand." },
      { step: "CMS & Content Setup", detail: "Configure collections, menus, SEO settings, and forms." },
      { step: "Handover & Support", detail: "Walk through content editing and provide ongoing maintenance." },
    ],
    faqs: [
      {
        q: "Will I be able to edit pages and products myself?",
        a: "Yes. Both WordPress and Shopify setups are structured so you can easily update text, images, blog posts, and products.",
      },
      {
        q: "Do you offer ongoing maintenance after launch?",
        a: "Yes. We provide maintenance support for updates, layout adjustments, and technical checks.",
      },
    ],
    relatedSlugs: ["ecommerce-solutions", "web-development", "branding-design"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "smartbiz-os",
    path: "/projects/smartbiz-os",
    name: "SmartBiz OS",
    category: "Business Management & Workspace Platform",
    tagline: "Unified business operations workspace for products, stock, customers, receipts, and sales analytics.",
    shortDesc:
      "A business management and workspace platform built to organize products, inventory, customer records, smart receipts, and sales insights in one place.",
    overview:
      "SmartBiz OS is an independent Sofotonic product designed for small and growing businesses that need a clean, structured workspace to manage daily operations without spreadsheet clutter.",
    purpose:
      "Many growing businesses juggle disconnected spreadsheets, manual receipts, and scattered customer notes. SmartBiz OS brings core operational workflows—catalog, stock tracking, customer management, receipts, and sales analytics—into one cohesive interface.",
    keyFeatures: [
      "Product catalog and stock level management",
      "Customer records and purchase history tracking",
      "Smart digital receipt generation",
      "Sales analytics and daily business overview",
      "Responsive workspace built with React and TypeScript",
      "Cloud-ready authentication and data sync architecture",
    ],
    highlights: [
      {
        title: "Inventory & Catalog Control",
        description: "Keep product listings, pricing, and stock quantities organized and easy to update.",
      },
      {
        title: "Smart Receipts & Sales Flow",
        description: "Generate clean, structured receipts and record transactions without manual formatting.",
      },
      {
        title: "Actionable Analytics",
        description: "Monitor sales activity and business trends from a clear operational dashboard.",
      },
    ],
    audience: [
      "Small retail and service businesses",
      "Independent shop owners and teams",
      "Businesses transitioning from manual spreadsheets",
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Firebase Auth", "Cloud Firestore"],
    statusLabel: "Sofotonic Product · Inquiry Available",
    // Explicitly no live website URL per project specification
  },
  // {
  //   slug: "estavo",
  //   path: "/projects/estavo",
  //   name: "ESTAVO",
  //   category: "Real Estate Marketplace & Property Management Platform",
  //   tagline: "Connecting property owners, tenants, agents, buyers, and sellers in one structured real estate platform.",
  //   shortDesc:
  //     "A real estate marketplace and property management platform built to streamline property listings, inquiries, and management workflows.",
  //   overview:
  //     "ESTAVO is a Sofotonic real estate platform built to bridge property discovery and day-to-day property management for everyone involved in the real estate lifecycle.",
  //   purpose:
  //     "Real estate workflows are often fragmented between listing portals and manual tenant or owner communication. ESTAVO unifies property discovery for buyers and renters with structured management tools for owners and agents.",
  //   keyFeatures: [
  //     "Structured property listings for sale and rent",
  //     "Dedicated workflows for owners, tenants, agents, buyers, and sellers",
  //     "Property search, filtering, and detailed property views",
  //     "Tenant and property management coordination",
  //     "Direct inquiry and communication pathways",
  //     "Responsive interface for browsing on mobile and desktop",
  //   ],
  //   highlights: [
  //     {
  //       title: "For Buyers & Sellers",
  //       description: "Clear property presentation, key specifications, and direct inquiry workflows.",
  //     },
  //     {
  //       title: "For Owners & Tenants",
  //       description: "Organized property records and streamlined communication for ongoing tenancy.",
  //     },
  //     {
  //       title: "For Real Estate Agents",
  //       description: "Centralized listing management and structured lead handling.",
  //     },
  //   ],
  //   audience: [
  //     "Property owners & landlords",
  //     "Tenants & renters",
  //     "Real estate agents & agencies",
  //     "Property buyers & sellers",
  //   ],
  //   techStack: ["React", "TypeScript", "Modern Web Architecture", "Responsive UI"],
  //   statusLabel: "Sofotonic Product",
  // },
  // {
  //   slug: "sofomsg",
  //   path: "/projects/sofomsg",
  //   name: "Sofomsg",
  //   category: "Privacy-Focused Secret Messaging Platform",
  //   tagline: "Share password-protected text and voice messages via private links and QR codes.",
  //   shortDesc:
  //     "A privacy-focused secret messaging web platform for sending password-protected text and voice messages with shareable links and QR codes.",
  //   overview:
  //     "Sofomsg is a focused privacy utility from Sofotonic designed for sharing sensitive or personal messages without leaving them exposed in standard chat threads.",
  //   purpose:
  //     "Sometimes you need to share a confidential note, credential, or personal voice message with an extra layer of access control. Sofomsg lets senders protect text or voice messages with a password and share access via a clean link or QR code.",
  //   keyFeatures: [
  //     "Password-protected text message creation",
  //     "Password-protected voice message recording and playback",
  //     "Instant shareable private links",
  //     "Built-in QR code generation for easy mobile sharing",
  //     "Clean, distraction-free reading and listening experience",
  //     "Privacy-first minimal user interface",
  //   ],
  //   highlights: [
  //     {
  //       title: "Text & Voice Protection",
  //       description: "Lock both written notes and recorded voice messages behind a sender-defined password.",
  //     },
  //     {
  //       title: "Links & QR Codes",
  //       description: "Share protected messages across devices with a single link or scannable QR code.",
  //     },
  //     {
  //       title: "Minimal & Fast",
  //       description: "Focused interface with zero clutter so creating and opening messages takes seconds.",
  //     },
  //   ],
  //   audience: [
  //     "Individuals sharing private notes or voice messages",
  //     "Teams exchanging sensitive one-time information",
  //     "Users who want simple link- and QR-based message access",
  //   ],
  //   techStack: ["React", "TypeScript", "Web Audio API", "QR Code Generation"],
  //   statusLabel: "Sofotonic Product",
  // },
  // {
  //   slug: "sofotonic-brief",
  //   path: "/projects/sofotonic-brief",
  //   name: "Sofotonic Brief",
  //   category: "News & AI-Based News Platform",
  //   tagline: "Clear, concise news reading powered by AI-assisted summarization and structured topic feeds.",
  //   shortDesc:
  //     "A news and AI-based news platform designed to help readers stay informed with concise summaries and organized topic coverage.",
  //   overview:
  //     "Sofotonic Brief is Sofotonic's news and AI-assisted briefing platform built for readers who want clarity over information overload.",
  //   purpose:
  //     "Modern news feeds are noisy and time-consuming. Sofotonic Brief organizes current stories into clean, scannable briefs using AI-assisted summarization so readers can understand key developments quickly.",
  //   keyFeatures: [
  //     "AI-assisted concise news summaries",
  //     "Clean, distraction-free reading layout",
  //     "Structured news categories and topic browsing",
  //     "Mobile-friendly card and article presentation",
  //     "Fast, lightweight web reading experience",
  //   ],
  //   highlights: [
  //     {
  //       title: "Concise AI Briefs",
  //       description: "Distills lengthy reporting into clear, readable key points without fluff.",
  //     },
  //     {
  //       title: "Organized Discovery",
  //       description: "Browse stories by topic in a calm, structured interface.",
  //     },
  //     {
  //       title: "Built for Readability",
  //       description: "High-contrast typography and clean spacing designed for comfortable reading.",
  //     },
  //   ],
  //   audience: [
  //     "Busy professionals seeking quick daily updates",
  //     "Readers who prefer structured, low-noise news",
  //     "Anyone interested in AI-assisted news summarization",
  //   ],
  //   techStack: ["React", "TypeScript", "AI Summarization Workflows", "Responsive UI"],
  //   statusLabel: "Sofotonic Product",
  // },
];

export const HELP_FAQS: FaqItem[] = [
  {
    id: "gen-1",
    category: "General",
    question: "What is Sofotonic?",
    answer:
      "Sofotonic is an independent digital studio founded by Tanveer. We build modern websites, scalable applications, and custom digital products for businesses, while developing our own independent software platforms.",
  },
  {
    id: "gen-2",
    category: "General",
    question: "Where is Sofotonic located and do you work with international clients?",
    answer:
      "Sofotonic is based in Karachi, Pakistan and collaborates with clients globally. Communication is handled directly via email, phone, and WhatsApp.",
  },
  {
    id: "srv-1",
    category: "Services",
    question: "What services does Sofotonic offer?",
    answer:
      "We offer Website Development, Mobile App Development, Graphic Design & UI/UX, Social Media Management, Digital Marketing & SEO, E-commerce Solutions, and WordPress & Shopify development.",
  },
  {
    id: "srv-2",
    category: "Services",
    question: "Can you redesign or upgrade an existing website?",
    answer:
      "Yes. We inspect your existing codebase, assets, and content first, preserve what is working, and upgrade the design, responsiveness, SEO structure, and functionality.",
  },
  {
    id: "srv-3",
    category: "Services",
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. We provide post-launch support, maintenance, and feature updates depending on your project's needs.",
  },
  {
    id: "prj-1",
    category: "Projects",
    question: "What are Sofotonic's own digital products?",
    answer:
      "Sofotonic develops four digital products: SmartBiz OS (business workspace platform), ESTAVO (real estate marketplace and property management), Sofomsg (privacy-focused secret messaging), and Sofotonic Brief (AI-based news platform).",
  },
  {
    id: "prj-2",
    category: "Projects",
    question: "How can I learn more or inquire about SmartBiz OS?",
    answer:
      "SmartBiz OS does not currently have a separate main website. You can view full details on the SmartBiz OS project page and reach out through our Contact page or WhatsApp for demos or inquiries.",
  },
  {
    id: "prc-1",
    category: "Pricing",
    question: "How does Sofotonic price projects?",
    answer:
      "Pricing depends on project scope, features, timeline, and platform requirements. After a short discovery discussion, we provide a clear proposal with defined deliverables before work begins.",
  },
  {
    id: "prc-2",
    category: "Pricing",
    question: "Do I need a huge budget to get started?",
    answer:
      "No. We work with startups, small businesses, and growing brands, and can structure projects in phases so you launch what matters most first.",
  },
  {
    id: "sup-1",
    category: "Support",
    question: "How do I start a project with Sofotonic?",
    answer:
      "You can fill out the form on our Contact or Get Started page, email mtanveerdev.33@gmail.com, or contact Tanveer on WhatsApp at +92 325 7048768.",
  },
  {
    id: "sup-2",
    category: "Support",
    question: "What is the fastest way to reach Sofotonic for urgent help?",
    answer:
      "For quick questions or urgent support, WhatsApp (+92 325 7048768) and email (mtanveerdev.33@gmail.com) are the fastest direct channels to reach Tanveer.",
  },
];
