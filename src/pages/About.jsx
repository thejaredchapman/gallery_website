import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import ScrollReveal from '../components/ScrollReveal';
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

        <ScrollReveal direction="up">
          <section className="about-section">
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
          </section>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <section className="about-section">
            <h2>Skills & Expertise</h2>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <ScrollReveal key={skill} direction="up" delay={index * 0.05}>
                  <div className="skill-item">
                    {skill}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.15}>
          <section className="about-section">
            <h2>Experience</h2>
            <div className="timeline">
              {timeline.map((item, index) => (
                <ScrollReveal key={index} direction="left" delay={index * 0.1}>
                  <div className="timeline-item">
                    <span className="timeline-year">{item.year}</span>
                    <div className="timeline-content">
                      <h3>{item.title}</h3>
                      <p>{item.place}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default About;
