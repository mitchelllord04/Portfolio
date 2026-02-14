function Projects() {
  return (
    <>
      <h1 className="mb-5">Projects</h1>

      <div className="card bg-dark text-white border-secondary h-100 mb-4">
        <div className="card-body">
          <h5 className="card-title"> BleatBook </h5>
          <p className="card-text">
            Full-stack livestock management platform for Twin Pine Farm.
          </p>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="badge bg-secondary">JavaScript</span>
            <span className="badge bg-secondary">React</span>
            <span className="badge bg-secondary">Firebase</span>
          </div>

          <div className="d-flex gap-2">
            <a
              className="btn btn-outline-light btn-sm"
              target="_blank"
              href="https://github.com/mitchelllord04/BleatBook.git"
            >
              GitHub
            </a>
            <a
              className="btn btn-outline-light btn-sm"
              href="/bleatbook-details"
            >
              Details
            </a>
          </div>
        </div>
      </div>

      <div className="card bg-dark text-white border-secondary h-100 mb-4">
        <div className="card-body">
          <h5 className="card-title">Memory Allocator</h5>
          <p className="card-text">
            Implemented malloc/free with splitting and coalescing.
          </p>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="badge bg-secondary">C</span>
            <span className="badge bg-secondary">GDB</span>
          </div>

          <div className="d-flex gap-2">
            <a
              className="btn btn-outline-light btn-sm"
              target="_blank"
              href="https://github.com/mitchelllord04/Memory-Allocator"
            >
              GitHub
            </a>
            <a className="btn btn-outline-light btn-sm" href="/malloc-details">
              Details
            </a>
          </div>
        </div>
      </div>

      <div className="card bg-dark text-white border-secondary h-100 mb-4">
        <div className="card-body">
          <h5 className="card-title">SpendWise App</h5>
          <p className="card-text">
            Designed personal finance and savings Android app.
          </p>

          <div className="d-flex flex-wrap gap-2 mb-3">
            <span className="badge bg-secondary">Java</span>
            <span className="badge bg-secondary">XML</span>
            <span className="badge bg-secondary">Firebase</span>
            <span className="badge bg-secondary">Android Studio</span>
            <span className="badge bg-secondary">Agile</span>
            <span className="badge bg-secondary">MVVM</span>
          </div>

          <div className="d-flex gap-2">
            <a
              className="btn btn-outline-light btn-sm"
              target="_blank"
              href="https://github.com/mitchelllord04/SpendWise"
            >
              GitHub
            </a>
            <a
              className="btn btn-outline-light btn-sm"
              href="/spendwise-details"
            >
              Details
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;
