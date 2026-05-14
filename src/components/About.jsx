import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-header">
          <h2>About Me</h2>
          <div className="about-divider"></div>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm an entry-level Software Engineer with a strong passion for web development and application design. 
              Currently pursuing my Bachelor's in Computer Application at JECRC University, I specialize in full-stack development using the MERN stack (MongoDB, Express.js, React.js, Node.js).
            </p>
            <p>
              With hands-on experience in building responsive web applications and complex systems, I have demonstrated proficiency in frontend technologies like React.js, HTML5, and CSS3, 
              combined with backend expertise in Node.js and Express.js, backed by database management with MongoDB.
            </p>
            <p>
              My development approach focuses on clean, maintainable code and user-centric design principles. I'm proficient in debugging, problem-solving, and collaborating with teams to deliver high-quality solutions. 
              I also have experience integrating third-party services like Cloudinary for image management and payment gateways like Razorpay.
            </p>
            <p>
              I believe in continuous learning and staying updated with modern web development practices. Recently, I secured a Top 5 position in the INNOV8 Hackathon at JECRC, 
              where I contributed to developing a startup-based tech solution with a team of 4 developers.
            </p>
            <p>
              Driven by a desire to create impactful digital solutions, I'm actively seeking opportunities to grow as a software engineer and contribute to innovative projects in application development, web development, or backend engineering.
            </p>
          </div>
          
          <div className="about-highlights">
            <div className="highlight-item">
              <span className="highlight-icon">🎨</span>
              <h3>UI/UX Design</h3>
              <p>Creating beautiful and intuitive user interfaces</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">📱</span>
              <h3>Responsive Design</h3>
              <p>Ensuring perfect experience across all devices</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">⚛️</span>
              <h3>React.js</h3>
              <p>Building dynamic and interactive applications</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">🚀</span>
              <h3>Performance</h3>
              <p>Optimizing for speed and user experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
