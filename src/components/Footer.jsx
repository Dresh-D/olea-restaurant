import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand-logo">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="13" rx="5" ry="8" fill="currentColor"/>
                <path d="M12 4 Q15 7 12 13 Q9 7 12 4" fill="var(--bg)"/>
              </svg>
            </div>
            <div className="brand-words">Olea</div>
            <p className="brand-tag">
              A Mediterranean kitchen<br />
              in the heart of Lisbon
            </p>
          </div>

          <div className="footer-cols">
            <div className="col">
              <div className="col-title">Visit</div>
              <p>
                Rua das Flores 42<br />
                1200-194 Lisbon<br />
                Portugal
              </p>
            </div>

            <div className="col">
              <div className="col-title">Contact</div>
              <p>
                <a href="tel:+351210000000">+351 21 000 0000</a><br />
                <a href="mailto:hello@olea.pt">hello@olea.pt</a>
              </p>
            </div>

            <div className="col">
              <div className="col-title">Follow</div>
              <p>
                <a href="#" onClick={(e) => e.preventDefault()}>Instagram</a><br />
                <a href="#" onClick={(e) => e.preventDefault()}>Facebook</a><br />
                <a href="#" onClick={(e) => e.preventDefault()}>The Fork</a>
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copy">
            © {new Date().getFullYear()} Olea Lisboa Lda. — All rights reserved.
          </div>
          <div className="footer-legal">
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
            <span>·</span>
            <a href="#" onClick={(e) => e.preventDefault()}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
