import React from 'react';
import '../styles/Hero.css';

const Hero = () => {
  const downloadResume = () => {
    // Try multiple paths for the resume
    const paths = [
      process.env.PUBLIC_URL + '/Sandeep-Atwal-Resume.pdf',
      '/Sandeep-Atwal-Resume.pdf',
      'Sandeep-Atwal-Resume.pdf'
    ];
    
    // Try to download from the first available path
    const link = document.createElement('a');
    link.href = paths[0];
    link.download = 'Sandeep-Atwal-Resume.pdf';
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // If file not found, open download dialog or show message
    setTimeout(() => {
      console.log('If the file didnt download, please ensure Sandeep-Atwal-Resume.pdf is in the public folder');
    }, 500);
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="gradient-orb gradient-orb-1"></div>
        <div className="gradient-orb gradient-orb-2"></div>
      </div>
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Sandeep Atwal</h1>
          <p className="hero-subtitle">
            Frontend Web Developer passionate about building modern and responsive web applications.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={downloadResume}>
              Download Resume
            </button>
            <a
              href="https://www.linkedin.com/in/sandeep-kumar-atwal"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll down</span>
      </div>
    </section>
  );
};

export default Hero;
