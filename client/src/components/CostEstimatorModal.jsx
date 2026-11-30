import { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Send,
  User,
  Mail,
  Phone,
  Zap,
  AlertCircle,
} from "lucide-react";
import confetti from "canvas-confetti";
import axios from "axios";
import { API } from "../Data/webData";

const PROJECT_TYPES = [
  { id: "webapp", name: "Custom Web Application", basePrice: 25000, baseDays: 14 },
  { id: "ecommerce", name: "E-Commerce Store & Admin", basePrice: 30000, baseDays: 18 },
  { id: "saas", name: "SaaS / Subscription Platform", basePrice: 35000, baseDays: 21 },
  { id: "mobile", name: "Mobile App (React Native)", basePrice: 30000, baseDays: 16 },
  { id: "crm", name: "Custom CRM / ERP Portal", basePrice: 40000, baseDays: 25 },
  { id: "landing", name: "High-Converting Website", basePrice: 15000, baseDays: 7 },
];

const FEATURES = [
  { id: "auth", name: "Authentication & Role-Based Access", price: 4000, days: 2 },
  { id: "payment", name: "Payment Gateway (Razorpay / Stripe)", price: 5000, days: 3 },
  { id: "dashboard", name: "Advanced Admin Analytics Dashboard", price: 7000, days: 4 },
  { id: "ai", name: "AI Assistant / LLM Integration", price: 9000, days: 4 },
  { id: "three_d", name: "3D Animations & Interactive Three.js", price: 6000, days: 3 },
  { id: "chat", name: "Real-Time Messaging / WebSockets", price: 6000, days: 3 },
  { id: "seo", name: "Technical SEO & Performance Tuning", price: 3000, days: 1 },
];

const CostEstimatorModal = ({ isOpen, onClose }) => {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedFeatures, setSelectedFeatures] = useState(["auth", "dashboard"]);
  const [isRush, setIsRush] = useState(false);

  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedToServer, setSavedToServer] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleFeature = (id) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const featuresTotal = selectedFeatures.reduce((acc, fId) => {
    const feat = FEATURES.find((f) => f.id === fId);
    return acc + (feat ? feat.price : 0);
  }, 0);

  const featuresDays = selectedFeatures.reduce((acc, fId) => {
    const feat = FEATURES.find((f) => f.id === fId);
    return acc + (feat ? feat.days : 0);
  }, 0);

  const rawTotal = selectedType.basePrice + featuresTotal;
  const rawDays = selectedType.baseDays + featuresDays;

  const estimatedPrice = isRush ? Math.round(rawTotal * 1.25) : rawTotal;
  const estimatedDays = isRush ? Math.max(5, Math.round(rawDays * 0.65)) : rawDays;

  const featureNames = selectedFeatures
    .map((id) => FEATURES.find((f) => f.id === id)?.name)
    .filter(Boolean);

  const saveQuoteToBackend = async (actionType = "whatsapp") => {
    setFormError("");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!clientName.trim() || !clientEmail.trim()) {
      setFormError("Please enter both your Name and Email so we can prepare your quote estimate.");
      return { valid: false, saved: false };
    }
    if (!emailPattern.test(clientEmail.trim())) {
      setFormError("Please enter a valid email address.");
      return { valid: false, saved: false };
    }

    setIsSubmitting(true);
    let backendSaved = false;

    try {
      if (API) {
        await axios.post(
          `${API}/api/inquiry`,
          {
            name: clientName.trim(),
            email: clientEmail.trim(),
            phone: clientPhone.trim(),
            serviceType: selectedType.name,
            features: featureNames,
            budget: `₹${estimatedPrice.toLocaleString("en-IN")}`,
            timeline: `${estimatedDays} days ${isRush ? "(Priority Express)" : ""}`,
            estimatedPrice,
            estimatedDays,
            source:
              actionType === "whatsapp" ? "quote_estimator_whatsapp" : "quote_estimator_direct",
            message: `Calculated quote estimate for ${selectedType.name} with features: ${
              featureNames.join(", ") || "Core setup"
            }.`,
          },
          { timeout: 6000 }
        );
        backendSaved = true;
      }
    } catch (error) {
      console.warn("Could not reach backend API, proceeding:", error.message);
    } finally {
      setIsSubmitting(false);
    }

    return { valid: true, saved: backendSaved };
  };

  const buildWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello TechSentinels! I used the Interactive Cost Estimator:\n\n` +
        `Name: ${clientName}\n` +
        `Email: ${clientEmail}\n` +
        (clientPhone ? `Phone: ${clientPhone}\n` : "") +
        `Project Type: ${selectedType.name}\n` +
        `Features: ${featureNames.join(", ") || "Core setup"}\n` +
        `Timeline: ~${estimatedDays} days ${isRush ? "(Priority Express)" : ""}\n` +
        `Estimated Budget: ₹${estimatedPrice.toLocaleString("en-IN")}\n\n` +
        `I'd love to discuss kicking off this project.`
    );
    return `https://wa.me/916379351328?text=${text}`;
  };

  const handleInquireWhatsApp = async () => {
    const { valid, saved } = await saveQuoteToBackend("whatsapp");
    if (!valid) return;

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSavedToServer(saved);
    setIsSubmitted(true);
    window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
  };

  const handleDirectSubmit = async () => {
    const { valid, saved } = await saveQuoteToBackend("direct");
    if (!valid) return;

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSavedToServer(saved);
    setIsSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl my-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-blue-50 via-indigo-50/70 to-slate-50 dark:from-blue-950/60 dark:via-purple-950/40 dark:to-slate-950/60 border-b border-slate-200 dark:border-white/10 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Sparkles size={15} />
              <span>Interactive Quote Estimator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Configure Your Project
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close estimator"
            className="p-2 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-white/10 transition"
          >
            <X size={22} />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
              {savedToServer ? "Quote Estimate Recorded!" : "Quote Estimate Prepared!"}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm max-w-md mx-auto">
              {savedToServer
                ? `Your customized project specifications (Estimated: ₹${estimatedPrice.toLocaleString("en-IN")}) have been saved to the TechSentinels portal.`
                : `Your customized project quote (Estimated: ₹${estimatedPrice.toLocaleString("en-IN")}) is ready to share via WhatsApp.`}
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition"
              >
                <MessageSquare size={15} />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              >
                Recalculate Estimate
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-600/20 transition"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
            {formError && (
              <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-500/30 text-red-700 dark:text-red-300 text-xs font-medium flex items-center gap-2">
                <AlertCircle size={16} className="shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Step 1: Select Project Type */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                1. Select Project Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROJECT_TYPES.map((type) => {
                  const isSelected = selectedType.id === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`text-left p-4 rounded-2xl border transition-all flex justify-between items-center ${
                        isSelected
                          ? "bg-blue-50 dark:bg-blue-600/20 border-blue-600 ring-1 ring-blue-500/40 text-slate-900 dark:text-white shadow-sm"
                          : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-white/5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div>
                        <p className="font-bold text-sm">{type.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Base: ~{type.baseDays} days
                        </p>
                      </div>
                      <span className="text-xs font-bold text-blue-600 dark:text-cyan-400">
                        ₹{type.basePrice.toLocaleString("en-IN")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Select Add-on Features */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
                2. Select Key Modules &amp; Features
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {FEATURES.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                        isChecked
                          ? "bg-indigo-50 dark:bg-purple-600/20 border-indigo-500 dark:border-purple-500/80 text-slate-900 dark:text-white"
                          : "bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                            isChecked
                              ? "bg-indigo-600 dark:bg-purple-500 border-indigo-600 dark:border-purple-400 text-white"
                              : "border-slate-400 dark:border-slate-500"
                          }`}
                        >
                          {isChecked && <CheckCircle2 size={12} />}
                        </div>
                        <span className="text-xs font-semibold">{feat.name}</span>
                      </div>
                      <span className="text-xs font-bold text-indigo-600 dark:text-purple-300 ml-2 shrink-0">
                        +₹{feat.price.toLocaleString("en-IN")}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Priority Toggle */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-white/5">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-100 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                  <Zap size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Priority Express Delivery Mode
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Compressed delivery timeline with dedicated sprint allocation.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRush(!isRush)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition shrink-0 ${
                  isRush
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/25"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600"
                }`}
              >
                {isRush ? "Enabled (+25%)" : "Standard Speed"}
              </button>
            </div>

            {/* Step 4: Client Contact Details */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 space-y-3">
              <span className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                3. Your Details (To Save Your Quote Estimate)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="relative">
                  <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={clientName}
                    onChange={(e) => {
                      setFormError("");
                      setClientName(e.target.value);
                    }}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    placeholder="Your Email *"
                    value={clientEmail}
                    onChange={(e) => {
                      setFormError("");
                      setClientEmail(e.target.value);
                    }}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    placeholder="WhatsApp (Optional)"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-xs placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Price & Action Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/80 dark:to-purple-950/80 border border-blue-200 dark:border-blue-500/30 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold">
                  Estimated Investment
                </p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl sm:text-4xl font-extrabold text-gradient">
                    ₹{estimatedPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    (~{estimatedDays} business days)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  <ShieldCheck size={14} />
                  <span>Includes source code, deployment &amp; 30-day warranty</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleInquireWhatsApp}
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold px-5 py-3 rounded-xl shadow-lg shadow-emerald-600/20 transition transform hover:scale-[1.02] text-xs whitespace-nowrap disabled:opacity-50"
                >
                  <MessageSquare size={16} />
                  <span>Book on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleDirectSubmit}
                  disabled={isSubmitting}
                  className="flex items-center justify-center gap-2 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold px-5 py-3 rounded-xl border border-slate-200 dark:border-white/10 transition text-xs whitespace-nowrap disabled:opacity-50 shadow-sm"
                >
                  <Send size={15} />
                  <span>Save Quote</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CostEstimatorModal;
