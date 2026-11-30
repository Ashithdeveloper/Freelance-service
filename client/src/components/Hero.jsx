import { useState, useEffect } from "react";
import { ArrowRight, Sparkles, Code, ShieldCheck, Zap, Layers } from "lucide-react";
import ThreeHeroCanvas from "./3d/ThreeHeroCanvas";
import TiltCard from "./3d/TiltCard";
import { useTheme } from "../context/useTheme";

const ROLES = [
  "Full-Stack MERN Applications",
  "Next.js & Cloud Architecture",
  "React Native Mobile Apps",
  "High-Scale SaaS & CRM Systems",
  "Interactive 3D & WebGL Interfaces",
];

const Hero = ({ hero, onOpenEstimator }) => {
  const { theme } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Clean typewriter effect with proper timeout cleanup
  useEffect(() => {
    const currentRole = ROLES[roleIndex];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 1800);
      return () => clearTimeout(pauseTimer);
    }

    const typingSpeed = isDeleting ? 38 : 72;
    const stepTimer = setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.substring(0, displayedText.length + 1);
        setDisplayedText(next);
        if (next === currentRole) {
          setIsPaused(true);
        }
      } else {
        const next = currentRole.substring(0, displayedText.length - 1);
        setDisplayedText(next);
        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(stepTimer);
  }, [displayedText, isDeleting, isPaused, roleIndex]);

  const subtitleBanner =
    hero?.title || hero?.content || "Ideas • Innovation • Impact — Building a Safer Tomorrow";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden cyber-grid bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-[#070b14] dark:via-[#0a1020] dark:to-[#070b14]"
    >
      {/* 3D Three.js Interactive WebGL Background */}
      <ThreeHeroCanvas theme={theme} />

      {/* Ambient Radial Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-blue-500/10 dark:bg-blue-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[340px] h-[340px] bg-indigo-500/10 dark:bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Availability Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel-glow border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold mb-6">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span>Available for Freelance &amp; Enterprise Contracts</span>
        </div>

        {/* Brand Tagline Chip */}
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-bold mb-3">
          {subtitleBanner}
        </p>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08] mb-6">
          Architecting{" "}
          <span className="text-gradient">Scalable Web Apps</span>
          <br className="hidden sm:inline" /> &amp; High-Impact Digital Products
        </h1>

        {/* Dynamic Typewriter Subtitle */}
        <div className="h-12 sm:h-14 flex items-center justify-center mb-5 px-4">
          <span className="text-base sm:text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-300">
            Specializing in{" "}
            <span className="text-blue-600 dark:text-cyan-400 font-mono font-bold underline decoration-blue-500/40 underline-offset-4">
              {displayedText}
            </span>
            <span className="inline-block w-0.5 h-6 bg-blue-600 dark:bg-cyan-400 ml-1 animate-pulse align-middle" />
          </span>
        </div>

        <p className="max-w-2xl text-slate-600 dark:text-slate-400 text-sm sm:text-base md:text-lg mb-9 leading-relaxed">
          TechSentinels transforms complex business requirements into reliable, high-speed
          applications with clean architecture, refined interfaces, and end-to-end security.
        </p>

        {/* Interactive CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-md sm:max-w-none mb-14">
          <a
            href="#projects"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm sm:text-base shadow-xl shadow-blue-600/25 transition duration-300 transform hover:-translate-y-0.5"
          >
            <span>Explore Projects</span>
            <ArrowRight size={18} />
          </a>

          <button
            type="button"
            onClick={onOpenEstimator}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-2xl glass-panel border border-blue-200 dark:border-cyan-500/40 text-blue-700 dark:text-cyan-300 hover:bg-blue-50 dark:hover:bg-cyan-950/50 font-bold text-sm sm:text-base shadow-md transition duration-300 transform hover:-translate-y-0.5"
          >
            <Sparkles size={18} className="text-blue-600 dark:text-cyan-400" />
            <span>Estimate Project Cost</span>
          </button>
        </div>

        {/* Live Key Stats Banner with 3D Tilt */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl">
          <TiltCard maxTilt={8} scale={1.03}>
            <div className="p-5 rounded-2xl glass-card text-center h-full flex flex-col justify-center items-center">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-2.5">
                <Code size={18} />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                20+
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                Delivered Projects
              </span>
            </div>
          </TiltCard>

          <TiltCard maxTilt={8} scale={1.03}>
            <div className="p-5 rounded-2xl glass-card text-center h-full flex flex-col justify-center items-center">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-2.5">
                <ShieldCheck size={18} />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                100%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                Client Satisfaction
              </span>
            </div>
          </TiltCard>

          <TiltCard maxTilt={8} scale={1.03}>
            <div className="p-5 rounded-2xl glass-card text-center h-full flex flex-col justify-center items-center">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-purple-500/15 text-indigo-600 dark:text-purple-400 flex items-center justify-center mb-2.5">
                <Zap size={18} />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                99.9%
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                Uptime &amp; Speed
              </span>
            </div>
          </TiltCard>

          <TiltCard maxTilt={8} scale={1.03}>
            <div className="p-5 rounded-2xl glass-card text-center h-full flex flex-col justify-center items-center">
              <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-cyan-500/15 text-sky-600 dark:text-cyan-400 flex items-center justify-center mb-2.5">
                <Layers size={18} />
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                24/7
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                Dedicated Support
              </span>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
};

export default Hero;
