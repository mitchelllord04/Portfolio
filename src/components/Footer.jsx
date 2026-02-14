function Footer() {
  return (
    <>
      <div className="bg-black py-3 footer">
        <h5 className="footer-title">Let’s Connect</h5>

        <p className="footer-text">
          Currently seeking internship opportunities.
          <br />
          Located in Atlanta, Georgia • Willing to relocate.
          <br />
          Available for full-time roles starting Spring 2027.
        </p>
        <a href="mailto:mitchelllord04@gmail.com">
          <i className="bi-envelope-fill"></i> Email Me
        </a>
        <a
          href="https://github.com/mitchelllord04"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-github"></i> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/mitchelllord-cs"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="bi bi-linkedin"></i> LinkedIn
        </a>
      </div>
    </>
  );
}

export default Footer;
