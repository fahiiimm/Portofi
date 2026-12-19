
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const initialData = {
  name: "Alex Morgan",
  role: "Creative Developer",
  bio: "I build beautiful digital experiences using modern web technologies and creative design.",
  email: "alex@example.com",
  location: "India",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  skills: "React, JavaScript, Three.js, UI/UX Design, CSS",
  project1: "3D Portfolio Website",
  project1Desc: "An interactive portfolio built using Three.js.",
  project2: "Task Management App",
  project2Desc: "A productivity application with a modern interface.",
  project3: "Weather Dashboard",
  project3Desc: "A responsive weather application."
};

function Background3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      65,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );

    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.5, 1);

    const material = new THREE.MeshStandardMaterial({
      color: 0x7958ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55
    });

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    const light = new THREE.PointLight(0x8b5cf6, 3);
    light.position.set(3, 3, 5);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambient);

    const particlesGeometry = new THREE.BufferGeometry();
    const positions = [];

    for (let i = 0; i < 500; i++) {
      positions.push(
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 15
      );
    }

    particlesGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.035,
      transparent: true,
      opacity: 0.7
    });

    const particles = new THREE.Points(
      particlesGeometry,
      particlesMaterial
    );

    scene.add(particles);

    let frameId;
    let animationActive = true;

    const animate = () => {
      if (!animationActive) return;

      frameId = requestAnimationFrame(animate);

      sphere.rotation.x += 0.0015;
      sphere.rotation.y += 0.002;

      particles.rotation.y += 0.0003;

      renderer.render(scene, camera);
    };

    animate();

    const resize = () => {
      if (!container.clientWidth || !container.clientHeight) return;

      camera.aspect =
        container.clientWidth / container.clientHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        container.clientWidth,
        container.clientHeight
      );
    };

    window.addEventListener("resize", resize);

    return () => {
      animationActive = false;
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);

      geometry.dispose();
      material.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="background-3d" ref={mountRef} />;
}

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function PortfolioPreview({ data, theme }) {
  const skills = data.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const projects = [
    { title: data.project1, description: data.project1Desc },
    { title: data.project2, description: data.project2Desc },
    { title: data.project3, description: data.project3Desc }
  ];

  return (
    <div className={`portfolio-preview ${theme}`}>
      <div className="preview-nav">
        <span className="preview-logo">
          {data.name.split(" ")[0] || "Portfolio"}.
        </span>
        <span className="preview-status">● Available for work</span>
      </div>

      <section className="preview-hero">
        <span className="preview-tag">HELLO, I'M</span>
        <h1>{data.name || "Your Name"}</h1>
        <h2>{data.role || "Your Professional Title"}</h2>
        <p>{data.bio}</p>

        <a className="preview-contact" href={`mailto:${data.email}`}>
          Contact Me ↗
        </a>

        <div className="preview-location">
          📍 {data.location}
        </div>
      </section>

      <section className="preview-section">
        <h3>MY SKILLS</h3>
        <div className="skill-list">
          {skills.map((skill, index) => (
            <span key={`${skill}-${index}`}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="preview-section">
        <h3>FEATURED PROJECTS</h3>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-card" key={index}>
              <span className="project-number">0{index + 1}</span>
              <h4>{project.title || "Project title"}</h4>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="preview-section preview-footer">
        <h3>LET'S CONNECT</h3>
        <p>{data.email}</p>
        <div className="social-links">
          <a href={data.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href={data.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </section>
    </div>
  );
}

function generateHTML(data, theme) {
  const skills = data.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const projects = [
    [data.project1, data.project1Desc],
    [data.project2, data.project2Desc],
    [data.project3, data.project3Desc]
  ];

  const safe = escapeHTML;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${safe(data.name)} | Portfolio</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:${theme === "light" ? "#f4f4fa" : "#080b16"};
color:${theme === "light" ? "#17172a" : "#fff"};
font-family:Arial,sans-serif;line-height:1.7}
main{max-width:950px;margin:auto;padding:35px 24px}
nav{display:flex;justify-content:space-between;padding:15px 0;
border-bottom:1px solid #8884}
.hero{padding:110px 0 75px}
.tag{color:#9b7bff;letter-spacing:4px;font-size:12px}
h1{font-size:clamp(42px,8vw,76px);margin:15px 0}
h2{color:#a78bfa;font-size:28px}
p{color:${theme === "light" ? "#555" : "#aaa"}}
.button{display:inline-block;padding:12px 22px;background:#7958ff;
color:white;text-decoration:none;border-radius:8px;margin-top:15px}
section{margin:65px 0}
h3{letter-spacing:3px;color:#a78bfa;font-size:14px}
.skills{display:flex;gap:10px;flex-wrap:wrap}
.skills span,.project{padding:16px;border:1px solid #8885;
border-radius:12px}
.projects{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:15px}
a{color:#a78bfa}
footer{border-top:1px solid #8885;padding:25px 0}
</style>
</head>
<body>
<main>
<nav><strong>${safe(data.name.split(" ")[0])}.</strong>
<span>Available for work</span></nav>
<div class="hero">
<div class="tag">HELLO, I'M</div>
<h1>${safe(data.name)}</h1>
<h2>${safe(data.role)}</h2>
<p>${safe(data.bio)}</p>
<a class="button" href="mailto:${safe(data.email)}">Contact Me</a>
<p>📍 ${safe(data.location)}</p>
</div>
<section><h3>MY SKILLS</h3><div class="skills">
${skills.map(s => `<span>${safe(s)}</span>`).join("")}
</div></section>
<section><h3>FEATURED PROJECTS</h3><div class="projects">
${projects.map(([title, desc]) => `
<div class="project"><h2>${safe(title)}</h2>
<p>${safe(desc)}</p></div>`).join("")}
</div></section>
<footer><h3>LET'S CONNECT</h3>
<p>${safe(data.email)}</p>
<a href="${safe(data.github)}">GitHub</a> |
<a href="${safe(data.linkedin)}">LinkedIn</a>
</footer>
</main>
</body>
</html>`;
}

export default function App() {
  const [data, setData] = useState(initialData);
  const [theme, setTheme] = useState("dark");
  const [copied, setCopied] = useState(false);

  const updateField = (field, value) => {
    setData((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  const downloadPortfolio = () => {
    const html = generateHTML(data, theme);
    const blob = new Blob([html], {
      type: "text/html;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "my-portfolio.html";
    link.click();

    URL.revokeObjectURL(url);
  };

  const copyPortfolio = async () => {
    try {
      await navigator.clipboard.writeText(generateHTML(data, theme));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Clipboard access failed. Please use Download instead.");
    }
  };

  const resetForm = () => {
    setData(initialData);
    setTheme("dark");
  };

  return (
    <div className="app">
      <Background3D />

      <header className="header">
        <a href="#" className="brand">
          <span className="brand-icon">✦</span>
          PORTFOLIO<span className="brand-accent">3D</span>
        </a>

        <span className="header-label">
          CREATIVE PORTFOLIO BUILDER
        </span>

        <button className="reset-button" onClick={resetForm}>
          ↻ Reset
        </button>
      </header>

      <main className="main-container">
        <section className="intro">
          <span className="eyebrow">BUILD YOUR DIGITAL IDENTITY</span>
          <h1>
            Your portfolio,
            <br />
            <span>your universe.</span>
          </h1>
          <p>
            Create an impressive personal portfolio with a
            beautiful interactive design. No coding required.
          </p>
        </section>

        <div className="workspace">
          <section className="editor glass">
            <div className="section-heading">
              <div>
                <span className="step-label">STEP 01</span>
                <h2>Personal Details</h2>
              </div>
              <span className="edit-icon">✎</span>
            </div>

            <div className="form-group">
              <label>FULL NAME</label>
              <input
                value={data.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label>PROFESSIONAL TITLE</label>
              <input
                value={data.role}
                onChange={(e) => updateField("role", e.target.value)}
                placeholder="e.g. Frontend Developer"
              />
            </div>

            <div className="form-group">
              <label>ABOUT YOU</label>
              <textarea
                rows="4"
                value={data.bio}
                onChange={(e) => updateField("bio", e.target.value)}
                placeholder="Write a short introduction"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>EMAIL</label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>LOCATION</label>
                <input
                  value={data.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />
              </div>
            </div>

            <div className="divider" />

            <div className="section-heading">
              <div>
                <span className="step-label">STEP 02</span>
                <h2>Skills & Expertise</h2>
              </div>
              <span className="edit-icon">✧</span>
            </div>

            <div className="form-group">
              <label>SKILLS (SEPARATE WITH COMMAS)</label>
              <textarea
                rows="3"
                value={data.skills}
                onChange={(e) => updateField("skills", e.target.value)}
              />
            </div>

            <div className="divider" />

            <div className="section-heading">
              <div>
                <span className="step-label">STEP 03</span>
                <h2>Your Projects</h2>
              </div>
              <span className="edit-icon">⌘</span>
            </div>

            {[1, 2, 3].map((number) => (
              <div className="project-input" key={number}>
                <label>PROJECT 0{number}</label>
                <input
                  value={data[`project${number}`]}
                  onChange={(e) =>
                    updateField(`project${number}`, e.target.value)
                  }
                  placeholder="Project name"
                />
                <input
                  value={data[`project${number}Desc`]}
                  onChange={(e) =>
                    updateField(`project${number}Desc`, e.target.value)
                  }
                  placeholder="Project description"
                />
              </div>
            ))}

            <div className="divider" />

            <div className="section-heading">
              <div>
                <span className="step-label">STEP 04</span>
                <h2>Social Links</h2>
              </div>
              <span className="edit-icon">↗</span>
            </div>

            <div className="form-group">
              <label>GITHUB URL</label>
              <input
                type="url"
                value={data.github}
                onChange={(e) => updateField("github", e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>LINKEDIN URL</label>
              <input
                type="url"
                value={data.linkedin}
                onChange={(e) => updateField("linkedin", e.target.value)}
              />
            </div>

            <div className="divider" />

            <div className="section-heading">
              <div>
                <span className="step-label">FINAL STEP</span>
                <h2>Choose a Theme</h2>
              </div>
            </div>

            <div className="theme-options">
              <button
                className={`theme-button dark-choice ${theme === "dark" ? "selected" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <span /> Dark
              </button>

              <button
                className={`theme-button light-choice ${theme === "light" ? "selected" : ""}`}
                onClick={() => setTheme("light")}
              >
                <span /> Light
              </button>
            </div>

            <div className="export-actions">
              <button className="download-button" onClick={downloadPortfolio}>
                ↓ Download Portfolio
              </button>

              <button className="copy-button" onClick={copyPortfolio}>
                {copied ? "✓ Copied!" : "Copy HTML"}
              </button>
            </div>
          </section>

          <section className="preview-column">
            <div className="preview-heading">
              <div>
                <span className="step-label">LIVE OUTPUT</span>
                <h2>Portfolio Preview</h2>
              </div>
              <span className="live-indicator">
                <span /> LIVE
              </span>
            </div>

            <PortfolioPreview data={data} theme={theme} />

            <p className="preview-note">
              ✦ Changes appear automatically as you edit.
            </p>
          </section>
        </div>

        <footer className="app-footer">
          <span>PORTFOLIO3D © 2026</span>
          <span>CRAFTED WITH REACT + THREE.JS</span>
        </footer>
      </main>
    </div>
  );
}
