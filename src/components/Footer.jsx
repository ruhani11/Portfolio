import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <span className="footer-logo">
            RB<span>.</span>
          </span>

          <div>
            <h3>Ruhani Bhatia</h3>
            <p>Software Engineer</p>
          </div>
        </div>

        <div className="footer-credit">
          DESIGNED & ENGINEERED BY ME.
        </div>

        <div className="footer-copyright">
          © {new Date().getFullYear()} Ruhani Bhatia.
          All rights reserved.
        </div>

      </div>
    </footer>
  );
}