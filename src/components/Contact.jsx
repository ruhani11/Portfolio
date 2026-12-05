import { useState } from "react";
import emailjs from "emailjs-com";

import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaArrowUp,
} from "react-icons/fa";

import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState("idle");

  const sendEmail = async (event) => {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;

    setStatus("sending");

    try {
      await emailjs.sendForm(
        "service_d7vfrbi",
        "template_djq5342",
        form,
        "14O-JjvtgWA7npfM0"
      );

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact">
      <div className="contact-container">

        {/* Section heading */}

        <header className="contact-header">

          <div className="contact-eyebrow">
            <span />
            05 / CONTACT
          </div>

          <h2>
            LET'S BUILD
            <br />
            <span className="contact-outline">
              SOMETHING.
            </span>
          </h2>

          <p className="contact-description">
            Great ideas deserve thoughtful engineering.
            Let's connect and build something meaningful.
          </p>

        </header>

        <div className="contact-wrapper">

          {/* Left side */}

          <div className="contact-information">

            <div className="contact-availability">
              <span className="contact-status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </div>

            <h3>
              Have something
              <br />
              <em>in mind?</em>
            </h3>

            <p className="contact-introduction">
              I'm open to software engineering roles,
              full-stack development opportunities,
              AI-driven projects, and meaningful
              technical collaborations.
            </p>

            {/* Email */}

            <div className="contact-email-block">

              <span className="contact-label">
                DROP ME AN EMAIL
              </span>

              <a
                href="mailto:ruhani.bhatia03@gmail.com"
                className="contact-email"
              >
                ruhani.bhatia03@gmail.com
                <span>↗</span>
              </a>

            </div>

            {/* Social profiles */}

            <div className="contact-social-block">

              <span className="contact-label">
                FIND ME ELSEWHERE
              </span>

              <div className="contact-social-links">

                <a
                  href="https://github.com/ruhani11"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub />

                  <span>GitHub</span>

                  <span className="social-arrow">
                    ↗
                  </span>
                </a>

                <a
                  href="https://www.linkedin.com/in/ruhani-bhatia-a6753727a/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin />

                  <span>LinkedIn</span>

                  <span className="social-arrow">
                    ↗
                  </span>
                </a>

              </div>

            </div>

          </div>

          {/* Right side — Contact form */}

          <div className="contact-form-card">

            <div className="form-heading">

              <span>01 / START A CONVERSATION</span>

              <h3>Send a message.</h3>

              <p>
                Tell me a little about what you have in mind.
              </p>

            </div>

            <form
              className="contact-form"
              onSubmit={sendEmail}
              aria-busy={status === "sending"}
            >

              <div className="contact-field">

                <label htmlFor="contact-name">
                  YOUR NAME
                </label>

                <input
                  id="contact-name"
                  name="user_name"
                  type="text"
                  placeholder="John Doe"
                  autoComplete="name"
                  required
                />

              </div>

              <div className="contact-field">

                <label htmlFor="contact-email">
                  YOUR EMAIL
                </label>

                <input
                  id="contact-email"
                  name="user_email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />

              </div>

              <div className="contact-field">

                <label htmlFor="contact-message">
                  YOUR MESSAGE
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Let's talk about an opportunity..."
                  rows={4}
                  required
                />

              </div>

              {/* Form feedback */}

              <div className="contact-feedback" aria-live="polite">

                {status === "success" && (
                  <p className="contact-success">
                    ✓ Message sent successfully.
                    Thank you for reaching out!
                  </p>
                )}

                {status === "error" && (
                  <p className="contact-error">
                    Unable to send your message.
                    Please try again or contact me by email.
                  </p>
                )}

              </div>

              <button
                type="submit"
                className="contact-submit"
                disabled={status === "sending"}
              >
                <span>
                  {status === "sending"
                    ? "Sending message..."
                    : "Send Message"}
                </span>

                <FaArrowRight />
              </button>

            </form>

          </div>

        </div>

        {/* Bottom strip */}

        <div className="contact-bottom">

          <span>
            GOOD SOFTWARE STARTS WITH A CONVERSATION.
          </span>

          <a href="#hero" className="contact-back-top">
            BACK TO TOP
            <FaArrowUp />
          </a>

        </div>

      </div>
    </section>
  );
}