import gtLogo from "../assets/gt-logo.svg";
import mgaLogo from "../assets/mga-logo.png";

function Education() {
  return (
    <>
      <h1 className="mb-5"> Education </h1>
      <div class="accordion" id="accordionExample">
        <div class="accordion-item gt rounded-4">
          <h2 class="accordion-header">
            <button
              class="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              aria-expanded="true"
              aria-controls="collapseOne"
            >
              <img
                src={gtLogo}
                alt="Georgia Tech"
                width="50"
                height="50"
                style={{ marginRight: "10px" }}
                className="school-icon"
              />
              Georgia Institute of Technology
            </button>
          </h2>
          <div
            id="collapseOne"
            class="accordion-collapse collapse show"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div className="row">
                {/* Left Column */}
                <div className="col-md-6">
                  <h5 className="fw-bold mb-2">B.S. Computer Science</h5>
                  <p className="mb-1">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    Atlanta, GA
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-calendar-event-fill me-2"></i>
                    January 2025 - Present
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-mortarboard-fill me-2"></i>
                    Expected Graduation: April 2027
                  </p>
                </div>

                {/* Right Column */}
                <div className="col-md-6">
                  <p className="fw-semibold mb-2">Concentrations</p>

                  <span className="badge bg-dark me-2">
                    Artificial Intelligence
                  </span>
                  <span className="badge bg-dark">
                    Interactive Media Technologies
                  </span>

                  <p className="fw-semibold mt-3 mb-2">GPA</p>

                  <span className="badge bg-secondary me-2">4.0</span>
                </div>
              </div>

              {/* Coursework Section */}
              <hr />

              <p className="fw-semibold mb-2">Relevant Coursework</p>

              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-light text-dark border">
                  Data Structures
                </span>
                <span className="badge bg-light text-dark border">
                  Algorithms
                </span>
                <span className="badge bg-light text-dark border">
                  Artificial Intelligence
                </span>
                <span className="badge bg-light text-dark border">
                  Computer Organization
                </span>
                <span className="badge bg-light text-dark border">
                  Linear Algebra
                </span>
                <span className="badge bg-light text-dark border">
                  Probability & Statistics
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="accordion-item mga rounded-4">
          <h2 class="accordion-header">
            <button
              class="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              <img
                src={mgaLogo}
                alt="Middle Georgia State University"
                width="50"
                height="50"
                style={{ marginRight: "10px" }}
                className="school-icon"
              />
              Middle Georgia State University
            </button>
          </h2>
          <div
            id="collapseTwo"
            class="accordion-collapse collapse"
            data-bs-parent="#accordionExample"
          >
            <div class="accordion-body">
              <div className="row">
                {/* Left Column */}
                <div className="col-md-6">
                  <h5 className="fw-bold mb-2">
                    Studied Mathematics and Software Engineering
                  </h5>
                  <p className="mb-1">
                    <i className="bi bi-geo-alt-fill me-2"></i>
                    Cochran, GA
                  </p>
                  <p className="mb-1">
                    <i className="bi bi-calendar-event-fill me-2"></i>
                    August 2022 - December 2024
                  </p>
                </div>

                {/* Right Column */}
                <div className="col-md-6">
                  <p className="fw-semibold mb-2">Concentration</p>

                  <span className="badge bg-dark me-2">
                    General Mathematics
                  </span>

                  <p className="fw-semibold mt-3 mb-2">GPA</p>

                  <span className="badge bg-secondary me-2">4.0</span>
                </div>
              </div>

              {/* Coursework Section */}
              <hr />

              <p className="fw-semibold mb-2">Relevant Coursework</p>

              <div className="d-flex flex-wrap gap-2">
                <span className="badge bg-light text-dark border">
                  Python Programming
                </span>
                <span className="badge bg-light text-dark border">
                  Web Development
                </span>
                <span className="badge bg-light text-dark border">
                  Calculus
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Education;
