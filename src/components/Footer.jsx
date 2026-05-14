import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Sandeep Atwal</h3>
            <p>Frontend Web Developer</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#hero">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#tech-stack">Tech Stack</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Follow Me</h4>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/in/sandeep-kumar-atwal"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="LinkedIn"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/sandeepatwal2301"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title="GitHub"
              >
                GitHub
              </a>
              <a
                href="mailto:sandeepatwal2301@gmail.com"
                className="social-link"
                title="Email"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Sandeep Atwal. All rights reserved.</p>
          <p>Made with <span className="heart">❤️</span> using React.js</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
