// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import "./Experience.css";

const experiences = [
  {
    role: "Full Stack Software Developer Intern",
    company: "SK Info Techies",
    location: "Noida, India",
    duration: "Jan 2026 – Jun 2026",
    category: "Full-Stack Development",

    description:
      "Built SpendWise — a production-deployed full-stack shopping list and budget management application — alongside company website development and API integration work.",

    points: [
      "Built SpendWise end-to-end with 5 modules: Authentication, Shopping Lists, Products, Categories, and Units of Measure.",
      "Designed and shipped 20+ REST API endpoints with structured error handling across 5 MongoDB collections.",
      "Implemented JWT login, OTP email verification, Google OAuth, signup, and password reset workflows.",
      "Configured GitHub Actions CI/CD, frontend deployment on Vercel, backend deployment on Render, and MongoDB Atlas.",
      "Collaborated with 2+ senior developers across 10+ code reviews and validated endpoints through Postman.",
    ],

    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "Postman",
    ],
  },

  {
    role: "Web Development Intern",
    company: "Bhagat Puran Singh School for the Deaf",
    location: "Amritsar, India",
    duration: "Jun 2025 – Jul 2025",
    category: "Accessible Web Development",

    description:
      "Built an accessible web-based Sign Language Dictionary to support learning and improve content discovery through responsive UI design.",

    points: [
      "Built a single-page Sign Language Dictionary application featuring 1,500+ entries.",
      "Extracted 1,500+ sign language videos using Python automation, with metadata stored through Google Sheets API.",
      "Delivered real-time search functionality, reducing content lookup time by approximately 50%.",
      "Validated search accuracy and tested responsiveness across 3+ screen sizes.",
    ],

    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Python",
      "Google Sheets API",
    ],
  },

  {
    role: "Summer Research Intern",
    company: "Thapar Institute of Engineering and Technology",
    location: "Patiala, India",
    duration: "Jun 2024 – Aug 2024",
    category: "Machine Learning & Research",

    description:
      "Developed research-oriented machine learning workflows for EEG-based ADHD/ASD classification, covering preprocessing, feature engineering, model training, and evaluation.",

    points: [
      "Achieved 95.77% mean classification accuracy using FCNN, with 95.90% precision and 95.68% recall.",
      "Engineered Python-based machine learning pipelines across 2 clinical datasets covering 136 subjects.",
      "Applied ICA, EMD, and ATAR artifact removal techniques, with ATAR demonstrating the strongest preprocessing performance.",
      "Applied SHAP for feature selection and compared CNN1D, XGBoost, FCNN, and CNN-LSTM models.",
    ],

    tech: [
      "Python",
      "Scikit-learn",
      "SHAP",
      "Pandas",
      "NumPy",
      "Machine Learning",
    ],
  },
];

const clamp = (value) => Math.max(0, Math.min(1, value));

function revealStyle(progress, start, end, distance = 12) {
  const t = clamp((progress - start) / (end - start));
  const eased = t * t * (3 - 2 * t);

  return {
    opacity: eased,
    y: (1 - eased) * distance,
  };
}

/* Each desktop card stays in place while its content is revealed. */
function ExperienceEntry({ exp, index, reduceMotion }) {
  const trackRef = useRef(null);
  const entryRef = useRef(null);
  const revealedRef = useRef(0);
  const [layout, setLayout] = useState({
    pinned: false,
    height: 0,
    top: 0,
    progress: 0,
  });

  useLayoutEffect(() => {
    const track = trackRef.current;
    const entry = entryRef.current;
    if (!track || !entry) return;

    const navbar = document.querySelector(".navbar");
    let frame = 0;
    let revealFrame = 0;
    let startTime = null;
    let revealProgress = revealedRef.current;

    // A single scroll trigger starts the whole card animation.
    // The animation then continues automatically, even if scrolling stops.
    const reveal = (now) => {
      if (startTime === null) startTime = now - revealProgress * 1050;

      const duration = 1050;
      revealProgress = Math.max(
        revealProgress,
        clamp((now - startTime) / duration)
      );

      revealedRef.current = revealProgress;

      setLayout((previous) => ({
        ...previous,
        progress: Math.max(previous.progress, revealProgress),
      }));

      revealFrame =
        revealProgress < 1 ? requestAnimationFrame(reveal) : 0;
    };

    const update = () => {
      const viewportHeight = window.innerHeight;
      const pinTop = (navbar?.getBoundingClientRect().height || 0) + 22;
      const entryHeight = entry.offsetHeight;
      const trackTop = track.getBoundingClientRect().top;

      const pinned =
        !reduceMotion &&
        window.innerWidth > 900 &&
        entryHeight > 0 &&
        entryHeight + pinTop + 28 <= viewportHeight;

      const travel = Math.round(
        Math.max(140, Math.min(200, viewportHeight * 0.22))
      );
      const lead = Math.min(160, viewportHeight * 0.2);
      const hold = 36;

      // When skipping past a card quickly, show its full content.
      // Smaller devices use normal scrolling with fully visible content.
      if (!pinned || trackTop <= pinTop - travel) {
        revealProgress = 1;
        revealedRef.current = 1;
        cancelAnimationFrame(revealFrame);
        revealFrame = 0;
      } else if (
        trackTop <= pinTop + lead &&
        revealProgress < 1 &&
        !revealFrame
      ) {
        revealFrame = requestAnimationFrame(reveal);
      }

      const updated = {
        pinned,
        height: pinned ? entryHeight + travel + hold : 0,
        top: pinTop,
        progress: revealProgress,
      };

      setLayout((previous) => {
        const next = {
          ...updated,
          progress: Math.max(previous.progress, updated.progress),
        };

        return previous.pinned === next.pinned &&
          previous.height === next.height &&
          previous.top === next.top &&
          previous.progress === next.progress
          ? previous
          : next;
      });
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;

    observer?.observe(entry);
    if (navbar) observer?.observe(navbar);

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(revealFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [reduceMotion]);

  const p = layout.progress;
  const bulletSpan = 0.36 / exp.points.length;
  const techSpan = 0.12 / exp.tech.length;

  return (
    <div
      ref={trackRef}
      className={`experience-scroll-track ${layout.pinned ? "is-pinned" : ""}`}
      style={
        layout.pinned
          ? {
              height: layout.height,
              "--experience-pin-top": `${layout.top}px`,
            }
          : undefined
      }
    >
      <article ref={entryRef} className="experience-entry">
        <motion.div
          className="experience-meta"
          style={revealStyle(p, 0, 0.12)}
        >
          <span className="experience-number">
            0{index + 1}
          </span>
          <span className="experience-duration">{exp.duration}</span>
          <span className="experience-location">{exp.location}</span>
        </motion.div>

        <motion.div
          className="experience-card"
          style={revealStyle(p, 0, 0.14)}
        >
          <motion.div
            className="experience-card-top"
            style={revealStyle(p, 0.14, 0.24)}
          >
            <span className="experience-category">{exp.category}</span>
          </motion.div>

          <motion.h3 style={revealStyle(p, 0.22, 0.34)}>
            {exp.role}
          </motion.h3>

          <motion.p
            className="experience-company"
            style={revealStyle(p, 0.30, 0.42)}
          >
            {exp.company}
          </motion.p>

          <motion.p
            className="experience-description"
            style={revealStyle(p, 0.38, 0.50)}
          >
            {exp.description}
          </motion.p>

          <ul className="experience-points">
            {exp.points.map((point, i) => (
              <motion.li
                key={point}
                style={revealStyle(
                  p,
                  0.50 + i * bulletSpan,
                  0.50 + (i + 1) * bulletSpan
                )}
              >
                {point}
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="experience-tech"
            style={revealStyle(p, 0.84, 0.88, 0)}
          >
            {exp.tech.map((tech, i) => (
              <motion.span
                key={tech}
                style={revealStyle(
                  p,
                  0.88 + i * techSpan,
                  0.88 + (i + 1) * techSpan,
                  5
                )}
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </article>
    </div>
  );
}

export default function Experience() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="experience">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >
          <div className="experience-eyebrow">
            <span />
            02 / EXPERIENCE
          </div>

          <h2>
            LEARNING BY{" "}
            <span className="experience-outline">BUILDING.</span>
          </h2>

          <p className="experience-subtitle">
            Hands-on experience across software engineering,
            accessible web development, and intelligent systems.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <ExperienceEntry
              key={exp.company}
              exp={exp}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
