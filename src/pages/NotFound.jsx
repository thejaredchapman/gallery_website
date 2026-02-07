import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHome, FaSearch } from 'react-icons/fa';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-page">
      <motion.div
        className="not-found-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="not-found-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <span className="not-found-number">404</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          className="not-found-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </motion.p>

        <motion.div
          className="not-found-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/" className="not-found-btn primary">
            <FaHome />
            Back to Gallery
          </Link>
          <Link to="/contact" className="not-found-btn secondary">
            <FaSearch />
            Get Help
          </Link>
        </motion.div>

        <motion.div
          className="not-found-suggestions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="suggestions-title">You might be interested in:</p>
          <ul className="suggestions-list">
            <li><Link to="/">Browse Art Gallery</Link></li>
            <li><Link to="/about">Learn About the Artist</Link></li>
            <li><Link to="/contact">Get in Touch</Link></li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
