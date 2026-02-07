import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSun, FaMoon, FaBars, FaTimes, FaPalette } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import ColorPicker from './ColorPicker';
import './Navbar.css';

const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Gallery' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          ArtFolio
        </Link>

        <div className={`navbar-menu ${menuOpen ? 'active' : ''}`}>
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <button
            className="navbar-btn"
            onClick={() => setShowColorPicker(!showColorPicker)}
            aria-label="Change accent color"
          >
            <FaPalette />
          </button>
          <button
            className="navbar-btn"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button
            className="navbar-btn mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {showColorPicker && (
          <ColorPicker onClose={() => setShowColorPicker(false)} />
        )}
      </div>
    </nav>
  );
};

export default Navbar;
