
import { useState } from "react";
import { Menu, X } from "lucide-react";
import img from "../../../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "My Work", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="modern-navbar">
      <div className="navbar-inner">

        {/* Logo */}
        <a
          href="#home"
          className="signature-logo"
          onClick={() => setIsOpen(false)}
        >
          <img src={img} alt="Abidur Rahman Logo" className="logo" />
          <span></span>
        </a>

        {/* Active Status */}
        <div className="availability-status">
          <span className="status-dot"></span>
          <span>Active</span>
        </div>

        {/* Desktop Navigation */}
        <div className="desktop-nav">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-pill ${index === 0 ? "active" : ""}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="mobile-nav">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`nav-pill ${index === 0 ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
