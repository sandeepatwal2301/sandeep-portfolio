import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio',
      description: 'Responsive personal portfolio website using HTML, CSS, and JavaScript. Showcases projects, skills, and profile with mobile-friendly UI/UX and optimized page layout with clean, reusable code.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      githubLink: 'https://github.com/sandeepatwal2301',
      status: 'Completed',
      icon: '💼'
    },
    {
      id: 2,
      title: 'Mi Store Clone',
      description: 'A responsive e-commerce platform clone built with React.js. Features include product filtering, shopping cart, and complete responsive design. Demonstrates advanced React patterns and state management.',
      technologies: ['React.js', 'CSS3', 'JavaScript'],
      githubLink: 'https://github.com/sandeepatwal2301',
      status: 'Completed',
      icon: '🛍️'
    },
    {
      id: 3,
      title: 'E-Commerce Website',
      description: 'Full-featured e-commerce platform with product listings, shopping cart, checkout functionality, and responsive design. Built with modern technologies for optimal user experience and performance.',
      technologies: ['React.js', 'CSS3', 'JavaScript'],
      githubLink: 'https://github.com/sandeepatwal2301',
      status: 'In Development',
      icon: '🏪'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="projects-header">
          <h2>My Projects</h2>
          <p>Showcasing my frontend development work</p>
          <div className="projects-divider"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-icon">{project.icon}</div>
              <div className="project-status">{project.status}</div>
              
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              
              <div className="project-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
              
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                <span>View on GitHub</span>
                <span className="github-icon">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
