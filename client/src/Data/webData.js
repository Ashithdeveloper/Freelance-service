export const FALLBACK_PROJECT_IMAGE =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format";

export const normalizeUrl = (url) => {
  if (!url || url === "#") return "#";
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
};

const webData = {
  heroSection: {
    title: "Ideas • Innovation • Impact",
    subtitle: "We Build Modern Web & Mobile Applications",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80&auto=format",
  },

  aboutSection: {
    aboutTitle: "Full-Stack Engineering & Digital Product Studio",
    aboutDescription:
      "At TechSentinels, we design and develop scalable web and mobile applications, enterprise admin dashboards, and custom software solutions using modern full-stack architectures. We help startups and growing businesses transform bold ideas into secure, high-impact digital products.",
  },

  services: [
    {
      _id: "1",
      title: "Business Website Development",
      description:
        "Professional, responsive company websites engineered for speed, technical SEO optimization, and seamless CMS integration.",
      icon: "Code",
      type: "website",
      isActive: true,
    },
    {
      _id: "2",
      title: "Custom Web Applications",
      description:
        "CRM systems, booking platforms, analytics dashboards, and multi-tenant SaaS products architected from the ground up.",
      icon: "LayoutDashboard",
      type: "webapp",
      isActive: true,
    },
    {
      _id: "3",
      title: "E-Commerce Applications",
      description:
        "High-converting online storefronts with secure payment gateways, inventory management, and real-time order tracking.",
      icon: "ShoppingCart",
      type: "ecommerce",
      isActive: true,
    },
    {
      _id: "4",
      title: "Mobile App UI & Backend",
      description:
        "Cross-platform React Native mobile experiences backed by secure, scalable APIs and real-time database synchronization.",
      icon: "Smartphone",
      type: "mobileapp",
      isActive: true,
    },
    {
      _id: "5",
      title: "Custom Software Solutions",
      description:
        "Tailor-made software systems for startups and enterprises built around your exact operational workflows.",
      icon: "Settings",
      type: "custom",
      isActive: true,
    },
  ],

  projects: [
    {
      _id: "1",
      title: "Advanced E-Commerce Application",
      description:
        "Modern online shopping platform with admin dashboard, order tracking, payment gateway integration, and real-time sales analytics.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: ["https://miro.medium.com/1*VNoETQG1aBwujmj9qMBbLQ.png"],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 25000,
      type: "ecommerce",
    },
    {
      _id: "2",
      title: "School Management System",
      description:
        "Complete ERP system for schools including student management, attendance tracking, exam reports, and centralized admin control.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://mir-s3-cdn-cf.behance.net/projects/404/31e824134274771.Y3JvcCwxMzA5LDEwMjQsODcsMA.jpg",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 30000,
      type: "erp",
    },
    {
      _id: "3",
      title: "Hospital Management Dashboard",
      description:
        "Web-based hospital management platform with patient records, doctor scheduling, billing workflows, and clinical analytics.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://www.mephics.co.tz/images/uploads/hospital_management_system_hms_dashboard.png",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 40000,
      type: "healthcare",
    },
    {
      _id: "4",
      title: "Restaurant Ordering System",
      description:
        "Online food ordering web app with dynamic menu management, live kitchen order tracking, and POS admin dashboard.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://trufflesystems.io/wp-content/uploads/truffle-pos_online-ordering_pos_kds.png",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 30000,
      type: "restaurant",
    },
    {
      _id: "5",
      title: "SaaS Subscription Platform",
      description:
        "Multi-tenant SaaS application featuring tiered subscription plans, automated billing integration, and role-based access control.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://icubetechnolabs.com/wp-content/uploads/2025/03/icube-blogs-1.png",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 15000,
      type: "saas",
    },
    {
      _id: "6",
      title: "Real Estate Property Platform",
      description:
        "Property listing marketplace with intelligent search filters, admin approval workflows, and verified user authentication.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://cdn.dribbble.com/userupload/31833259/file/original-6fcdf371f24c05beed22572ba3e74375.png?format=webp&resize=800x600&vertical=center",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 85000,
      type: "realestate",
    },
    {
      _id: "7",
      title: "Custom CRM System",
      description:
        "Enterprise CRM platform with sales pipeline tracking, lead management, automated reporting, and AI-assisted insights.",
      techStack: ["MERN Stack", "Next.js", "React Native", "AI Integration"],
      images: [
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 70000,
      type: "crm",
    },
    {
      _id: "8",
      title: "Mobile App Backend API",
      description:
        "High-security backend architecture powering mobile applications with JWT authentication, push notifications, and offline data sync.",
      techStack: ["MERN Stack", "Next.js", "React Native"],
      images: [
        "https://cdn.dribbble.com/userupload/11363173/file/original-4cdec4411c881f750b6911b86183834f.png?resize=800x0",
      ],
      liveLink: "#",
      githubLink: "#",
      isActive: true,
      amount: 25000,
      type: "mobile",
    },
  ],

  contact: {
    phoneNumbers: [{ label: "Freelance", number: "+91 6379351328" }],
    emails: [{ label: "Business", email: "ashithashith593@gmail.com" }],
    address: "Kanniyakumari, Tamil Nadu, India",
    socialMedia: {
      instagram: "https://www.instagram.com/a4_tech_sentinels",
      linkedin: "https://linkedin.com/in/ashith-s-f-141612359",
      twitter: "#",
      github: "https://github.com/Ashithdeveloper",
    },
  },
};

export const API = import.meta.env.VITE_API_URL;
export const localHost = "http://localhost:3000";

export default webData;
