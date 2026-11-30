import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Linkedin,
  Instagram,
  Github,
} from "lucide-react";
import confetti from "canvas-confetti";
import axios from "axios";
import TiltCard from "./3d/TiltCard";
import webData, { API, normalizeUrl } from "../Data/webData";

const BUDGET_RANGES = ["₹15k - ₹25k", "₹25k - ₹50k", "₹50k - ₹100k", "₹100k+"];

const Contact = ({ contact: propContact }) => {
  const contactInfo = propContact || webData.contact;
  const primaryPhone =
    contactInfo?.phoneNumbers?.[0]?.number || webData.contact.phoneNumbers[0].number;
  const primaryEmail =
    contactInfo?.emails?.[0]?.email || webData.contact.emails[0].email;
  const addressText = contactInfo?.address || webData.contact.address;
  const socials = {
    ...webData.contact.socialMedia,
    ...(contactInfo?.socialMedia || {}),
  };

  const whatsappDigits = primaryPhone.replace(/[^0-9]/g, "") || "916379351328";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "Web Application",
    budget: "₹25k - ₹50k",
    timeline: "2-4 Weeks",
    message: "",
  });

  const [openWhatsAppDirectly, setOpenWhatsAppDirectly] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedToServer, setSavedToServer] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setErrorMsg("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hi TechSentinels! I submitted a project inquiry:\n\n` +
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        (formData.phone ? `Phone: ${formData.phone}\n` : "") +
        `Service: ${formData.serviceType}\n` +
        `Budget: ${formData.budget}\n` +
        `Timeline: ${formData.timeline}\n` +
        `Details: ${formData.message}`
    );
    return `https://wa.me/${whatsappDigits}?text=${text}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill in your name, email address, and project details.");
      return;
    }

    setIsSubmitting(true);
    let backendSaved = false;

    try {
      if (API) {
        await axios.post(
          `${API}/api/inquiry`,
          {
            ...formData,
            source: "contact_form",
          },
          { timeout: 6000 }
        );
        backendSaved = true;
      }
    } catch (error) {
      console.warn("Could not reach backend API:", error.message);
    } finally {
      setIsSubmitting(false);
      setSavedToServer(backendSaved);
      setIsSubmitted(true);

      confetti({
        particleCount: 80,
        spread: 65,
        origin: { y: 0.6 },
      });

      if (openWhatsAppDirectly) {
        const waUrl = buildWhatsAppLink();
        setTimeout(() => {
          window.open(waUrl, "_blank", "noopener,noreferrer");
        }, 600);
      }
    }
  };

  return (
    <section
      id="contact"
      className="py-24 px-4 sm:px-6 relative bg-white dark:bg-[#090e1a] border-t border-slate-200/70 dark:border-white/5"
    >
      {/* Glow Orbs */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-blue-500/5 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/5 dark:bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Build Something <span className="text-gradient">Extraordinary</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4">
            Have a project in mind or looking for a dedicated engineering partner? Send a message
            and let&apos;s turn your vision into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Info & 3D Card */}
          <div className="lg:col-span-5 space-y-6">
            <TiltCard maxTilt={5} scale={1.01}>
              <div className="p-7 sm:p-8 rounded-3xl glass-panel-glow space-y-6">
                <div>
                  <span className="text-xs uppercase font-bold tracking-wider text-blue-600 dark:text-blue-400">
                    Direct Contact
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Ashith S F
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Full-Stack Engineer &amp; Founder, TechSentinels
                  </p>
                </div>

                {/* Direct Action Channels */}
                <div className="space-y-3">
                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/40 transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition">
                      <MessageSquare size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] text-emerald-700 dark:text-emerald-400/90 font-bold uppercase">
                        Instant WhatsApp Chat
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {primaryPhone}
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href={`mailto:${primaryEmail}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 hover:border-blue-400 dark:hover:border-blue-500/30 transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition">
                      <Mail size={20} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase">
                        Business Email
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        {primaryEmail}
                      </p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5 hover:border-indigo-400 dark:hover:border-purple-500/30 transition group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-purple-500/10 flex items-center justify-center text-indigo-600 dark:text-purple-400 group-hover:scale-110 transition">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase">
                        Direct Call
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">
                        {primaryPhone}
                      </p>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/80 dark:border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-bold uppercase">
                        Location &amp; Timezone
                      </p>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">
                        {addressText} (IST / UTC+5:30)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-semibold">
                    Connect on Social Profiles
                  </p>
                  <div className="flex gap-2.5">
                    <a
                      href={normalizeUrl(socials.linkedin)}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 hover:bg-blue-600 dark:bg-slate-800/80 dark:hover:bg-blue-600 text-slate-700 hover:text-white dark:text-slate-300 transition"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={normalizeUrl(socials.github)}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 hover:bg-slate-900 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 hover:text-white dark:text-slate-300 transition"
                      aria-label="GitHub"
                    >
                      <Github size={18} />
                    </a>
                    <a
                      href={normalizeUrl(socials.instagram)}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-xl bg-slate-100 hover:bg-pink-600 dark:bg-slate-800/80 dark:hover:bg-pink-600 text-slate-700 hover:text-white dark:text-slate-300 transition"
                      aria-label="Instagram"
                    >
                      <Instagram size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-10 rounded-3xl glass-panel">
              {isSubmitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {savedToServer ? "Inquiry Received & Saved!" : "Inquiry Prepared!"}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto">
                    {savedToServer
                      ? "Your project details have been recorded in the TechSentinels portal."
                      : "Our server took too long to respond, so we prepared your project brief for direct WhatsApp or email delivery."}
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition"
                    >
                      <MessageSquare size={15} />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setSavedToServer(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          serviceType: "Web Application",
                          budget: "₹25k - ₹50k",
                          timeline: "2-4 Weeks",
                          message: "",
                        });
                      }}
                      className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-medium flex items-center gap-2">
                      <AlertCircle size={16} className="shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9876543210 (Optional)"
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 transition"
                      />
                    </div>

                    {/* Service Type */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Service Needed
                      </label>
                      <select
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                      >
                        <option value="Web Application">Custom Web Application</option>
                        <option value="E-Commerce Store">E-Commerce Store &amp; Payments</option>
                        <option value="SaaS Platform">SaaS / Subscription Dashboard</option>
                        <option value="Mobile App">Mobile App (React Native)</option>
                        <option value="ERP / CRM System">ERP / School / Hospital CRM</option>
                        <option value="Landing Page">High-Converting Website</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Estimated Budget Range
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {BUDGET_RANGES.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                            formData.budget === b
                              ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20"
                              : "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Project Details &amp; Requirements *
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe what you want to build, key features, and target launch timeline..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-blue-500 transition resize-none"
                    />
                  </div>

                  {/* WhatsApp Option Toggle */}
                  <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/5">
                    <input
                      type="checkbox"
                      id="whatsappOptionToggle"
                      checked={openWhatsAppDirectly}
                      onChange={(e) => setOpenWhatsAppDirectly(e.target.checked)}
                      className="w-4 h-4 rounded accent-emerald-600 cursor-pointer"
                    />
                    <label
                      htmlFor="whatsappOptionToggle"
                      className="text-xs text-slate-700 dark:text-slate-300 cursor-pointer flex items-center gap-1.5 font-medium"
                    >
                      <MessageSquare
                        size={14}
                        className="text-emerald-600 dark:text-emerald-400 shrink-0"
                      />
                      <span>Also open WhatsApp chat immediately after submitting</span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting Inquiry...
                      </span>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Project Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
