import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleNavClick = (e) => {
      if (e.target.hash) {
        e.preventDefault();
        const targetId = e.target.hash;
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
        setMenuOpen(false);
      }
    };

    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', handleNavClick);
    });

    return () => {
      navLinks.forEach(link => {
        link.removeEventListener('click', handleNavClick);
      });
    };
  }, []);

  return (
    <div className="App">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

const Header = ({ menuOpen, setMenuOpen }) => {
  return (
    <header>
      <div className="container">
        <nav>
          <div className="logo">HB</div>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fas fa-bars"></i>
          </div>
        </nav>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Harshavardhan Battu</h1>
            <p>Full-Stack Developer specializing in MERN stack development. Passionate about building responsive and user-friendly web applications.</p>
            <a href="#contact" className="btn">Get In Touch</a>
          </div>
          <div className="hero-image">
            <img src="https://res.cloudinary.com/dfvpfna8y/image/upload/v1750089971/exznnku2cthkpp6pqgqr.jpg" alt="Harshavardhan Battu" />
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>Motivated and detail-oriented B.Tech graduate in Electronics and Communication Engineering, currently developing practical skills in full-stack web development. Gaining hands-on experience in building responsive applications using React.js, Node.js, Express.js, MongoDB, and JavaScript.</p>
            <p>Projects like EducateSync and Myfoodey reflect my commitment to learning real-world development practices such as REST APIs, user authentication, media handling, and database integration.</p>
            <p>Eager to grow as a software developer by continuously learning and applying new technologies, with strong problem-solving, adaptability, and teamwork abilities.</p>
          </div>
          <div className="about-skills">
            <SkillCategory 
              title="Frontend" 
              skills={['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap']} 
            />
            <SkillCategory 
              title="Backend" 
              skills={['Node.js', 'Express.js']} 
            />
            <SkillCategory 
              title="Database" 
              skills={['MongoDB']} 
            />
            <SkillCategory 
              title="Tools" 
              skills={['Git', 'GitHub', 'VS Code', 'Postman']} 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillCategory = ({ title, skills }) => {
  return (
    <div className="skill-category">
      <h4>{title}</h4>
      <div className="skill-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-item">{skill}</span>
        ))}
      </div>
    </div>
  );
};

const Education = () => {
  return (
    <section id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <EducationItem 
          institution="Kshatriya College of Engineering, Armoor, Nizamabad"
          period="2020 - 2024"
          degree="B.Tech (Electronics and Communication Engineering)"
          score="CGPA: 6.49/10"
        />
        <EducationItem 
          institution="Shree Gayatri Junior College, Armoor, Nizamabad"
          period="2018 - 2020"
          degree="MPC (Mathematics, Physics and Chemistry)"
          score="Percentage: 74.6%"
        />
      </div>
    </section>
  );
};

const EducationItem = ({ institution, period, degree, score }) => {
  return (
    <div className="education-item">
      <h3>{institution}</h3>
      <p className="date">{period}</p>
      <p>{degree}</p>
      <p>{score}</p>
    </div>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="project-grid">
          <ProjectCard 
            title="EducateSync"
            description="Developed a full-stack MERN application with role-based authentication (Admin, Staff, Student) using JWT and Bcrypt, providing secure and personalized dashboard experiences."
            technologies={['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary', 'Bcrypt']}
          />
          <ProjectCard 
            title="Myfoodey"
            description='Built "Myfoodey", a fully responsive recipe web app with Firebase integration for authentication, data storage, and real-time updates.'
            technologies={['JavaScript', 'ES6', 'CSS', 'HTML', 'Firebase']}
          />
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, description, technologies }) => {
  return (
    <div className="project-card">
      <div className="project-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tech">
          {technologies.map((tech, index) => (
            <span key={index} className="tech-item">{tech}</span>
          ))}
        </div>
        <div className="project-links">
          <a href="#" className="btn">Live Demo</a>
          <a href="#" className="btn">GitHub</a>
        </div>
      </div>
    </div>
  );
};

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-content">
          <div className="contact-info">
            <ContactInfoItem 
              icon="phone"
              info="+91 9505534643"
            />
            <ContactInfoItem 
              icon="envelope"
              info="battuharsha6@gmail.com"
            />
            <ContactInfoItem 
              icon="linkedin"
              info="linkedin.com/in/battu-harshavardhan-166a24257"
              link="https://linkedin.com/in/battu-harshavardhan-166a24257"
            />
            <ContactInfoItem 
              icon="github"
              info="github.com/Harsha643"
              link="https://github.com/Harsha643"
            />
          </div>
          <div className="contact-form">
            <form>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" placeholder="Your Message"></textarea>
              </div>
              <button type="submit" className="btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, info, link }) => {
  return (
    <div className="contact-info-item">
      <i className={`fas fa-${icon}`}></i>
      {link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">{info}</a>
      ) : (
        <span>{info}</span>
      )}
    </div>
  );
};

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <p>&copy; 2023 Harshavardhan Battu. All rights reserved.</p>
        <div className="social-links">
          <a href="https://linkedin.com/in/battu-harshavardhan-166a24257" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/Harsha643" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default App;