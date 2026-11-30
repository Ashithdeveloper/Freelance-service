import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import axios from "axios";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import View from "./components/View";
import CostEstimatorModal from "./components/CostEstimatorModal";
import webData, { API } from "./Data/webData";

function App() {
  const [data, setData] = useState(null);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        if (API) {
          const res = await axios.get(`${API}/api/getall`, { timeout: 4500 });
          if (isMounted && res.data) {
            setData(res.data);
          }
        }
      } catch (error) {
        console.warn(
          "Backend API not reachable, using bundled portfolio dataset:",
          error.message
        );
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const projectsList =
    Array.isArray(data?.projects) && data.projects.length > 0
      ? data.projects
      : webData.projects;

  const servicesList =
    Array.isArray(data?.services) && data.services.length > 0
      ? data.services
      : webData.services;

  const heroContent = data?.webContent?.heroSection || webData.heroSection;
  const aboutContent = data?.webContent?.aboutSection || webData.aboutSection;
  const contactInfo = data?.webContact || webData.contact;

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 selection:bg-blue-600 selection:text-white transition-colors duration-300">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <div className="min-h-screen flex flex-col">
                <Navbar onOpenEstimator={() => setIsEstimatorOpen(true)} />
                <main className="flex-grow">
                  <Hero
                    hero={heroContent}
                    onOpenEstimator={() => setIsEstimatorOpen(true)}
                  />
                  <About about={aboutContent} />
                  <Services
                    services={servicesList}
                    onOpenEstimator={() => setIsEstimatorOpen(true)}
                  />
                  <Projects projects={projectsList} />
                  <Testimonials />
                  <Contact contact={contactInfo} />
                </main>
                <Footer contact={contactInfo} />
              </div>
            }
          />

          {/* Project Detail Route */}
          <Route
            path="/project/:id"
            element={<View projects={projectsList} contact={contactInfo} />}
          />

          {/* 404 Fallback Route */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
                <span className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400 font-semibold mb-2">
                  Error 404
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-3">
                  Page Not Found
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-sm max-w-md mb-6">
                  The page you are looking for doesn&apos;t exist or may have been moved.
                </p>
                <Link
                  to="/"
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition"
                >
                  Return to Home
                </Link>
              </div>
            }
          />
        </Routes>

        {/* Interactive Cost Estimator & Quote Calculator Modal */}
        <CostEstimatorModal
          isOpen={isEstimatorOpen}
          onClose={() => setIsEstimatorOpen(false)}
        />
      </div>
    </Router>
  );
}

export default App;
