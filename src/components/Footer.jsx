import { FaInstagram, FaTwitter, FaBehance, FaDribbble, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    { icon: <FaInstagram />, url: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaTwitter />, url: 'https://twitter.com', label: 'Twitter' },
    { icon: <FaBehance />, url: 'https://behance.net', label: 'Behance' },
    { icon: <FaDribbble />, url: 'https://dribbble.com', label: 'Dribbble' },
    { icon: <FaLinkedin />, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <FaGithub />, url: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-social">
          {socialLinks.map(link => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
        <p className="footer-text">
          &copy; {new Date().getFullYear()} ArtFolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
