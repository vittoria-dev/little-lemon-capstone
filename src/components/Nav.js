import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../img/logo.svg";
import login from "../img/login-icon.svg";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/">
        <img src={logo} alt="Little Lemon Logo" />
      </Link>

      {/* Hamburger Button */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><Link to="/menu" onClick={() => setMenuOpen(false)}>Menu</Link></li>
        <li><Link to="/booking" onClick={() => setMenuOpen(false)}>Reservations</Link></li>
        <li><Link to="/order" onClick={() => setMenuOpen(false)}>Order Online</Link></li>
        <li>
          <Link to="/login" onClick={() => setMenuOpen(false)}>
            <img src={login} alt="Login" className="login-icon" />
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;