import { useState, useEffect } from "react";
import { Menu, X, Sparkles, Send, Sun, Moon } from "lucide-react";
import emblemLogo from "../assets/techsentinels-emblem.png";
import { useTheme } from "../context/useTheme";

const NAV_LINKS = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Projects", href: "#projects" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

const Navbar = ({ onOpenEstimator }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["hero", "about", "services", "projects", "reviews", "contact"];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 140 && rect.bottom >= 140;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-8 pt-3 sm:pt-4">
      <div
        className={`max-w-7xl mx-auto rounded-2xl sm:rounded-full transition-all duration-300 px-4 sm:px-6 py-2.5 flex justify-between items-center ${
          scrolled
            ? "glass-panel-glow bg-white/90 dark:bg-slate-950/85 shadow-xl shadow-slate-900/5 dark:shadow-black/40 border border-slate-200/80 dark:border-white/10"
            : "bg-white/75 dark:bg-slate-950/55 backdrop-blur-md border border-slate-200/70 dark:border-white/10 shadow-sm"
        }`}
      >
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-black p-0.5 flex items-center justify-center ring-1 ring-slate-900/15 dark:ring-blue-400/30 shadow-md shadow-blue-600/10 group-hover:scale-105 transition overflow-hidden">
            <img
              src={emblemLogo}
              alt="TechSentinels Logo"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center font-extrabold text-base sm:text-lg tracking-tight">
              <span className="text-blue-600 dark:text-cyan-400">TECH</span>
              <span className="text-slate-900 dark:text-white">SENTINELS</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-wider uppercase font-semibold">
              Ideas • Innovation • Impact
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 dark:bg-slate-900/70 p-1 rounded-full border border-slate-200/80 dark:border-white/10">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.name}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/25"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-white/5"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions + Theme Toggle */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-white/10 transition"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={onOpenEstimator}
            className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-blue-700 dark:text-cyan-300 bg-blue-50 dark:bg-cyan-950/50 border border-blue-200 dark:border-cyan-500/30 hover:bg-blue-100 dark:hover:bg-cyan-900/50 transition"
          >
            <Sparkles size={14} className="text-blue-600 dark:text-cyan-400" />
            <span>Cost Estimator</span>
          </button>

          <a
            href="#contact"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-600/20 transition hover:scale-[1.02]"
          >
            <Send size={13} />
            <span>Let&apos;s Talk</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-white/10"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={onOpenEstimator}
            className="p-2 rounded-xl bg-blue-50 dark:bg-cyan-950/50 border border-blue-200 dark:border-cyan-500/30 text-blue-600 dark:text-cyan-400"
            title="Cost Estimator"
            aria-label="Open Cost Estimator"
          >
            <Sparkles size={17} />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/10"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden mt-3 mx-auto max-w-lg glass-panel-glow bg-white/95 dark:bg-slate-950/95 border border-slate-200 dark:border-white/10 rounded-2xl p-5 shadow-2xl">
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                      isActive
                        ? "bg-blue-50 dark:bg-blue-600/20 text-blue-700 dark:text-blue-300 border-l-4 border-blue-600"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenEstimator?.();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-50 dark:bg-cyan-950/60 border border-blue-200 dark:border-cyan-500/40 text-blue-700 dark:text-cyan-300 text-xs font-semibold"
            >
              <Sparkles size={15} /> Open Cost Estimator
            </button>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-blue-600/25"
            >
              <Send size={14} /> Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
