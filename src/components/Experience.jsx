// eslint-disable-next-line no-unused-vars
import { motion, useReducedMotion } from "framer-motion";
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

export default function Experience() {
  const reduceMotion = useReducedMotion();

  /* Outer card reveal */

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 45,
      scale: 0.97,
    },

    visible: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: reduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],

        when: "beforeChildren",

        staggerChildren: reduceMotion ? 0 : 0.1,
      },
    },
  };

  /* Inner text reveal */

  const textVariants = {
    hidden: {
      opacity: 0,
      y: 15,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: reduceMotion ? 0 : 0.4,
        ease: "easeOut",
      },
    },
  };

  /* Bullet points reveal */

  const pointsVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.08,
      },
    },
  };

  /* Technology tags reveal */

  const techVariants = {
    hidden: {},

    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.05,
      },
    },
  };

  return (
    <section id="experience">

      <div className="experience-container">

        {/* Section heading */}

        <motion.div
          className="experience-header"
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
          <div className="experience-eyebrow">
            <span />
            02 / EXPERIENCE
          </div>

          <h2>
            LEARNING BY{" "}
            <span className="experience-outline">
              BUILDING.
            </span>
          </h2>

          <p className="experience-subtitle">
            Hands-on experience across software engineering,
            accessible web development, and intelligent systems.
          </p>

        </motion.div>

        {/* Experience timeline */}

        <div className="experience-timeline">

          {experiences.map((exp, index) => (
            <motion.article
              className="experience-entry"
              key={exp.company}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{
                once: true,
                amount: 0.25,
              }}
            >

              {/* Timeline information */}

              <motion.div
                className="experience-meta"
                variants={textVariants}
              >

                <span className="experience-number">
                  0{index + 1}
                </span>

                <span className="experience-duration">
                  {exp.duration}
                </span>

                <span className="experience-location">
                  {exp.location}
                </span>

              </motion.div>

              {/* Outer card reveals first */}

              <motion.div
                className="experience-card"
                variants={cardVariants}
              >

                {/* Category reveal */}

                <motion.div
                  className="experience-card-top"
                  variants={textVariants}
                >
                  <span className="experience-category">
                    {exp.category}
                  </span>
                </motion.div>

                {/* Role reveal */}

                <motion.h3 variants={textVariants}>
                  {exp.role}
                </motion.h3>

                {/* Company reveal */}

                <motion.p
                  className="experience-company"
                  variants={textVariants}
                >
                  {exp.company}
                </motion.p>

                {/* Description reveal */}

                <motion.p
                  className="experience-description"
                  variants={textVariants}
                >
                  {exp.description}
                </motion.p>

                {/* Sequential bullet points */}

                <motion.ul
                  className="experience-points"
                  variants={pointsVariants}
                >

                  {exp.points.map((point, i) => (
                    <motion.li
                      key={i}
                      variants={textVariants}
                    >
                      {point}
                    </motion.li>
                  ))}

                </motion.ul>

                {/* Sequential technology tags */}

                <motion.div
                  className="experience-tech"
                  variants={techVariants}
                >

                  {exp.tech.map((tech) => (
                    <motion.span
                      key={tech}
                      variants={textVariants}
                    >
                      {tech}
                    </motion.span>
                  ))}

                </motion.div>

              </motion.div>

            </motion.article>
          ))}

        </div>

      </div>

    </section>
  );
}