// src/components/Skills/Skills.js
import React from 'react';
import './Skills.css';

const Skills = () => {


  const skills = [
  { name: 'React JS', icon: 'fab fa-react', level: 95 },
  { name: 'React Native', icon: 'fab fa-react', level: 95 },
  { name: 'JavaScript / TypeScript', icon: 'fab fa-js', level: 90 },

  { name: 'Next.js', icon: 'fas fa-layer-group', level: 85 },
  { name: 'Redux / Context API', icon: 'fas fa-project-diagram', level: 88 },

  { name: 'iOS Development', icon: 'fab fa-apple', level: 85 },
  { name: 'Android Development', icon: 'fab fa-android', level: 85 },

  { name: 'REST API Integration', icon: 'fas fa-code', level: 90 },
  { name: 'Third-Party SDKs', icon: 'fas fa-plug', level: 88 },

  { name: 'Firebase', icon: 'fas fa-fire', level: 85 },
  { name: 'CI/CD & App Deployment', icon: 'fas fa-rocket', level: 80 },

  { name: 'UI/UX & Figma to Code', icon: 'fas fa-paint-brush', level: 85 },
  { name: 'Responsive Web Design', icon: 'fas fa-mobile-alt', level: 90 },

  { name: 'Git & GitHub', icon: 'fab fa-github', level: 90 }
];


  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-container">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">
                <i className={skill.icon}></i>
              </div>
              <h3>{skill.name}</h3>
              <div className="skill-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <span>{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;