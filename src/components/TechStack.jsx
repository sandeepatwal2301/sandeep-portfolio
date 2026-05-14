import React from 'react';
import '../styles/TechStack.css';

const TechStack = () => {
  const technologies = [
    {
      id: 1,
      name: 'React.js',
      icon: '⚛️',
      description: 'Component-based UI development and state management'
    },
    {
      id: 2,
      name: 'Node.js & Express.js',
      icon: '🖥️',
      description: 'Backend development and API creation'
    },
    {
      id: 3,
      name: 'MongoDB',
      icon: '🗄️',
      description: 'NoSQL database design and management'
    },
    {
      id: 4,
      name: 'HTML5 & CSS3',
      icon: '🎨',
      description: 'Semantic markup and responsive styling'
    },
    {
      id: 5,
      name: 'JavaScript',
      icon: '⚡',
      description: 'Dynamic and interactive features'
    },
    {
      id: 6,
      name: 'C++ & Java',
      icon: '💻',
      description: 'Core programming and problem solving'
    },
  ];

  return (
    <section id="tech-stack" className="tech-stack">
      <div className="tech-stack-container">
        <div className="tech-stack-header">
          <h2>Tech Stack</h2>
          <p>Technologies I work with</p>
          <div className="tech-stack-divider"></div>
        </div>

        <div className="tech-grid">
          {technologies.map((tech) => (
            <div key={tech.id} className="tech-card">
              <div className="tech-icon">{tech.icon}</div>
              <h3>{tech.name}</h3>
              <p>{tech.description}</p>
              <div className="card-hover-effect"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
