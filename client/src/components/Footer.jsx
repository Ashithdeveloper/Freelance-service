import { ArrowUp, Github, Linkedin, Instagram, Mail } from "lucide-react";
import fullLogo from "../assets/techsentinels-logo.jpg";
import webData, { normalizeUrl } from "../Data/webData";

const Footer = ({ contact: propContact }) => {
  const contactInfo = propContact || webData.contact;
  const primaryPhone =
    contactInfo?.phoneNumbers?.[0]?.number || webData.contact.phoneNumbers[0].number;
  const primaryEmail =
    contactInfo?.emails?.[0]?.email || webData.contact.emails[0].email;
  const socials = {
    ...webData.contact.socialMedia,
    ...(contactInfo?.socialMedia || {}),
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-slate-100 dark:bg-[#050811] border-t border-slate-200 dark:border-white/10 pt-16 pb-10 px-4 sm:px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
          {/* Brand & Full Logo */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-2xl bg-black p-1 ring-1 ring-slate-900/15 dark:ring-blue-500/30 shadow-lg overflow-hidden shrink-0">
                <img
                  src={fullLogo}
                  alt="TechSentinels Official Logo"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div>
                <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">
                  <span className="text-blue-600 dark:text-cyan-400">TECH</span>SENTINELS
                </span>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
                  Ideas • Innovation • Impact
                </p>
                <p className="text-[10px] font-mono text-blue-600 dark:text-blue-400">
                  Building a Safer Tomorrow
                </p>
              </div>
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Custom full-stack web and mobile applications engineered with modern technologies,
              scalable cloud architecture, and refined user experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a href="#hero" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                  About &amp; Skills
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  Services &amp; Pricing
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  Featured Projects
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  Contact &amp; Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Socials & Direct Connect */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-white">
              Get in Touch
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Direct: {primaryPhone}
              <br />
              Email: {primaryEmail}
            </p>
            <div className="flex gap-2 pt-2">
              <a
                href={normalizeUrl(socials.linkedin)}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-blue-500 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition shadow-sm"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={normalizeUrl(socials.github)}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-blue-500 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition shadow-sm"
              >
                <Github size={16} />
              </a>
              <a
                href={normalizeUrl(socials.instagram)}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-pink-500 text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-white transition shadow-sm"
              >
                <Instagram size={16} />
              </a>
              <a
                href={`mailto:${primaryEmail}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-blue-500 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition shadow-sm"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} TechSentinels. Engineered in Tamil Nadu, India.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-blue-500/50 text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-white transition text-xs font-semibold shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
