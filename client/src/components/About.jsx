import { useState } from "react";
import { User, CheckCircle2, Award, Terminal, Rocket, Cpu, Sparkles } from "lucide-react";
import TechSphere from "./3d/TechSphere";
import TiltCard from "./3d/TiltCard";
import logoFull from "../assets/techsentinels-logo.jpg";

const CORE_STRENGTHS = [
  {
    icon: Terminal,
    title: "Full-Stack Mastery",
    desc: "Seamless end-to-end development combining reactive frontends with robust Node.js, Express, and MongoDB backends.",
  },
  {
    icon: Rocket,
    title: "Lightning Performance",
    desc: "Optimized rendering, lazy loading, lightweight assets, and smart caching for 95+ Core Web Vitals scores.",
  },
  {
    icon: Cpu,
    title: "Modern 3D & Interactions",
    desc: "Crafting memorable user experiences with Three.js, WebGL shaders, and fluid, accessible motion design.",
  },
  {
    icon: Award,
    title: "Production Reliability",
    desc: "Clean modular architecture, strict input validation, REST APIs, and enterprise-grade security practices.",
  },
];

const SKILL_METRICS = [
  { name: "Frontend (React / Next.js / Tailwind)", pct: 95, color: "from-blue-600 to-cyan-500" },
  { name: "Backend (Node.js / Express / REST APIs)", pct: 90, color: "from-emerald-500 to-teal-500" },
  { name: "Databases (MongoDB / PostgreSQL)", pct: 88, color: "from-indigo-500 to-blue-500" },
  { name: "3D & Animations (Three.js / WebGL / Canvas)", pct: 85, color: "from-sky-500 to-indigo-500" },
  { name: "Mobile Development (React Native)", pct: 82, color: "from-amber-500 to-orange-500" },
];

const About = ({ about }) => {
  const [activeTab, setActiveTab] = useState("skills");

  const aboutTitle =
    about?.aboutTitle || "Full-Stack Engineering & Digital Product Studio";
  const aboutDescription =
    about?.aboutDescription ||
    "Based in Kanniyakumari, Tamil Nadu, India, TechSentinels specializes in building end-to-end web and mobile applications with clean architecture and modern user interfaces. Our work spans high-converting landing pages, multi-tenant SaaS dashboards, e-commerce marketplaces, hospital and school ERP systems, and scalable REST APIs.";

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 relative bg-white dark:bg-[#090e1a] border-y border-slate-200/70 dark:border-white/5 overflow-hidden"
    >
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            <span>Studio &amp; Engineering Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Crafting Exceptional <span className="text-gradient">Digital Experiences</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4">
            {aboutTitle} — dedicated to helping startups and enterprises launch scalable web
            applications, executive admin dashboards, and custom software systems.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10">
            <button
              type="button"
              onClick={() => setActiveTab("skills")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "skills"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              3D Tech Cloud &amp; Skills
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("strengths")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "strengths"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Core Strengths
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("story")}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === "story"
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              About TechSentinels
            </button>
          </div>
        </div>

        {/* Tab Content 1: 3D Skills & Metrics */}
        {activeTab === "skills" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: 3D Tech Sphere */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 rounded-3xl glass-card relative">
              <div className="text-center mb-2">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  Interactive 3D Tag Cloud
                </span>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Hover to inspect • Click any technology badge
                </p>
              </div>
              <TechSphere radius={150} />
            </div>

            {/* Right: Detailed Skill Bars */}
            <div className="lg:col-span-6 space-y-5">
              <div className="p-6 sm:p-8 rounded-3xl glass-panel space-y-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Cpu className="text-blue-600 dark:text-blue-400" size={20} />
                  <span>Technical Proficiency</span>
                </h3>

                <div className="space-y-4">
                  {SKILL_METRICS.map((skill, i) => (
                    <div key={i} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700 dark:text-slate-300">{skill.name}</span>
                        <span className="text-blue-600 dark:text-blue-400 font-mono">
                          {skill.pct}%
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000`}
                          style={{ width: `${skill.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Rocket size={14} className="text-blue-600 dark:text-blue-400" />
                    Engineered with modern web standards
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                    Ready for New Projects
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content 2: Core Strengths */}
        {activeTab === "strengths" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_STRENGTHS.map((item, index) => {
              const Icon = item.icon;
              return (
                <TiltCard key={index} maxTilt={10} scale={1.03}>
                  <div className="p-6 rounded-3xl glass-card h-full flex flex-col justify-between group">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-600/15 border border-blue-200 dark:border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                        <Icon size={24} />
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-semibold">
                      <CheckCircle2 size={14} />
                      <span>Verified Standard</span>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Tab Content 3: Story & Background */}
        {activeTab === "story" && (
          <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl glass-panel grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex justify-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl bg-black p-2 ring-1 ring-slate-900/15 dark:ring-blue-500/30 shadow-xl overflow-hidden">
                <img
                  src={logoFull}
                  alt="TechSentinels Official Brand Emblem"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Ashith S F
                  </h3>
                  <p className="text-xs text-blue-600 dark:text-cyan-400 font-mono font-semibold">
                    Full-Stack Engineer &amp; Founder, TechSentinels
                  </p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {aboutDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Location
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    Tamil Nadu, India
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Collaboration
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    Remote Worldwide
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/5">
                  <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                    Delivery
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    Milestone-Driven
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default About;
