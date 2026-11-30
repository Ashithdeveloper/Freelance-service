import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from "lucide-react";
import TiltCard from "./3d/TiltCard";

const TESTIMONIALS = [
  {
    name: "Alex Morgan",
    role: "Founder & CEO, SaaSScale",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
    content:
      "TechSentinels exceeded our expectations building our multi-tenant SaaS dashboard. Their grasp of Next.js, 3D animations, and clean architecture allowed us to launch our MVP two weeks ahead of schedule.",
    rating: 5,
    project: "SaaS Platform",
  },
  {
    name: "David Chen",
    role: "Director of Ops, EduTech Global",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    content:
      "The School Management ERP built by Ashith and team revolutionized how our institution handles admissions and attendance. Incredible performance, secure database design, and responsive support.",
    rating: 5,
    project: "School ERP System",
  },
  {
    name: "Sarah Jenkins",
    role: "Product Lead, LuxeCommerce",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&q=80",
    content:
      "Superb work on our e-commerce platform with Razorpay and Stripe integration. The interactive previews and ultra-fast page load times increased our conversion rates by 38%.",
    rating: 5,
    project: "Advanced E-Commerce",
  },
  {
    name: "Vikram Rathore",
    role: "Managing Director, PropVibe Real Estate",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80",
    content:
      "TechSentinels delivered our Real Estate portal with real-time property listings and admin approval workflows. Very professional engineering team with clear milestone communication.",
    rating: 5,
    project: "Real Estate Portal",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[currentIndex];

  return (
    <section
      id="reviews"
      className="py-24 px-4 sm:px-6 relative bg-slate-50 dark:bg-[#070b14] border-t border-slate-200/70 dark:border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-panel border border-indigo-200 dark:border-purple-500/30 text-indigo-700 dark:text-purple-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles size={13} />
            <span>Client Feedback &amp; Trust</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            What Clients Say About <span className="text-gradient">Our Work</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-4">
            Verified feedback from founders and technical leaders across web and mobile deployments.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div
          className="max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <TiltCard maxTilt={5} scale={1.01}>
            <div className="p-8 sm:p-12 rounded-3xl glass-panel-glow relative overflow-hidden">
              <Quote
                size={90}
                className="absolute top-4 right-6 text-blue-600/10 dark:text-blue-500/10 pointer-events-none"
              />

              <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 mb-6">
                {[...Array(active.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
                <span className="ml-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  5.0 Verified Review
                </span>
              </div>

              <p className="text-lg sm:text-2xl text-slate-800 dark:text-slate-200 font-medium leading-relaxed mb-8">
                &ldquo;{active.content}&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-4">
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-500/40"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {active.name}
                      </h4>
                      <CheckCircle2 size={16} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{active.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/20 font-semibold">
                    {active.project}
                  </span>

                  <div className="flex items-center gap-1.5 ml-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-white transition border border-slate-200 dark:border-white/10"
                      aria-label="Previous review"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700 text-slate-700 dark:text-white transition border border-slate-200 dark:border-white/10"
                      aria-label="Next review"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === i
                    ? "w-8 bg-blue-600 shadow-md shadow-blue-600/30"
                    : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
