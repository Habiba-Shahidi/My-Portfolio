// // src/components/Hero/Hero.js
// import React from 'react';
// import './Hero.css';

// const Hero = () => {
//   return (
//     <section id="home" className="hero">
//       <div className="container">
//         <div className="hero-content">
//           <div className="hero-text">
//             <h1 className="animate-text">Hi, I'm <span>Habiba Shahidi</span></h1>
//             <p className="animate-text">A passionate React Native Developer creating cross-platform mobile applications for Android and iOS with beautiful UI and smooth performance.</p>
//             <div className="hero-buttons animate-text">
//               <a href="#projects" className="btn btn-primary">View My Work</a>
//               <a href="#contact" className="btn btn-secondary">Get In Touch</a>
//             </div>
//           </div>
//           <div className="hero-image animate-image">
//             <div className="profile-image-container">
//               <img 
//                 src="/Images/profile.jpeg" 
//                 alt="Habiba Shahidi - React Native Developer" 
//                 className="profile-image"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// src/components/Hero/Hero.js
import React from 'react';
import './Hero.css';

const Hero = () => {
  // Function to handle CV download
  const handleDownloadCV = () => {
    // Using an anchor tag to trigger download
    const link = document.createElement('a');
    link.href = '/files/Habiba_Dec25_CV.pdf'; // Path to your CV file
    link.download = 'Habiba_Shahidi_CV.pdf'; // Name of the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="animate-text">Hi, I'm <span>Habiba Shahidi</span></h1>
            <p className="animate-text">A passionate React Native Developer creating cross-platform mobile applications for Android and iOS with beautiful UI and smooth performance.</p>
            <div className="hero-buttons animate-text">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              <a href="#contact" className="btn btn-secondary">Get In Touch</a>
              <button onClick={handleDownloadCV} className="btn btn-cv">
                <i className="fas fa-download"></i> Download CV
              </button>
            </div>
          </div>
          <div className="hero-image animate-image">
            <div className="profile-image-container">
              <img 
                src="/images/ProfilePic.jpeg" 
                alt="Habiba Shahidi - React Native Developer" 
                className="profile-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;