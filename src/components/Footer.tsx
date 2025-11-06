import { Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Newsletter */}
          <div className="footer-section">
            <h3>BE THE FIRST TO KNOW</h3>
            <p>Sign up for updates from mettā muse.</p>
            <div className="footer-newsletter">
              <input
                type="email"
                placeholder="Enter your e-mail..."
              />
              <button>
                SUBSCRIBE
              </button>
            </div>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h3>CONTACT US</h3>
            <div>
              <p>+44 221 133 5360</p>
              <p>customercare@mettamuse.com</p>
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              <h4>CURRENCY</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '1.125rem' }}>🇺🇸</span>
                <span>USD</span>
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.75rem', opacity: 0.6 }}>
                Transactions will be completed in Euros and a currency reference is available on hover.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h3>QUICK LINKS</h3>
            <ul className="footer-links">
              <li><a href="#">Orders & Shipping</a></li>
              <li><a href="#">Join/Login as a Seller</a></li>
              <li><a href="#">Payment & Pricing</a></li>
              <li><a href="#">Return & Refunds</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* About & Social */}
          <div className="footer-section">
            <h3>mettā muse</h3>
            <ul className="footer-links" style={{ marginBottom: '1.5rem' }}>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Stories</a></li>
              <li><a href="#">Artisans</a></li>
              <li><a href="#">Boutiques</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">EU Compliances Docs</a></li>
            </ul>

            <div>
              <h4>FOLLOW US</h4>
              <div className="footer-social">
                <a href="#">
                  <Instagram />
                </a>
                <a href="#">
                  <Linkedin />
                </a>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <h4>mettā muse ACCEPTS</h4>
              <div className="footer-payment">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="footer-payment-img" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="footer-payment-img" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="footer-payment-img" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_%282018%29.svg" alt="Amex" className="footer-payment-img" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple Pay" className="footer-payment-img" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/f9/Shop_Pay_logo.svg" alt="Shop Pay" className="footer-payment-img" />
              </div>
            </div>
          </div>
        </div>

        <div className="footer-copyright">
          Copyright © 2023 mettamuse. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
