import me from "../assets/me.jpeg";
import me2 from "../assets/me2.jpeg";

function AboutMe() {
  return (
    <>
      <h1 className="mb-5"> About me </h1>
      <img src={me2} className="about-photo" alt="My high school graduation" />
      <p className="aboutme-txt">
        Hi! My name is Mitchell Lord, and I’m a junior Computer Science major at
        the Georgia Institute of Technology, specializing in Artificial
        Intelligence and Media Technologies. I’m a curious and hardworking
        person who genuinely enjoys learning, building, and understanding how
        complex systems work.
      </p>
      <p className="aboutme-txt">
        Outside of coding, I enjoy reading, playing video games, stargazing, and
        basketball. My interest in computer science originally grew from my love
        of both gaming and mathematics — I’ve always been fascinated by the
        intricate design of interactive worlds and the logical elegance behind
        problem-solving.
      </p>
      <p className="aboutme-txt">
        Over time, those passions developed into a deeper interest in software
        development. To me, there’s nothing more rewarding than using code to
        solve real problems and create something meaningful.
      </p>
      <p className="aboutme-txt">
        Recently, I’ve worked on projects ranging from low-level systems
        programming in C to interactive web applications built with React. I’m
        especially interested in pursuing a career in artificial intelligence
        and game development, where I can combine creativity with technical
        depth.
      </p>
      <p className="aboutme-txt">
        I’m currently seeking opportunities to grow as a developer through
        internships and collaborative projects, and I’m always excited to take
        on new challenges and continue learning.
      </p>

      <div className="skills-card">
        <h4 className="mb-4">Technical Skills</h4>

        <h5>Languages</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge skill-badge">Java</span>
          <span className="badge skill-badge">JavaScript</span>
          <span className="badge skill-badge">Python</span>
          <span className="badge skill-badge">C</span>
        </div>

        <h5>Libraries</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge skill-badge">JUnit</span>
          <span className="badge skill-badge">JAX</span>
          <span className="badge skill-badge">NumPy</span>
        </div>

        <h5>Frameworks</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge skill-badge">React</span>
          <span className="badge skill-badge">JavaFX</span>
        </div>

        <h5>Tools</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge skill-badge">Git</span>
          <span className="badge skill-badge">VS Code</span>
          <span className="badge skill-badge">IntelliJ</span>
          <span className="badge skill-badge">Android Studio</span>
        </div>

        <h5>Databases</h5>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className="badge skill-badge">Firebase</span>
          <span className="badge skill-badge">SQLite</span>
        </div>
      </div>
    </>
  );
}

export default AboutMe;
