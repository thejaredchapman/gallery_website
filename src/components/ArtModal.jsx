import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaSearchPlus, FaFacebook, FaTwitter, FaPinterest, FaLink, FaCheck } from 'react-icons/fa';
import './ArtModal.css';

const ArtModal = ({ artwork, onClose, onPrev, onNext }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!artwork) return null;

  const toggleZoom = () => {
    setIsZoomed(!isZoomed);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareTitle = `Check out "${artwork.title}" by Alex Rivera`;
  const shareImage = artwork.image;

  const handleShare = (platform) => {
    let url = '';
    switch (platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'pinterest':
        url = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(shareUrl)}&media=${encodeURIComponent(shareImage)}&description=${encodeURIComponent(shareTitle)}`;
        break;
      default:
        return;
    }
    window.open(url, '_blank', 'width=600,height=400');
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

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
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <FaTimes />
          </button>

          <button className="modal-nav modal-prev" onClick={onPrev} aria-label="Previous artwork">
            <FaChevronLeft />
          </button>

          <button className="modal-nav modal-next" onClick={onNext} aria-label="Next artwork">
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
              <button
                className="zoom-button"
                onClick={toggleZoom}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
              >
                <FaSearchPlus />
              </button>
              <img
                src={artwork.image}
                alt={artwork.title}
                className={`modal-image ${isZoomed ? 'zoomed' : ''}`}
                onClick={toggleZoom}
                style={{ cursor: isZoomed ? 'zoom-out' : 'zoom-in' }}
              />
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

              <div className="modal-share">
                <h3 className="share-title">Share this artwork</h3>
                <div className="share-buttons">
                  <button
                    onClick={() => handleShare('facebook')}
                    className="share-btn facebook"
                    aria-label="Share on Facebook"
                  >
                    <FaFacebook />
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="share-btn twitter"
                    aria-label="Share on Twitter"
                  >
                    <FaTwitter />
                  </button>
                  <button
                    onClick={() => handleShare('pinterest')}
                    className="share-btn pinterest"
                    aria-label="Share on Pinterest"
                  >
                    <FaPinterest />
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="share-btn copy"
                    aria-label="Copy link"
                  >
                    {copied ? <FaCheck /> : <FaLink />}
                  </button>
                </div>
                {copied && (
                  <motion.span
                    className="copy-feedback"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    Link copied!
                  </motion.span>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Lightbox for zoomed view */}
        <AnimatePresence>
          {isZoomed && (
            <motion.div
              className="lightbox-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleZoom}
            >
              <motion.img
                src={artwork.image}
                alt={artwork.title}
                className="lightbox-image"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              />
              <button className="lightbox-close" onClick={toggleZoom} aria-label="Close lightbox">
                <FaTimes />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};

export default ArtModal;
