// src/components/About/About.js
import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <h3>React Native Developer</h3>
            <p>I'm a dedicated React Native developer with a passion for creating exceptional mobile experiences. My expertise lies in building high-performance applications for both Android and iOS platforms.</p>
            <p>With a strong focus on clean code and user-centered design, I've developed several applications that are currently live on the Play Store and App Store, serving thousands of users worldwide.</p>
            <p>I stay updated with the latest trends in mobile development and continuously strive to enhance my skills to deliver cutting-edge solutions.</p>
            <div className="about-actions">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="/files/Habiba_Shahidi_CV.pdf" download className="btn btn-secondary">
                Download CV
              </a>
            </div>
          </div>
          <div className="about-image">
            <div className="image-container">
              <img 
                src="/images/AboutImg.png" 
                alt="Habiba Shahidi - React Native Developer" 
                className="profile-photo"
              />
              <div className="image-overlay">
                <div className="overlay-content">
                  <span className="overlay-text">Habiba Shahidi</span>
                  <span className="overlay-role">React Native Developer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;