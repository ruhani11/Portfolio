// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaArrowDown,
  FaArrowRight,
} from "react-icons/fa";

import "./Hero.css";

const headingLines = [
  { text: "I BUILD SOFTWARE.", className: "hero-solid" },
  { text: "SOLVE PROBLEMS.", className: "hero-outline" },
  { text: "ENGINEER WITH AI.", className: "hero-accent" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="hero" className="hero">
      <div className="hero-container">

        <motion.div
          className="hero-top"
          initial={reduceMotion ? false : { opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-intro">
            HELLO, I'M RUHANI BHATIA
          </span>

          <span className="hero-status">
            <span className="status-dot"></span>
            Open to opportunities
          </span>
        </motion.div>

        {/* Cinematic text reveal */}

        <h1 className="hero-heading">
          {headingLines.map((line, index) => (
            <span className="hero-line" key={line.text}>

              <motion.span
                className={line.className}
                initial={
                  reduceMotion
                    ? false
                    : { y: "115%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.95,
                  delay: reduceMotion ? 0 : 0.15 + index * 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {line.text}
              </motion.span>

            </span>
          ))}
        </h1>

        <motion.div
          className="hero-bottom"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            delay: reduceMotion ? 0 : 0.9,
          }}
        >
          <div className="hero-information">

            <h2>
              Software Engineer | Full-Stack Developer
            </h2>

            <p>
              Electronics and Computer Engineering graduate from Thapar
              Institute of Engineering and Technology. I build full-stack
              applications, reliable backend systems, and intelligent
              AI-powered solutions with a product-oriented engineering
              mindset.
            </p>

            <div className="hero-actions">

              <a href="#projects" className="hero-primary">
                Explore My Work <FaArrowRight />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-secondary"
              >
                View Resume ↗
              </a>

            </div>
          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/ruhani11"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ruhani-bhatia-a6753727a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <FaLinkedin />
            </a>

          </div>
        </motion.div>

        <a href="#about" className="hero-scroll">
          <FaArrowDown />
          SCROLL TO EXPLORE
        </a>

      </div>
    </section>
  );
}