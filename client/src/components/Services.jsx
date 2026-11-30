import webData from "../Data/webData";
import {
  Code,
  LayoutDashboard,
  ShoppingCart,
  Smartphone,
  Settings,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
} from "lucide-react";
import TiltCard from "./3d/TiltCard";

const ICON_MAP = {
  Code,
  LayoutDashboard,
  ShoppingCart,
  Smartphone,
  Settings,
};

const SERVICE_EXTRAS = {
  website: {
    features: [
      "Responsive Mobile-First UI",
      "Technical SEO & Metadata Setup",
      "Fast CDN & Hosting Integration",
    ],
    starting: "₹15,000",
    badge: "Popular",
  },
  webapp: {
    features: [
      "Role-Based Access Control",
      "Custom Analytics Dashboards",
      "REST APIs & Real-Time WebSockets",
    ],
    starting: "₹25,000",
    badge: "Enterprise",
  },
  ecommerce: {
    features: [
      "Payment Gateway (Razorpay / Stripe)",
      "Cart & Live Order Tracking",
      "Admin Inventory Dashboard",
    ],
    starting: "₹30,000",
    badge: "High Demand",
  },
  mobileapp: {
    features: [
      "Cross-Platform iOS & Android",
      "Offline Data Synchronization",
      "Push Notifications & Biometrics",
    ],
    starting: "₹30,000",
    badge: "Mobile",
  },
  custom: {
    features: [
      "Tailored Business Logic",
      "Third-Party API Integrations",
      "Dedicated Database Tuning",
    ],
    starting: "₹20,000",
    badge: "Custom",
  },
};

const Services = ({ services: propServices, onOpenEstimator }) => {
  const services =
    Array.isArray(propServices) && propServices.length > 0
      ? propServices
      : webData.services;

  return (
    <section
      id="services"
      className="py-24 px-4 sm:px-6 relative bg-slate-50 dark:bg-[#070b14]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-blue-200 dark:border-cyan-500/30 text-blue-700 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            <span>Capabilities &amp; Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            High-Impact <span className="text-gradient">Engineering Services</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4">
            From product wireframes to production cloud deployment, we deliver turnkey software
            solutions tailored to your business goals.
          </p>
        </div>

        {/* Services Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services
            .filter((s) => s.isActive !== false)
            .map((service) => {
              const Icon = ICON_MAP[service.icon] || Code;
              const extra =
                SERVICE_EXTRAS[(service.type || "").toLowerCase()] ||
                SERVICE_EXTRAS.custom;

              return (
                <TiltCard key={service._id || service.title} maxTilt={8} scale={1.02}>
                  <div className="h-full p-6 sm:p-8 rounded-3xl glass-card flex flex-col justify-between group relative overflow-hidden">
                    {/* Top Glow Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/15 transition duration-500 pointer-events-none" />

                    <div>
                      {/* Icon & Badge */}
                      <div className="flex justify-between items-center mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-gradient-to-br dark:from-blue-600/20 dark:to-purple-600/20 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition duration-300 shadow-sm">
                          <Icon size={26} />
                        </div>
                        <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-slate-200 dark:border-white/10">
                          {extra.badge}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition">
                        {service.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
                        {service.description}
                      </p>

                      {/* Feature Checklist */}
                      <ul className="space-y-2.5 mb-6 text-xs text-slate-700 dark:text-slate-300">
                        {extra.features.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2
                              size={14}
                              className="text-blue-600 dark:text-cyan-400 shrink-0"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Bottom Pricing & CTA */}
                    <div className="pt-5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold tracking-wider">
                          Starting From
                        </p>
                        <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">
                          {extra.starting}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={onOpenEstimator}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-50 hover:bg-blue-600 dark:bg-blue-600/20 dark:hover:bg-blue-600 text-blue-700 hover:text-white dark:text-blue-300 text-xs font-semibold border border-blue-200 dark:border-blue-500/30 transition-all duration-200"
                      >
                        <span>Estimate</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              );
            })}
        </div>

        {/* Bottom Banner for Custom Inquiries */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl glass-panel-glow flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-cyan-500/20 text-blue-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
              <Zap size={24} />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                Need a Custom Architecture or Technical Consultation?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                Configure your modules, timeline, and budget instantly with our interactive estimator.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenEstimator}
            className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-blue-600/25 whitespace-nowrap transition transform hover:scale-[1.02]"
          >
            Launch Interactive Estimator
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
