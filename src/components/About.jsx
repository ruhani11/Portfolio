import { useRef, useEffect, useState } from "react";

// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";

import "./About.css";

const statement =
  "I turn complex problems into meaningful software through engineering, creativity and intelligent automation.";

const stats = [
  {
    value: "8.06",
    label: "CGPA at Thapar Institute",
  },
  {
    value: "140+",
    label: "Automated Tests in RepoFix AI",
  },
  {
    value: "95.77%",
    label: "Mean EEG Classification Accuracy",
  },
  {
    value: "Semi-Finalist",
    label: "Flipkart GRiD 7.0",
  },
];

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

/* Native scroll-based colour interpolation */

function RevealWord({
  word,
  index,
  total,
  progress,
  reduceMotion,
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(start + 0.15, 1);

  const amount = reduceMotion
    ? 1
    : clamp((progress - start) / (end - start));

  // Light grey (#c4c1bc) to charcoal (#171717)

  const red = Math.round(196 + (23 - 196) * amount);
  const green = Math.round(193 + (23 - 193) * amount);
  const blue = Math.round(188 + (23 - 188) * amount);

  return (
    <span
      className="reveal-word"
      style={{
        color: `rgb(${red}, ${green}, ${blue})`,
      }}
    >
      {word.toUpperCase()}
    </span>
  );
}

export default function About() {
  const scrollRef = useRef(null);
  const stickyRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [progress, setProgress] = useState(0);

  const words = statement.split(" ");

  /* Native scroll tracking */

  useEffect(() => {
    const track = scrollRef.current;
    const sticky = stickyRef.current;

    if (!track || !sticky) return;

    let animationFrame = 0;

    const updateProgress = () => {
      const trackRect = track.getBoundingClientRect();

      const stickyTop =
        parseFloat(window.getComputedStyle(sticky).top) || 0;

      const scrollDistance =
        track.offsetHeight - sticky.offsetHeight;

      if (reduceMotion || scrollDistance <= 0) {
        setProgress(1);
        return;
      }

      const currentProgress = clamp(
        (stickyTop - trackRect.top) / scrollDistance
      );

      setProgress(currentProgress);
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(updateProgress);
    };

    updateProgress();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    window.addEventListener("resize", handleScroll);

    const resizeObserver = new ResizeObserver(handleScroll);

    resizeObserver.observe(track);
    resizeObserver.observe(sticky);

    return () => {
      window.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleScroll);

      resizeObserver.disconnect();

      cancelAnimationFrame(animationFrame);
    };
  }, [reduceMotion]);

  return (
    <section id="about">

      {/* Compact pinned text reveal */}

      <div
        ref={scrollRef}
        className="about-scroll-track"
      >
        <div
          ref={stickyRef}
          className="about-sticky"
        >
          <div className="about-eyebrow">
            <span className="about-accent-line" />
            01 / ABOUT ME
          </div>

          <h2
            className="about-reveal"
            aria-label={statement}
          >
            <span aria-hidden="true">

              {words.map((word, index) => (
                <RevealWord
                  key={index}
                  word={word}
                  index={index}
                  total={words.length}
                  progress={progress}
                  reduceMotion={reduceMotion}
                />
              ))}

            </span>
          </h2>

        </div>
      </div>

      {/* Professional introduction */}

      <div className="about-details">

        <motion.div
          className="about-bio"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.6,
          }}
        >
          <p className="about-eyebrow">
            THE PERSON BEHIND THE CODE
          </p>

          <h3>
            An engineer with a
            <em> product mindset.</em>
          </h3>

          <p>
            I'm Ruhani Bhatia, a 2026 Electronics and Computer
            Engineering graduate from Thapar Institute of
            Engineering and Technology, Patiala.
          </p>

          <p>
            My work spans full-stack development, backend engineering,
            database systems, and Agentic AI. I enjoy developing
            end-to-end software that solves practical problems.
          </p>

          <p>
            From secure APIs and interactive interfaces to intelligent
            agents and machine learning pipelines, I focus on building
            functional, reliable, and meaningful digital products.
          </p>

          <div className="about-tags">
            <span>Product Mindset</span>
            <span>Problem Solving</span>
            <span>End-to-End Development</span>
            <span>AI-Native Engineering</span>
          </div>

        </motion.div>

        {/* Achievement cards */}

        <div className="about-stats">

          {stats.map((stat, index) => (
            <motion.article
              key={stat.label}
              className="about-stat-card"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.5,
                delay: reduceMotion ? 0 : index * 0.1,
              }}
              whileHover={
                reduceMotion ? {} : { y: -5 }
              }
            >
              <div className="stat-card-top">
                <span>0{index + 1}</span>
                <span>↗</span>
              </div>

              <div className="stat-card-content">
                <h4>{stat.value}</h4>
                <p>{stat.label}</p>
              </div>

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
}