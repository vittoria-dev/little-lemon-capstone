import { Link } from "react-router-dom";
import logo from "../img/logo2.png";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo Section */}
        <Link to="/" className="footer-logo">
         <img src={logo} alt="Little Lemon Logo" />
        </Link>

        {/* Navigation */}
        <div className="footer-section">
          <h3>Navigation</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li>123 Main Street</li>
            <li>(123) 456-7890</li>
            <li>info@littlelemon.com</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Social Media</h3>
          <ul>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
          </ul>
        </div>

      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon. All rights reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;