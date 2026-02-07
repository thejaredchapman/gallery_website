import { motion } from 'framer-motion';
import './ArtCard.css';

const ArtCard = ({ artwork, index, onClick }) => {
  return (
    <motion.div
      className="art-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ y: -10 }}
      onClick={() => onClick(artwork)}
    >
      <div className="art-card-image-wrapper">
        <motion.img
          src={artwork.image}
          alt={artwork.title}
          className="art-card-image"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
        />
        <div className="art-card-overlay">
          <span className="view-text">View Details</span>
        </div>
      </div>
      <div className="art-card-info">
        <h3 className="art-card-title">{artwork.title}</h3>
        <p className="art-card-category">{artwork.category}</p>
      </div>
    </motion.div>
  );
};

export default ArtCard;
