import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  ExternalLink,
  Github,
  ArrowLeft,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Sun,
  Moon,
} from "lucide-react";
import TiltCard from "./3d/TiltCard";
import webData, { FALLBACK_PROJECT_IMAGE } from "../Data/webData";
import emblemLogo from "../assets/techsentinels-emblem.png";
import { useTheme } from "../context/useTheme";

const View = ({ projects: propProjects, contact: propContact }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [imageSelection, setImageSelection] = useState({ id, index: 0 });
  const selectedImageIndex = imageSelection.id === id ? imageSelection.index : 0;

  const allProjects =
    Array.isArray(propProjects) && propProjects.length > 0
      ? propProjects
      : webData.projects;

  const project = allProjects.find((p) => String(p._id) === String(id));

  const primaryPhone =
    propContact?.phoneNumbers?.[0]?.number || webData.contact.phoneNumbers[0].number;
  const whatsappDigits = primaryPhone.replace(/[^0-9]/g, "") || "916379351328";

  // Scroll to top when project ID changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#070b14] flex flex-col items-center justify-center text-slate-900 dark:text-white px-4">
        <div className="p-8 rounded-3xl glass-panel text-center max-w-md">
          <Layers size={48} className="mx-auto text-blue-600 dark:text-blue-400 mb-4" />
          <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            The requested project could not be found or has been updated.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const rawImages = project.images || [];
  const images = rawImages
    .map((img) => (typeof img === "object" ? img?.url : img))
    .filter(Boolean);
  if (images.length === 0) {
    images.push(FALLBACK_PROJECT_IMAGE);
  }

  const handleWhatsAppInquire = () => {
    const text = encodeURIComponent(
      `Hello TechSentinels! I am interested in building a solution similar to "${project.title}". Can we discuss pricing and timeline?`
    );
    window.open(
      `https://wa.me/${whatsappDigits}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const relatedProjects = allProjects
    .filter((p) => String(p._id) !== String(id) && p.isActive !== false)
    .slice(0, 3);

  return (
    <section className="min-h-screen bg-slate-50 dark:bg-[#070b14] text-slate-900 dark:text-white py-8 px-4 sm:px-6 relative cyber-grid transition-colors duration-300">
      {/* Glow Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-indigo-500/5 dark:bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Bar with Brand Logo, Back Button, and Theme Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 hover:border-blue-500 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition text-xs sm:text-sm font-semibold shadow-sm"
            >
              <ArrowLeft size={16} />
              <span>Back to Portfolio</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-black p-0.5 ring-1 ring-slate-900/15 dark:ring-blue-400/30 overflow-hidden">
                <img
                  src={emblemLogo}
                  alt="TechSentinels"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="hidden sm:inline font-extrabold text-sm tracking-tight">
                <span className="text-blue-600 dark:text-cyan-400">TECH</span>
                <span className="text-slate-900 dark:text-white">SENTINELS</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2 rounded-xl bg-white dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-white/10 shadow-sm hover:border-blue-500 transition"
            >
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-20">
          {/* LEFT: 3D Image Showcase */}
          <div className="lg:col-span-7 space-y-4">
            <TiltCard maxTilt={5} scale={1.01}>
              <div className="rounded-3xl overflow-hidden glass-panel p-3 sm:p-4 shadow-xl">
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-950 flex items-center justify-center">
                  <img
                    src={images[selectedImageIndex] || images[0]}
                    alt={project.title}
                    onError={(e) => {
                      if (e.currentTarget.src !== FALLBACK_PROJECT_IMAGE) {
                        e.currentTarget.src = FALLBACK_PROJECT_IMAGE;
                      }
                    }}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 dark:bg-slate-950/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 shadow">
                    Starting ₹{project.amount?.toLocaleString("en-IN") || "Custom"}
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* Thumbnails Slider */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((imgUrl, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setImageSelection({ id, index })}
                    className={`relative w-24 h-16 sm:w-28 sm:h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImageIndex === index
                        ? "border-blue-600 ring-2 ring-blue-500/30 scale-105"
                        : "border-slate-200 dark:border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${index + 1}`}
                      onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_PROJECT_IMAGE) {
                          e.currentTarget.src = FALLBACK_PROJECT_IMAGE;
                        }
                      }}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Project Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Sparkles size={13} />
                  <span>Production Project</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                  {project.title}
                </h1>
              </div>

              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack Chips */}
              <div>
                <h3 className="text-xs uppercase font-bold text-slate-500 dark:text-slate-400 mb-2.5 tracking-wider">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack?.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-semibold text-blue-700 dark:text-blue-300 shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Key Highlights */}
              <div className="p-4 sm:p-5 rounded-2xl glass-card space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>End-to-end responsive UI with mobile-first design</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <CheckCircle2 size={15} className="text-blue-600 dark:text-blue-400 shrink-0" />
                  <span>High-speed API responses and database optimization</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                  <ShieldCheck
                    size={15}
                    className="text-emerald-600 dark:text-emerald-400 shrink-0"
                  />
                  <span>Tested across browsers with production security standards</span>
                </div>
              </div>

              {/* Price Banner */}
              <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-gradient-to-r dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-between">
                <div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-bold">
                    Starting Development Price
                  </p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400">
                    ₹{project.amount?.toLocaleString("en-IN") || "25,000"}
                  </p>
                </div>
                <span className="text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-500/20 font-semibold">
                  Full Source Included
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.liveLink && project.liveLink !== "#" ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/20 transition"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-400 dark:text-slate-500 font-semibold text-xs sm:text-sm border border-slate-200 dark:border-white/5 cursor-not-allowed"
                  >
                    Private Client Demo
                  </button>
                )}

                {project.githubLink && project.githubLink !== "#" ? (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-semibold text-xs sm:text-sm border border-slate-200 dark:border-white/10 transition shadow-sm"
                  >
                    <Github size={16} /> GitHub Repository
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleWhatsAppInquire}
                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white font-semibold text-xs sm:text-sm border border-slate-200 dark:border-white/10 transition shadow-sm"
                  >
                    <MessageSquare size={16} /> Request Code Walkthrough
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleWhatsAppInquire}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition transform hover:scale-[1.01]"
              >
                <MessageSquare size={18} /> Inquire to Build a Similar System
              </button>
            </div>
          </div>
        </div>

        {/* RELATED PROJECTS SECTION */}
        {relatedProjects.length > 0 && (
          <div className="pt-12 border-t border-slate-200 dark:border-white/10">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Other Featured Projects
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Explore more production applications engineered by TechSentinels
                </p>
              </div>
              <Link
                to="/"
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => {
                const relImg =
                  rel.images?.[0]?.url ||
                  (typeof rel.images?.[0] === "string" ? rel.images[0] : null) ||
                  FALLBACK_PROJECT_IMAGE;

                return (
                  <TiltCard key={rel._id} maxTilt={8} scale={1.02}>
                    <div
                      onClick={() => navigate(`/project/${rel._id}`)}
                      className="rounded-2xl overflow-hidden glass-card cursor-pointer group transition"
                    >
                      <div className="h-44 overflow-hidden bg-slate-100 dark:bg-slate-950">
                        <img
                          src={relImg}
                          alt={rel.title}
                          onError={(e) => {
                            if (e.currentTarget.src !== FALLBACK_PROJECT_IMAGE) {
                              e.currentTarget.src = FALLBACK_PROJECT_IMAGE;
                            }
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-slate-900 dark:text-white text-sm line-clamp-1 mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                          ₹{rel.amount?.toLocaleString("en-IN") || "Custom"}
                        </p>
                      </div>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default View;
