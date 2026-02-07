import { useState } from 'react';
import { motion } from 'framer-motion';
import ArtCard from '../components/ArtCard';
import ArtModal from '../components/ArtModal';
import './Gallery.css';

// Sample artwork data - replace with your actual art
const artworks = [
  {
    id: 1,
    title: 'Ethereal Dreams',
    category: 'Digital Art',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800',
    description: 'A digital exploration of consciousness and dreams, blending vibrant colors with abstract forms to capture the essence of the subconscious mind.',
    year: '2024',
    medium: 'Digital Painting'
  },
  {
    id: 2,
    title: 'Urban Solitude',
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800',
    description: 'Capturing the quiet moments in bustling city life, this piece reflects on isolation within crowds.',
    year: '2024',
    medium: 'Digital Photography'
  },
  {
    id: 3,
    title: 'Nature\'s Symphony',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=800',
    description: 'An intricate illustration celebrating the harmony of natural elements, from flowing water to dancing leaves.',
    year: '2023',
    medium: 'Digital Illustration'
  },
  {
    id: 4,
    title: 'Geometric Chaos',
    category: 'Abstract',
    image: 'https://images.unsplash.com/photo-1509909756405-be0199881695?w=800',
    description: 'Order emerging from chaos through geometric patterns and bold color choices.',
    year: '2024',
    medium: 'Vector Art'
  },
  {
    id: 5,
    title: 'Midnight Garden',
    category: 'Digital Art',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800',
    description: 'A mystical garden scene bathed in moonlight, where flora takes on an otherworldly glow.',
    year: '2023',
    medium: 'Digital Painting'
  },
  {
    id: 6,
    title: 'Neon Reflections',
    category: 'Photography',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800',
    description: 'Urban nightscapes captured through rain-soaked windows, creating natural abstract patterns.',
    year: '2024',
    medium: 'Digital Photography'
  },
  {
    id: 7,
    title: 'Fluid Motion',
    category: 'Abstract',
    image: 'https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=800',
    description: 'Exploring the beauty of liquid dynamics through vibrant, flowing forms.',
    year: '2024',
    medium: '3D Render'
  },
  {
    id: 8,
    title: 'Silent Whispers',
    category: 'Illustration',
    image: 'https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=800',
    description: 'A delicate portrayal of unspoken emotions through minimalist line work and subtle colors.',
    year: '2023',
    medium: 'Digital Illustration'
  },
];

const categories = ['All', ...new Set(artworks.map(a => a.category))];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const filteredArtworks = selectedCategory === 'All'
    ? artworks
    : artworks.filter(a => a.category === selectedCategory);

  const handlePrev = () => {
    const currentIndex = filteredArtworks.findIndex(a => a.id === selectedArtwork.id);
    const prevIndex = currentIndex === 0 ? filteredArtworks.length - 1 : currentIndex - 1;
    setSelectedArtwork(filteredArtworks[prevIndex]);
  };

  const handleNext = () => {
    const currentIndex = filteredArtworks.findIndex(a => a.id === selectedArtwork.id);
    const nextIndex = currentIndex === filteredArtworks.length - 1 ? 0 : currentIndex + 1;
    setSelectedArtwork(filteredArtworks[nextIndex]);
  };

  return (
    <div className="gallery-page">
      <motion.div
        className="gallery-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Art Gallery</h1>
        <p>Explore my collection of digital art, illustrations, and photography</p>
      </motion.div>

      <motion.div
        className="gallery-filters"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </motion.div>

      <div className="gallery-grid">
        {filteredArtworks.map((artwork, index) => (
          <ArtCard
            key={artwork.id}
            artwork={artwork}
            index={index}
            onClick={setSelectedArtwork}
          />
        ))}
      </div>

      {selectedArtwork && (
        <ArtModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </div>
  );
};

export default Gallery;
