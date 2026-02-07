import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './ArtModal.css';

const ArtModal = ({ artwork, onClose, onPrev, onNext }) => {
  if (!artwork) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="art-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="art-modal"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>

          <button className="modal-nav modal-prev" onClick={onPrev}>
            <FaChevronLeft />
          </button>

          <button className="modal-nav modal-next" onClick={onNext}>
            <FaChevronRight />
          </button>

          <div className="modal-content">
            <motion.div
              className="modal-image-wrapper"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              key={artwork.id}
              transition={{ duration: 0.3 }}
            >
              <img src={artwork.image} alt={artwork.title} className="modal-image" />
            </motion.div>

            <motion.div
              className="modal-info"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="modal-category">{artwork.category}</span>
              <h2 className="modal-title">{artwork.title}</h2>
              <p className="modal-description">{artwork.description}</p>
              <div className="modal-meta">
                <span className="modal-year">{artwork.year}</span>
                <span className="modal-medium">{artwork.medium}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ArtModal;
