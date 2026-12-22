
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>PORTFOLIO</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">

        <h1>
          <span>Hi, I'm Navya</span>
        </h1>

        <h2>CSE AIML Student & Aspiring Developer</h2>

        <p>
          I am passionate about Artificial Intelligence,
          Programming and Web Development. I love
          exploring new technologies and creating
          innovative projects.
        </p>

        <div className="buttons">

          <a href="#projects" className="project-btn">
            VIEW MY PROJECTS
          </a>

          <a href="#contact" className="contact-btn">
            CONTACT ME
          </a>

        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">

        <h2>About <span>Me</span></h2>

        <h3>I'm Navya, a CSE AIML Student</h3>

        <p>
          I am currently pursuing Computer Science
          and Engineering with Artificial Intelligence
          and Machine Learning.

          I am interested in programming, AI technologies
          and web development. I enjoy learning new
          concepts and building real-world projects.

          My goal is to become a skilled software
          developer and create useful applications.
        </p>

      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">

        <h2>My <span>Skills</span></h2>

        <div className="skills-container">

          <div className="skill-card">
            <h3>Python</h3>
            <p>Programming Basics</p>
          </div>

          <div className="skill-card">
            <h3>C</h3>
            <p>Problem Solving</p>
          </div>

          <div className="skill-card">
            <h3>HTML & CSS</h3>
            <p>Web Development</p>
          </div>

          <div className="skill-card">
            <h3>JavaScript</h3>
            <p>Learning Backend Development</p>
          </div>

          <div className="skill-card">
            <h3>Machine Learning</h3>
            <p>AI & ML Fundamentals</p>
          </div>

        </div>

      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">

        <h2>My <span>Projects</span></h2>

        <div className="project-container">

          <div className="project-card">
            <h3>Face Recognition Attendance System</h3>

            <p>
              A student attendance system using
              Python, Flask, OpenCV and SQLite.
              It helps record student attendance
              through face recognition.
            </p>

<div className="project-card">
  <h3>Face Recognition Attendance System</h3>

  <p>
    A student attendance system using
    Python, Flask, OpenCV and SQLite.
    It helps record student attendance
    through face recognition.
  </p>

  <a
    href="https://github.com/Navya123551"
    target="_blank"
    rel="noopener noreferrer"
    className="project-btn"
  >
    VIEW GITHUB
  </a>
</div>

          </div>

          <div className="project-card">
            <h3>Student Portfolio Website</h3>

            <p>
              A personal portfolio website built
              using React, HTML and CSS to showcase
              my skills and projects.
            </p>
          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">

        <h2>Contact <span>Me</span></h2>

        <p>Let's connect and build something amazing!</p>

        <div className="contact-details">
          <p>Email: pashamnavya426@gmail.com</p>
          <p>Location: India</p>
        </div>

      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Navya | All Rights Reserved</p>
      </footer>

    </div>
  )
}

export default App