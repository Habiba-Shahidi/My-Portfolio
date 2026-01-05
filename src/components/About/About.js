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
            <h3>Frontend Developer (Web & Mobile)</h3>
           <p>
              I’m a passionate Software Developer with over <strong>3+ years of experience</strong> building
              scalable, user-friendly applications for both <strong>web and mobile platforms</strong>.
              I specialize in creating clean, high-performance interfaces using modern frontend technologies.
            </p>
             <p>
              My expertise includes developing responsive web applications with <strong>React</strong> and
              cross-platform mobile applications with <strong>React Native</strong> for Android and iOS.
              I focus on reusable components, optimized performance, and seamless user experiences.
            </p>
             <p>
              I have hands-on experience integrating REST APIs, managing application state, and delivering
              production-ready applications. I continuously stay updated with the latest frontend trends
              and best practices to build reliable and maintainable solutions.
            </p>

            <p>With a strong focus on clean code and user-centered design, I've developed several applications that are currently live on the Play Store and App Store, serving thousands of users worldwide.</p>
            <p>I stay updated with the latest trends in mobile development and continuously strive to enhance my skills to deliver cutting-edge solutions.</p>
            <div className="about-actions">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="/files/Habiba_Shahidi_Software_Developer_ReactJS_ReactNative.pdf" download className="btn btn-secondary">
                Download CV
              </a>
            </div>
          </div>
          <div className="about-image">
            <div className="image-container">
              <img 
                src="/images/AboutImg.png" 
                alt="Habiba Shahidi - Frontend Developer" 
                className="profile-photo"
              />
              <div className="image-overlay">
                <div className="overlay-content">
                  <span className="overlay-text">Habiba Shahidi</span>
                  <span className="overlay-role">Software Developer</span>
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