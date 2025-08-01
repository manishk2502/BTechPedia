import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBookOpen, 
  FaShareAlt, 
  FaSearch, 
  FaStar, 
  FaUsers,
  FaDownload,
  FaUniversity,
  FaFileUpload,
  FaLaptopCode,
  FaMicrochip,
  FaRobot,
  FaTelegram,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaRegCopyright
} from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to <span className="highlight">BTechPedia</span></h1>
          <h2>The Ultimate B.Tech Study Hub</h2>
          <p className="hero-description">
           Get crisp BTech notes, lab manuals & PYQs – covering all branches and semesters. Our professor-approved materials with 10+ years' solved papers help you study less but score more! Join 50,000+ engineers who trust these curated resources to decode complex concepts faster. From last-minute revisions to viva prep, we’ve got your back. Your engineering success story starts here!
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">5,000+</span>
              <span className="stat-label">Engineering Notes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50+</span>
              <span className="stat-label">Core Subjects</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">8+</span>
              <span className="stat-label">Specializations</span>
            </div>
          </div>
          <div className="hero-buttons">
            <Link to="/browse" className="btn primary-btn">
              <FaSearch className="btn-icon" />
              Find Notes
            </Link>
            <Link to="/upload" className="btn secondary-btn">
              <FaFileUpload className="btn-icon" />
              Upload Notes
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://pluspng.com/img-png/book-png-book-stack-png-image-25686-1024.png" 
            alt="Engineering notes illustration" 
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why <span className="highlight">BTechPedia</span>?</h2>
        <p className="section-description">
          Designed by engineers, for engineers. Here's how we help B.Tech students succeed:
        </p>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <FaLaptopCode />
            </div>
            <h3>CS/IT Resources</h3>
            <p>
              Comprehensive notes for Computer Science including DSA, DBMS, 
              Operating Systems, and more with practical code examples.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaMicrochip />
            </div>
            <h3>ECE/EEE Materials</h3>
            <p>
              Detailed notes for Electronics including Microprocessors, 
              VLSI, Digital Electronics with circuit diagrams.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaRobot />
            </div>
            <h3>Mechanical/AI</h3>
            <p>
              Complete resources for Mechanical Engineering and emerging 
              AI/ML courses with mathematical derivations.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaStar />
            </div>
            <h3>Faculty Approved</h3>
            <p>
              Many notes are verified by professors and toppers from 
              IITs/NITs and other premier institutes.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaUniversity />
            </div>
            <h3>University Specific</h3>
            <p>
              Materials organized by university (VTU, AKTU, Mumbai University etc.) 
              following respective syllabi.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <FaDownload />
            </div>
            <h3>Lab Manuals</h3>
            <p>
              Complete lab files with observations, viva questions, 
              and experiment details for all engineering branches.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <h2>What Engineering Students Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-text">
              "The CSE notes here helped me ace my 3rd semester exams when I missed classes due to illness."
            </div>
            <div className="testimonial-author">
              <div className="author-name">Rahul Sharma</div>
              <div className="author-details">CSE, IIT Bombay</div>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="testimonial-text">
              "Found complete lab manuals with proper diagrams for all my ECE practicals - saved 20+ hours!"
            </div>
            <div className="testimonial-author">
              <div className="author-name">Priya Patel</div>
              <div className="author-details">ECE, NIT Trichy</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/browse">Browse Notes</Link></li>
              <li><Link to="/upload">Upload Notes</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Popular Branches</h3>
            <ul>
              <li><Link to="/branch/cse">Computer Science</Link></li>
              <li><Link to="/branch/ece">Electronics</Link></li>
              <li><Link to="/branch/mech">Mechanical</Link></li>
              <li><Link to="/branch/eee">Electrical</Link></li>
              <li><Link to="/branch/ai">Artificial Intelligence</Link></li>
            </ul>
          </div>
          
          <div className="footer-column">
            <h3>Connect With Us</h3>
            <div className="social-links">
              <a href="mailto:contact@btechpedia.com" target="_blank" rel="noopener noreferrer">
                <SiGmail className="social-icon" /> Email
              </a>
              <a href="https://t.me/btechpedia" target="_blank" rel="noopener noreferrer">
                <FaTelegram className="social-icon" /> Telegram
              </a>
              <a href="https://github.com/btechpedia" target="_blank" rel="noopener noreferrer">
                <FaGithub className="social-icon" /> GitHub
              </a>
              <a href="https://linkedin.com/company/btechpedia" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="social-icon" /> LinkedIn
              </a>
            </div>
            
            <div className="newsletter">
              <h4>Subscribe to Updates</h4>
              <form>
                <input type="email" placeholder="Your email address" />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            <FaRegCopyright /> 2023 BTechPedia. All rights reserved.
          </div>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/faq">FAQ</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;