import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <a className="footer__contact" href="mailto:info@stadium-hub.com">
          info@stadium-hub.com
        </a>
        <span className="footer__copy">© 2026 Stadium Hub</span>
        <div className="footer__links">
          <a href="#cookies">Cookies</a>
          <a href="#privacy">Політика конфіденційності</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
