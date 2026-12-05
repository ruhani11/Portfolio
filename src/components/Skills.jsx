import { useRef, useState, useLayoutEffect } from "react";
import { useReducedMotion } from "framer-motion";

import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";

import "./Skills.css";

const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "C++", icon: SiIcons.SiCplusplus, color: "#659ad2" },
      { name: "Python", icon: FaIcons.FaPython, color: "#ffd343" },
      { name: "JavaScript", icon: SiIcons.SiJavascript, color: "#f7df1e" },
      { name: "TypeScript", icon: SiIcons.SiTypescript, color: "#3178c6" },
      { name: "SQL", icon: FaIcons.FaDatabase, color: "#a4c8e0" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: FaIcons.FaReact, color: "#61dafb" },
      { name: "Next.js", icon: SiIcons.SiNextdotjs, color: "#ffffff" },
      { name: "HTML5", icon: SiIcons.SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: SiIcons.SiCss, color: "#1572b6" },
      { name: "Tailwind CSS", icon: SiIcons.SiTailwindcss, color: "#38bdf8" },
    ],
  },
  {
    title: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: FaIcons.FaNodeJs, color: "#83cd29" },
      { name: "Express.js", icon: SiIcons.SiExpress, color: "#ffffff" },
      { name: "FastAPI", icon: SiIcons.SiFastapi, color: "#009688" },
      { name: "Flask", icon: SiIcons.SiFlask, color: "#ffffff" },
      { name: "REST APIs", icon: FaIcons.FaServer, color: "#ff9279" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: SiIcons.SiPostgresql, color: "#699eca" },
      { name: "MongoDB", icon: SiIcons.SiMongodb, color: "#47a248" },
      { name: "MySQL", icon: SiIcons.SiMysql, color: "#4479a1" },
      { name: "SQLite", icon: SiIcons.SiSqlite, color: "#60b5dd" },
      { name: "Redis", icon: SiIcons.SiRedis, color: "#dc382d" },
    ],
  },
  {
    title: "AI & ML",
    skills: [
      { name: "Agentic AI", icon: FaIcons.FaRobot, color: "#a78bfa" },
      { name: "LLM Integration", icon: FaIcons.FaBrain, color: "#ff9279" },
      { name: "Scikit-learn", icon: SiIcons.SiScikitlearn, color: "#f89939" },
      { name: "OpenCV", icon: SiIcons.SiOpencv, color: "#65c466" },
      { name: "Generative AI", icon: FaIcons.FaBrain, color: "#c084fc" },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "Docker", icon: SiIcons.SiDocker, color: "#2496ed" },
      { name: "Git", icon: FaIcons.FaGitAlt, color: "#f05032" },
      { name: "GitHub", icon: SiIcons.SiGithub, color: "#ffffff" },
      { name: "Vercel", icon: SiIcons.SiVercel, color: "#ffffff" },
      { name: "Render", icon: SiIcons.SiRender, color: "#46e3b7" },
    ],
  },
  {
    title: "Testing & Tools",
    skills: [
      { name: "Postman", icon: SiIcons.SiPostman, color: "#ff6c37" },
      { name: "Jest", icon: SiIcons.SiJest, color: "#c45d73" },
      { name: "pytest", icon: SiIcons.SiPytest, color: "#0a9edc" },
      { name: "Supertest", icon: FaIcons.FaTools, color: "#85c66b" },
    ],
  },
];

const expertise = [
  {
    title: "Backend Engineering",
    icon: FaIcons.FaServer,
    description:
      "Designing REST APIs, authentication workflows, role-based authorization, and reliable server-side application logic.",
    tech: "NODE.JS · EXPRESS · FASTAPI · FLASK",
  },
  {
    title: "Frontend Development",
    icon: FaIcons.FaReact,
    description:
      "Building responsive, interactive interfaces using reusable components, thoughtful state management, and clean UI architecture.",
    tech: "REACT · NEXT.JS · JAVASCRIPT",
  },
  {
    title: "Agentic AI & Automation",
    icon: FaIcons.FaRobot,
    description:
      "Developing intelligent agents, AI-assisted workflows, repository analysis tools, and LLM-powered applications.",
    tech: "PYTHON · LLMs · AI AGENTS",
  },
  {
    title: "Database Systems",
    icon: FaIcons.FaDatabase,
    description:
      "Designing relational and document-based schemas, implementing database operations, and maintaining data integrity.",
    tech: "POSTGRESQL · MONGODB · MYSQL · REDIS",
  },
  {
    title: "Testing & Code Quality",
    icon: FaIcons.FaCode,
    description:
      "Writing unit and integration tests, validating API behaviour, debugging edge cases, and improving application reliability.",
    tech: "JEST · PYTEST · SUPERTEST · POSTMAN",
  },
  {
    title: "Deployment & Development Tools",
    icon: FaIcons.FaTools,
    description:
      "Containerizing applications and deploying full-stack systems using version control and automated development workflows.",
    tech: "DOCKER · GIT · VERCEL · RENDER",
  },
];

/* =========================
   TECHNICAL SKILL ROW
========================= */

function SkillRow({ group }) {
  return (
    <div className="skill-group">
      <div className="skill-group-title">
        {group.title}
      </div>

      <div
        className="skill-grid"
        style={{
          "--skill-count": group.skills.length,
        }}
      >
        {group.skills.map((skill) => {
          const Icon = skill.icon || FaIcons.FaCode;

          return (
            <div
              className="skill-tile"
              key={skill.name}
            >
              <Icon
                className="skill-logo"
                style={{ color: skill.color }}
                aria-hidden="true"
              />

              <span>{skill.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================
   TECHNICAL STACK
========================= */

function TechnicalStack() {
  return (
    <div className="skills-technical">
      <h3 className="skills-subheading">
        Technical Stack
      </h3>

      {skillGroups.map((group) => (
        <SkillRow key={group.title} group={group} />
      ))}
    </div>
  );
}

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

/* =========================
   ENGINEERING EXPERTISE
   STACK-TO-GRID ANIMATION
========================= */

function ExpertiseCards() {
  const gridRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [animation, setAnimation] = useState({
    progress: 1,
    offsets: [],
  });

  useLayoutEffect(() => {
    const grid = gridRef.current;

    if (!grid) return;

    let frame = 0;

    const update = () => {
      const gridRect = grid.getBoundingClientRect();

      const viewportHeight = window.innerHeight;

      const centerX =
        gridRect.left + gridRect.width / 2;

      const centerY =
        gridRect.top + gridRect.height / 2;

      /* Corrected scroll animation timing */

      const start = viewportHeight * 0.88;

      const end = Math.min(
        start - 1,
        Math.max(
          viewportHeight * 0.25,
          viewportHeight - gridRect.height - 24
        )
      );

      const progress =
        reduceMotion || window.innerWidth <= 800
          ? 1
          : clamp(
              (start - gridRect.top) / (start - end)
            );

      const slots = Array.from(grid.children);

      const offsets = slots.map((slot, index) => {
        const rect = slot.getBoundingClientRect();

        const order =
          index - (slots.length - 1) / 2;

        return {
          x:
            centerX -
            (rect.left + rect.width / 2) +
            order * 12,

          y:
            centerY -
            (rect.top + rect.height / 2) +
            order * 7,

          rotation: order * 3,
        };
      });

      setAnimation((previous) => {
        const unchanged =
          Math.abs(previous.progress - progress) < 0.001 &&
          previous.offsets.length === offsets.length &&
          offsets.every((offset, index) => {
            const old = previous.offsets[index];

            return (
              Math.abs(old.x - offset.x) < 0.1 &&
              Math.abs(old.y - offset.y) < 0.1 &&
              old.rotation === offset.rotation
            );
          });

        return unchanged
          ? previous
          : { progress, offsets };
      });
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    window.addEventListener("resize", handleScroll);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleScroll)
        : null;

    observer?.observe(grid);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
        true
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [reduceMotion]);

  return (
    <div className="expertise-grid" ref={gridRef}>
      {expertise.map((item, index) => {
        const Icon = item.icon || FaIcons.FaCode;

        const offset = animation.offsets[index] || {
          x: 0,
          y: 0,
          rotation: 0,
        };

        const delay =
          (index /
            Math.max(1, expertise.length - 1)) *
          0.12;

        const progress = clamp(
          (animation.progress - delay) /
            (1 - delay)
        );

        const smoothProgress =
          progress * progress * (3 - 2 * progress);

        const remaining = 1 - smoothProgress;

        return (
          <div
            className="expertise-slot"
            key={item.title}
          >
            <article
              className="expertise-card"
              style={{
                transform: `
                  translate3d(
                    ${offset.x * remaining}px,
                    ${offset.y * remaining}px,
                    0
                  )
                  rotate(
                    ${offset.rotation * remaining}deg
                  )
                  scale(${1 - remaining * 0.08})
                `,

                zIndex:
                  remaining > 0.01
                    ? 100 - index
                    : 1,
              }}
            >
              <div className="expertise-card-top">
                <div className="expertise-icon">
                  <Icon aria-hidden="true" />
                </div>

                <span className="expertise-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="expertise-tech">
                {item.tech}
              </div>
            </article>
          </div>
        );
      })}
    </div>
  );
}

/* =========================
   MAIN SKILLS SECTION
========================= */

export default function Skills() {
  return (
    <section id="skills">
      <div className="skills-container">
        <div className="skills-header">
          <div className="skills-eyebrow">
            <span />
            03 / SKILLS & EXPERTISE
          </div>

          <h2>
            THE STACK BEHIND{" "}
            <span className="skills-outline">
              THE WORK.
            </span>
          </h2>

          <p>
            Technologies I work with and the engineering
            capabilities I bring to building software.
          </p>
        </div>

        <TechnicalStack />

        <div className="expertise-section">
          <div className="expertise-heading">
            <h3>Engineering Expertise</h3>

            <p>
              Turning technical knowledge into practical,
              reliable software solutions.
            </p>
          </div>

          <ExpertiseCards />
        </div>
      </div>
    </section>
  );
}