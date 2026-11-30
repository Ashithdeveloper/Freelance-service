import { useEffect, useRef } from "react";
import * as THREE from "three";

const ThreeHeroCanvas = ({ theme = "light" }) => {
  const mountRef = useRef(null);
  const materialsRef = useRef(null);

  useEffect(() => {
    const currentMount = mountRef.current;
    if (!currentMount) return;

    const width = currentMount.clientWidth || window.innerWidth;
    const height = currentMount.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 24;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    currentMount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Central Floating 3D Geometric Icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(7, 1);
    const icoWireframeMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.25,
    });
    const icoMesh = new THREE.Mesh(icoGeometry, icoWireframeMat);
    group.add(icoMesh);

    // Inner Core
    const innerGeometry = new THREE.OctahedronGeometry(4, 0);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x4f46e5,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
      emissive: 0x4338ca,
      emissiveIntensity: 0.35,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(innerMesh);

    // Outer Orbiting Torus
    const torusGeometry = new THREE.TorusGeometry(10, 0.14, 16, 100);
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.22,
      wireframe: true,
    });
    const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    torusMesh.rotation.x = Math.PI / 3;
    group.add(torusMesh);

    // 2. Interactive Star/Particle Constellation
    const particleCount = 180;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const speeds = [];

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 50;
      positions[i + 1] = (Math.random() - 0.5) * 40;
      positions[i + 2] = (Math.random() - 0.5) * 30;
      speeds.push({
        x: (Math.random() - 0.5) * 0.018,
        y: (Math.random() - 0.5) * 0.018,
        z: (Math.random() - 0.5) * 0.018,
      });
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x3b82f6,
      size: 0.24,
      transparent: true,
      opacity: 0.45,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    materialsRef.current = {
      icoWireframeMat,
      innerMaterial,
      torusMaterial,
      particleMaterial,
    };

    // 3. Ambient and Point Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const pointLightBlue = new THREE.PointLight(0x38bdf8, 3, 50);
    pointLightBlue.position.set(15, 10, 10);
    scene.add(pointLightBlue);

    const pointLightPurple = new THREE.PointLight(0x818cf8, 3, 50);
    pointLightPurple.position.set(-15, -10, 10);
    scene.add(pointLightPurple);

    // Mouse Parallax Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const windowHalfX = window.innerWidth / 2;
      const windowHalfY = window.innerHeight / 2;
      mouseX = (event.clientX - windowHalfX) * 0.001;
      mouseY = (event.clientY - windowHalfY) * 0.001;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      if (!currentMount) return;
      const w = currentMount.clientWidth || window.innerWidth;
      const h = currentMount.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y = targetX * 1.5 + elapsedTime * 0.08;
      group.rotation.x = targetY * 1.5 + Math.sin(elapsedTime * 0.2) * 0.05;

      icoMesh.rotation.y = elapsedTime * 0.15;
      icoMesh.rotation.x = elapsedTime * 0.1;

      innerMesh.rotation.y = -elapsedTime * 0.25;
      innerMesh.rotation.z = elapsedTime * 0.2;

      torusMesh.rotation.z = elapsedTime * 0.1;
      torusMesh.rotation.y = Math.sin(elapsedTime * 0.3) * 0.4;

      const positionsArray = particles.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positionsArray[i3] += speeds[i].x;
        positionsArray[i3 + 1] += speeds[i].y;
        positionsArray[i3 + 2] += speeds[i].z;

        if (Math.abs(positionsArray[i3]) > 25) speeds[i].x *= -1;
        if (Math.abs(positionsArray[i3 + 1]) > 20) speeds[i].y *= -1;
        if (Math.abs(positionsArray[i3 + 2]) > 15) speeds[i].z *= -1;
      }
      particles.geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      materialsRef.current = null;

      if (currentMount && renderer.domElement && currentMount.contains(renderer.domElement)) {
        currentMount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      icoGeometry.dispose();
      icoWireframeMat.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, []);

  // Dynamically adapt materials when theme switches between light & dark
  useEffect(() => {
    const mats = materialsRef.current;
    if (!mats) return;

    const isDark = theme === "dark";
    mats.icoWireframeMat.color.setHex(isDark ? 0x3b82f6 : 0x2563eb);
    mats.icoWireframeMat.opacity = isDark ? 0.35 : 0.16;
    mats.icoWireframeMat.emissiveIntensity = isDark ? 0.5 : 0.2;

    mats.innerMaterial.color.setHex(isDark ? 0x8b5cf6 : 0x4f46e5);
    mats.innerMaterial.opacity = isDark ? 0.58 : 0.24;
    mats.innerMaterial.emissiveIntensity = isDark ? 0.8 : 0.3;

    mats.torusMaterial.color.setHex(isDark ? 0x06b6d4 : 0x0284c7);
    mats.torusMaterial.opacity = isDark ? 0.38 : 0.2;

    mats.particleMaterial.color.setHex(isDark ? 0x93c5fd : 0x2563eb);
    mats.particleMaterial.opacity = isDark ? 0.72 : 0.42;
    mats.particleMaterial.blending = isDark ? THREE.AdditiveBlending : THREE.NormalBlending;
    mats.particleMaterial.needsUpdate = true;
  }, [theme]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};

export default ThreeHeroCanvas;
