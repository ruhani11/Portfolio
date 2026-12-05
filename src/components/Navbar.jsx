import { useEffect, useRef, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import "./Navbar.css";

const navItems = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const darkSections = [
  "experience",
  "skills",
  "projects",
];

export default function Navbar() {
  const navbarRef = useRef(null);

  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  /* =========================
     ACTIVE SECTION + THEME
  ========================= */

  useEffect(() => {
    const handleScroll = () => {
      let current = "hero";

      const navbarBottom =
        navbarRef.current?.getBoundingClientRect().bottom || 75;

      navItems.forEach(({ id }) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <=
            navbarBottom + 8
        ) {
          current = id;
        }
      });

      /* Opposite navbar colour */

      setTheme(
        darkSections.includes(current)
          ? "light"
          : "dark"
      );

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      setActive(reachedBottom ? "contact" : current);

      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  /* =========================
     CLOSE MOBILE MENU
  ========================= */

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  /* =========================
     SMOOTH NAVIGATION
  ========================= */

  const scrollToSection = (event, id) => {
    const section = document.getElementById(id);

    if (!section) return;

    event.preventDefault();

    setMenuOpen(false);
    setActive(id);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    section.scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <nav
      ref={navbarRef}
      className={`navbar navbar-${theme} ${
        scrolled ? "scrolled" : ""
      }`}
      aria-label="Main navigation"
    >
      <div className="navbar-container">

        {/* Personal Branding */}

        <a
          href="#hero"
          className="navbar-brand"
          onClick={(event) =>
            scrollToSection(event, "hero")
          }
          aria-label="Ruhani Bhatia — Home"
        >
          <span className="navbar-logo">
            RB<span>.</span>
          </span>

          <span className="navbar-name">
            Ruhani Bhatia
          </span>
        </a>

        {/* Navigation Links */}

        <ul
          id="navbar-menu"
          className={`nav-links ${
            menuOpen ? "nav-open" : ""
          }`}
        >
          {navItems.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={active === id ? "active" : ""}
                aria-current={
                  active === id ? "location" : undefined
                }
                onClick={(event) =>
                  scrollToSection(event, id)
                }
              >
                {label}
              </a>
            </li>
          ))}

          {/* Mobile Resume */}

          <li className="mobile-resume-item">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-resume"
              onClick={() => setMenuOpen(false)}
            >
              View Resume ↗
            </a>
          </li>
        </ul>

        {/* Desktop Resume */}

        <div className="navbar-actions">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-resume"
          >
            Resume <FaArrowRight />
          </a>
        </div>

        {/* Mobile Menu Toggle */}

        <button
          className="navbar-toggle"
          type="button"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label={
            menuOpen
              ? "Close navigation"
              : "Open navigation"
          }
          aria-expanded={menuOpen}
          aria-controls="navbar-menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>
    </nav>
  );
}