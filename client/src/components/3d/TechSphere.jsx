import { useState, useEffect, useRef, useMemo } from "react";

const SKILLS = [
  { name: "React 19", category: "Frontend", level: "Expert", color: "#0284c7" },
  { name: "Next.js 15", category: "Fullstack", level: "Expert", color: "#6366f1" },
  { name: "Node.js", category: "Backend", level: "Advanced", color: "#16a34a" },
  { name: "Three.js", category: "3D & WebGL", level: "Advanced", color: "#9333ea" },
  { name: "TailwindCSS", category: "Styling", level: "Expert", color: "#0ea5e9" },
  { name: "MongoDB", category: "Database", level: "Advanced", color: "#059669" },
  { name: "TypeScript", category: "Language", level: "Advanced", color: "#2563eb" },
  { name: "Express.js", category: "Backend", level: "Expert", color: "#d97706" },
  { name: "React Native", category: "Mobile", level: "Advanced", color: "#3b82f6" },
  { name: "REST APIs", category: "Architecture", level: "Expert", color: "#db2777" },
  { name: "PostgreSQL", category: "Database", level: "Proficient", color: "#4f46e5" },
  { name: "Docker", category: "DevOps", level: "Proficient", color: "#0284c7" },
  { name: "Redux / Zustand", category: "State", level: "Expert", color: "#7c3aed" },
  { name: "GraphQL", category: "API", level: "Proficient", color: "#e11d48" },
  { name: "Git & CI/CD", category: "DevOps", level: "Advanced", color: "#ea580c" },
  { name: "UI/UX & Figma", category: "Design", level: "Advanced", color: "#9333ea" },
];

const TechSphere = ({ radius = 170 }) => {
  const containerRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);
  const [isHovered, setIsHovered] = useState(false);
  const velocityRef = useRef({ x: 0.003, y: 0.005 });

  const items = useMemo(() => {
    const total = SKILLS.length;
    return SKILLS.map((skill, index) => {
      const phi = Math.acos(-1 + (2 * index + 1) / total);
      const theta = Math.sqrt(total * Math.PI) * phi;
      return {
        ...skill,
        baseX: radius * Math.cos(theta) * Math.sin(phi),
        baseY: radius * Math.sin(theta) * Math.sin(phi),
        baseZ: radius * Math.cos(phi),
      };
    });
  }, [radius]);

  useEffect(() => {
    let animationFrameId;
    const animate = () => {
      if (!isHovered) {
        setRotation((prev) => ({
          x: prev.x + velocityRef.current.x,
          y: prev.y + velocityRef.current.y,
        }));
      }
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    velocityRef.current = {
      x: -y * 0.015,
      y: x * 0.015,
    };
  };

  const computedItems = items.map((item) => {
    const cosX = Math.cos(rotation.x);
    const sinX = Math.sin(rotation.x);
    const cosY = Math.cos(rotation.y);
    const sinY = Math.sin(rotation.y);

    const x1 = item.baseX * cosY + item.baseZ * sinY;
    const z1 = -item.baseX * sinY + item.baseZ * cosY;

    const y2 = item.baseY * cosX - z1 * sinX;
    const z2 = item.baseY * sinX + z1 * cosX;

    const scale = (z2 + radius * 1.6) / (radius * 2.6);
    const alpha = Math.max(0.28, (z2 + radius) / (radius * 2));
    const zIndex = Math.floor(scale * 100);

    return {
      ...item,
      screenX: x1,
      screenY: y2,
      scale: Math.max(0.68, scale),
      opacity: alpha,
      zIndex,
    };
  });

  return (
    <div className="flex flex-col items-center w-full">
      {/* 3D Sphere Interactive Area */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-[310px] sm:w-[390px] h-[310px] sm:h-[380px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      >
        <div className="absolute w-36 h-36 rounded-full bg-blue-500/10 filter blur-2xl animate-pulse-glow pointer-events-none" />

        {computedItems.map((item, index) => {
          const isSelected = selectedSkill?.name === item.name;
          return (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedSkill(item)}
              style={{
                transform: `translate3d(${item.screenX}px, ${item.screenY}px, 0) scale(${item.scale})`,
                opacity: item.opacity,
                zIndex: item.zIndex,
              }}
              className={`absolute px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-100 ease-out border backdrop-blur-md flex items-center gap-1.5 shadow-md ${
                isSelected
                  ? "bg-blue-600 text-white border-blue-500 ring-2 ring-blue-500/30 shadow-blue-600/30"
                  : "bg-white/95 dark:bg-slate-900/85 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:border-blue-500 hover:text-blue-600 dark:hover:text-white"
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? "#ffffff" : item.color }}
              />
              {item.name}
            </button>
          );
        })}
      </div>

      {/* Selected Skill Quick Detail Badge */}
      {selectedSkill && (
        <div className="mt-3 px-4 sm:px-5 py-2.5 rounded-xl glass-panel-glow flex flex-wrap items-center justify-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: selectedSkill.color }}
            />
            <span className="font-bold text-slate-900 dark:text-white">
              {selectedSkill.name}
            </span>
          </div>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300 font-semibold border border-blue-200 dark:border-blue-500/20">
            {selectedSkill.category}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Proficiency:{" "}
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              {selectedSkill.level}
            </span>
          </span>
        </div>
      )}
    </div>
  );
};

export default TechSphere;
