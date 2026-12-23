import React from "react";
import "./App.css";

function App() {
  const email = "pashamnavya426@gmail.com";
  const github = "https://github.com/Navya123551";
  const repository = "https://github.com/Navya123551/my-portfolio";

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const senderEmail = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">Navya.</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HOME */}
      <section className="hero section" id="home">
        <div className="hero-content">
          <p className="small-heading">HELLO, MY NAME IS</p>

          <h1>
            Navya <span>Navya</span>
          </h1>

          <h2>CSE AIML Student & Aspiring Developer</h2>

          <p className="hero-description">
            I am a passionate computer science student interested in
            programming, artificial intelligence and web development.
            I enjoy learning new technologies and building practical projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">View My Work ↗</a>
            <a href="#contact" className="secondary-btn">Contact Me</a>
          </div>

          <div className="social-links">
            <a href={github} target="_blank" rel="noreferrer">GitHub ↗</a>

            <a href={`mailto:${email}`}>Email ↗</a>

            {/* Replace this URL with your LinkedIn profile URL */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-circle">N</div>
          <h3>Navya Pasham</h3>
          <p>Student | Developer | AI Enthusiast</p>
          <span>Always learning, always growing.</span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <p className="section-number">01. ABOUT</p>
        <h2 className="section-title">About Me</h2>

        <div className="about-content">
          <div>
            <h3>Hello! I'm Navya.</h3>
            <p>
              I am a second-year B.Tech student specializing in
              Computer Science and Engineering (Artificial Intelligence
              and Machine Learning).
            </p>
            <p>
              I am interested in software development, artificial
              intelligence and learning how technology solves
              real-world problems.
            </p>
            <p>
              I believe in learning by doing, improving my coding
              skills and building projects step by step.
            </p>
          </div>

          <div className="about-info">
            <p><strong>Name:</strong> Navya Pasham</p>
            <p><strong>Education:</strong> B.Tech</p>
            <p><strong>Branch:</strong> CSE - AIML</p>
            <p><strong>Year:</strong> Second Year</p>
            <p><strong>Location:</strong> India</p>
            <p><strong>Email:</strong> {email}</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <p className="section-number">02. SKILLS</p>
        <h2 className="section-title">What I Work With</h2>
        <p className="section-description">
          Technologies and concepts I am learning and practicing.
        </p>

        <div className="skills-grid">
          {[
            ["Python", "Programming"],
            ["C", "Programming"],
            ["JavaScript", "Programming"],
            ["HTML", "Web Development"],
            ["CSS", "Web Development"],
            ["React", "Frontend"],
            ["Machine Learning", "Artificial Intelligence"],
            ["DBMS", "Database"],
            ["Problem Solving", "Core Skills"]
          ].map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill[0]}</h3>
              <p>{skill[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section" id="projects">
        <p className="section-number">03. PROJECTS</p>
        <h2 className="section-title">Things I've Built</h2>
        <p className="section-description">
          A few projects from my learning journey.
        </p>

        <div className="projects-grid">

          <div className="project-card">
            <span className="project-number">PROJECT 01</span>
            <h3>Face Recognition Attendance System</h3>
            <p>
              A student attendance management project that uses
              face recognition to identify registered students
              and record their attendance.
            </p>
            <div className="project-tags">
              <span>Python</span>
              <span>Flask</span>
              <span>OpenCV</span>
              <span>SQLite</span>
            </div>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              View GitHub ↗
            </a>
          </div>

          <div className="project-card">
            <span className="project-number">PROJECT 02</span>
            <h3>Student Portfolio Website</h3>
            <p>
              A personal portfolio website created to showcase
              my introduction, technical skills, projects and
              contact information.
            </p>
            <div className="project-tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
            <a
              href={repository}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Source Code ↗
            </a>
          </div>

        </div>
      </section>

      {/* JOURNEY */}
      <section className="section" id="journey">
        <p className="section-number">04. JOURNEY</p>
        <h2 className="section-title">Education & Experience</h2>

        <div className="journey-card">
          <span className="journey-date">PRESENT</span>
          <h3>Bachelor of Technology (B.Tech)</h3>
          <h4>Computer Science and Engineering - AIML</h4>
          <p>
            Currently pursuing my second year of B.Tech and
            strengthening my programming, problem-solving
            and technical skills.
          </p>
        </div>

        <div className="journey-card">
          <span className="journey-date">PERSONAL PROJECTS</span>
          <h3>Learning Through Projects</h3>
          <p>
            Exploring web development and AI by building
            practical projects and learning new technologies.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <p className="section-number">05. CONTACT</p>
        <h2 className="section-title">Let's Work Together</h2>

        <p className="contact-intro">
          Have a project in mind or just want to say hello?
          Feel free to send me a message.
        </p>

        <div className="contact-grid">

          <div className="contact-details">
            <a href={`mailto:${email}`} className="contact-card">
              <span className="contact-icon">✉</span>
              <div>
                <h3>Email</h3>
                <p>{email}</p>
              </div>
              <span className="arrow">↗</span>
            </a>

            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">⌘</span>
              <div>
                <h3>GitHub</h3>
                <p>Explore my projects and code</p>
              </div>
              <span className="arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-card"
            >
              <span className="contact-icon">in</span>
              <div>
                <h3>LinkedIn</h3>
                <p>Connect with me professionally</p>
              </div>
              <span className="arrow">↗</span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Me a Message</h3>

            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />

            <label htmlFor="email">Your Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />

            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
            />

            <button type="submit" className="primary-btn">
              Send Message ↗
            </button>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">Navya.</a>
        <p>Designed & Built by Navya Pasham</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;