import { useState, useEffect } from "react";
import "./Portfolio.css"; // We'll move your CSS into this file

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle theme and store preference in local storage
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  return (
    <div className="portfolio">
      <header>
        <h1>Enyi Anderson</h1>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <h2>Hi, I'm Enyi Chinedum Anderson</h2>
        <p>
          A passionate Front-End Developer with experience on Back-end
          Development
        </p>
      </section>

      {/* About Section */}
      <section id="about">
        <h2>About Me</h2>
        <p>
          I’m a passionate developer who loves building scalable APIs and
          solving complex problems. With a strong foundation in front-end
          technologies like HTML, CSS, JavaScript, and React — combined with
          backend experience using Python and Django — I enjoy turning ideas
          into fully functional web solutions.
          <br />
          <br />
          I’m constantly learning new technologies and improving my skills to
          stay updated in this fast-moving tech world. My goal is to build
          clean, efficient, and user-friendly applications that not only work
          well but also make people’s lives easier. When I’m not coding, I enjoy
          exploring new tools, reading about software architecture, and
          collaborating on creative projects that challenge me to grow as a
          developer.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>My Skills</h2>
        <p>
          Here are the technologies I use and what I’ve accomplished with each:
        </p>

        <div className="skills-container">
          <div className="skill-card">
            <h3>HTML5</h3>
            <p>
              I use HTML to build clean, accessible, and well-structured web
              pages that form the foundation for every project I create.
            </p>
          </div>

          <div className="skill-card">
            <h3>CSS3</h3>
            <p>
              I design responsive, visually appealing layouts using CSS,
              Flexbox, and Grid — ensuring every site looks great on all
              devices.
            </p>
          </div>

          <div className="skill-card">
            <h3>JavaScript (ES6+)</h3>
            <p>
              I use JavaScript to add interactivity and logic to my websites —
              from simple animations to dynamic user interfaces.
            </p>
          </div>

          <div className="skill-card">
            <h3>React</h3>
            <p>
              With React, I build fast and modular web apps using components,
              state management, and reusable UI logic.
            </p>
          </div>

          <div className="skill-card">
            <h3>Python</h3>
            <p>
              I use Python to automate backend logic, perform data handling, and
              support API functionality for full-stack applications.
            </p>
          </div>

          <div className="skill-card">
            <h3>Django</h3>
            <p>
              With Django, I’ve built scalable APIs and backend systems that
              connect securely to front-end applications.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="card">
          <h3>My GitHub Projects</h3>
          <p>
            Check out my repositories and projects on GitHub where I share my
            code and open-source work.
          </p>
          <a
            href="https://github.com/enyichinedumanderson"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub →
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Let's Work Together!</h2>
        <p>
          I'm always open to new collaborations, exciting projects, and
          opportunities to grow as a developer. Whether you have a web app idea,
          a design to bring to life, or just want to connect, feel free to reach
          out — I’d love to hear from you!
        </p>

        <div className="contact-links">
          <a
            href="https://wa.me/+2349068314292"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
          <a href="mailto:enyichinedum3@gmail.com" aria-label="Email">
            <i className="fas fa-envelope"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/enyi-chinedum"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin"></i>
          </a>
        </div>
      </section>

      <footer>
        <p>© 2025 Enyi Chinedum Anderson. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
