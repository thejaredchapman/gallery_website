import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import './About.css';

const About = () => {
  const skills = [
    'Digital Painting',
    'Illustration',
    'Photo Manipulation',
    '3D Modeling',
    'UI/UX Design',
    'Motion Graphics',
  ];

  const timeline = [
    { year: '2024', title: 'Senior Digital Artist', place: 'Creative Studio XYZ' },
    { year: '2022', title: 'Freelance Artist', place: 'Self-employed' },
    { year: '2020', title: 'Junior Designer', place: 'Design Agency ABC' },
    { year: '2018', title: 'BFA in Digital Arts', place: 'Art University' },
  ];

  return (
    <div className="about-page">
      <div className="about-container">
        <motion.div
          className="about-hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
              alt="Artist portrait"
              className="about-image"
            />
          </div>
          <div className="about-intro">
            <span className="about-greeting">Hello, I'm</span>
            <h1>Alex Rivera</h1>
            <p className="about-tagline">Digital Artist & Creative Designer</p>
            <p className="about-bio">
              I'm a passionate digital artist based in San Francisco, specializing in creating
              visually stunning artwork that tells stories and evokes emotions. With over 6 years
              of experience in the creative industry, I blend traditional art principles with
              cutting-edge digital techniques.
            </p>
            <button className="download-btn">
              <FaDownload />
              Download Resume
            </button>
          </div>
        </motion.div>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2>My Story</h2>
          <div className="about-story">
            <p>
              My journey into digital art began in my teenage years when I first discovered
              the magic of creating worlds from nothing but imagination and pixels. What started
              as a hobby quickly evolved into a lifelong passion and career.
            </p>
            <p>
              I believe that art has the power to connect people, spark conversations, and
              transform perspectives. Every piece I create is an opportunity to explore new
              ideas and push the boundaries of what's possible in the digital realm.
            </p>
            <p>
              When I'm not creating art, you can find me exploring nature for inspiration,
              attending art exhibitions, or experimenting with new techniques and tools.
            </p>
          </div>
        </motion.section>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2>Skills & Expertise</h2>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                className="skill-item"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="about-section"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2>Experience</h2>
          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <span className="timeline-year">{item.year}</span>
                <div className="timeline-content">
                  <h3>{item.title}</h3>
                  <p>{item.place}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;
