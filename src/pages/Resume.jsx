function Resume() {
  return (
    <div
      className="container mt-4 d-flex flex-column"
      style={{ minHeight: "100vh" }}
    >
      <h1 className="mb-5"> Resume </h1>

      {/* Buttons */}
      <div className="mb-3 d-flex gap-3">
        <a
          href="/Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-dark"
        >
          Open in New Tab
        </a>

        <a href="/Resume.pdf" download className="btn btn-primary">
          Download PDF
        </a>
      </div>

      {/* PDF fills remaining space */}
      <iframe
        src="/Resume.pdf"
        style={{
          flexGrow: 1,
          width: "100%",
          border: "1px solid #ccc",
          borderRadius: "10px",
        }}
        title="Resume PDF"
      />
    </div>
  );
}

export default Resume;
