// src/components/Contact/Contact.js
import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const formRef = useRef();

   const socialLinks = {
    linkedin: "https://www.linkedin.com/in/habiba-shahidi🏅-440304216/",
    github: "https://github.com/Habiba-Shahidi",
    portfolio: "https://693695f19520bfc07ef563f8--habibareact.netlify.app"
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Using EmailJS browser SDK
    emailjs.sendForm(
      process.env.REACT_APP_EMAILJS_SERVICE_ID ,
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID ,
      formRef.current,
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY 
    )
    .then((result) => {
      console.log('Email successfully sent!', result.text);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    })
    .catch((error) => {
      console.error('Failed to send email:', error.text);
      setSubmitStatus('error');
    })
    .finally(() => {
      setIsSubmitting(false);
      
      // Clear status message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    });
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's Talk About Your Project</h3>
            <p>Feel free to reach out if you're looking for a developer, have a question, or just want to connect.</p>
            <div className="contact-item">
              <i className="fas fa-envelope"></i>
              <div>habibashahidi64@gmail.com</div>
            </div>
            <div className="contact-item">
              <i className="fas fa-phone"></i>
              <div>+971 505125092 </div>
            </div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>Abu Dhabi, UAE</div>
            </div>
            <div className="social-links">
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-linkedin-in"></i></a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-github"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
               <a href={socialLinks.portfolio} target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fas fa-globe"></i>
              </a>
            </div>
          </div>
          <div className="contact-form">
            {submitStatus === 'success' && (
              <div className="alert alert-success">
                <i className="fas fa-check-circle"></i> Thank you for your message! I will get back to you soon.
              </div>
            )}
            {submitStatus === 'error' && (
              <div className="alert alert-error">
                <i className="fas fa-exclamation-circle"></i> Sorry, there was an error sending your message. Please try again or contact me directly at habiba@example.com.
              </div>
            )}
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  required 
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Sending...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};


export default Contact;