// src/components/Projects/Projects.js
import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'Fitness Tracker App',
      description: 'A comprehensive fitness application that tracks workouts, nutrition, and progress with beautiful charts.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=Fitness+App',
      appStore: '#',
      playStore: '#'
    },
    {
      title: 'E-Commerce App',
      description: 'Feature-rich shopping application with product catalog, cart, payment integration, and order tracking.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=E-Commerce',
      appStore: '#',
      playStore: '#'
    },
    {
      title: 'Travel Guide App',
      description: 'An interactive travel companion that suggests destinations, plans itineraries, and provides local insights.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=Travel+App',
      appStore: '#',
      playStore: '#'
    },
    {
      title: 'Social Media App',
      description: 'A modern social networking platform with real-time messaging, media sharing, and community features.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=Social+App',
      appStore: '#',
      playStore: '#'
    },
    {
      title: 'Finance Manager',
      description: 'Personal finance application for budgeting, expense tracking, and financial goal setting.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=Finance+App',
      appStore: '#',
      playStore: '#'
    },
    {
      title: 'Health & Wellness App',
      description: 'Comprehensive wellness application with meditation guides, sleep tracking, and mental health resources.',
      image: 'https://placehold.co/600x400/6C63FF/FFFFFF?text=Wellness+App',
      appStore: '#',
      playStore: '#'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-container">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.appStore} className="project-link">
                      <i className="fab fa-apple"></i>
                    </a>
                    <a href={project.playStore} className="project-link">
                      <i className="fab fa-google-play"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;