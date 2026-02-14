import { Link } from "react-router-dom";
import me from "../assets/me.jpg";
import ProjectsCarousel from "../components/ProjectCarousel";

function Home() {
  return (
    <>
      <section className="home-hero2">
        <div className="home-hero2-left mt-3 mt-lg-0">
          <h1 className="home-title mb-4">Full-Stack Developer</h1>

          <p className="home-tagline mb-4">
            Georgia Tech CS • AI + Interactive Media • Building polished,
            real-world apps.
          </p>

          <div className="home-pills mb-4">
            <span className="home-pill">AI</span>
            <span className="home-pill">Web Dev</span>
            <span className="home-pill">UI/UX</span>
            <span className="home-pill">Game Design</span>
            <span className="home-pill">HCI</span>
          </div>

          <div className="home-actions">
            <Link className="btn btn-outline-light" to="/projects">
              Projects
            </Link>
            <Link className="btn btn-outline-light" to="/about">
              About Me
            </Link>
            <Link className="btn btn-outline-light" to="/resume">
              Resume
            </Link>
          </div>
        </div>

        <div className="home-hero2-right">
          <div className="home-photo-card">
            <img src={me} alt="Mitchell" className="home-photo" />
            <div className="home-photo-caption">
              Full-stack projects • Web development • Clean UI
            </div>
          </div>
        </div>
      </section>

      <ProjectsCarousel />
    </>
  );
}

export default Home;
