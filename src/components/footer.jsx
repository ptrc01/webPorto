import logoImg from "../assets/logo.png";

export default function Footer() {
  return (
    <div className="footer-wrapper"> 
      <div className="container">
        <footer className="footer">
          <div className="logo">
            <img src={logoImg} alt="Logo" />
          </div>

          <p>
            @ 2026 <span className="highlight">GABY</span>. Minimal form. Strong presence.
            </p>
        </footer>
      </div>
    </div>
  );
}