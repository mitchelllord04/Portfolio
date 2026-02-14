import ProjectGallery from "../components/ProjectGallery";

import farm from "../assets/BleatBook/farm.jpg";
import home from "../assets/BleatBook/Home.png";
import add from "../assets/BleatBook/add.png";
import details from "../assets/BleatBook/details.png";
import details2 from "../assets/BleatBook/details2.png";
import edit from "../assets/BleatBook/edit.png";
import login from "../assets/BleatBook/login.png";
import view from "../assets/BleatBook/view.png";

function BleatBookDetails() {
  const images = [
    {
      src: home,
      title: "Home Dashboard",
      description:
        "A centralized overview showing recent activity, due dates, and herd metrics.",
    },
    {
      src: add,
      title: "Add Animal Form",
      description:
        "Streamlined workflow for recording new livestock profiles, weights, and timelines.",
    },
    {
      src: view,
      title: "Livestock Records Table",
      description:
        "Searchable and filterable table for managing herd data at scale.",
    },
    {
      src: details,
      title: "Animal Detail View",
      description:
        "Full profile screen with treatments, pregnancy status, and history tracking.",
    },
    {
      src: details2,
      title: "Detailed Record Insights",
      description:
        "Expanded animal record view designed for fast, real-world farm usability.",
    },
    {
      src: edit,
      title: "Edit & Update Records",
      description:
        "Farm staff can update health events, due dates, and animal information instantly.",
    },
    {
      src: login,
      title: "Secure Authentication",
      description:
        "Firebase Auth login system enabling private per-user herd management.",
    },
  ];

  return (
    <>
      <div className="project-title-row mb-4">
        <h1>BleatBook</h1>
        <span className="project-date">
          <i className="bi bi-calendar-event"></i> Summer 2025
        </span>
      </div>

      <div className="project-details">
        <p>
          <strong>BleatBook</strong> is a full-stack livestock management
          platform engineered to replace the unreliable spreadsheets and paper
          logs still used by many farms today. Designed as a real production
          system, BleatBook provides farmers with a centralized, data-driven way
          to manage herd records, monitor health activity, and track critical
          timelines at scale.
        </p>

        <p>
          Built with <strong>React</strong> and a complete{" "}
          <strong>Firebase backend</strong>, the application supports secure
          authentication, per-user cloud persistence, and a streamlined workflow
          for recording animal profiles, treatments, pregnancies, and weigh-ins.
          Users can instantly search, filter, and sort livestock records through
          an interactive table and detailed profile views.
        </p>

        <img className="project-image2" src={farm} />

        <p>
          A major focus of the project was transforming raw farm data into
          meaningful insight. BleatBook includes a dynamic analytics dashboard
          featuring herd-wide statistics, automated summaries, species
          distribution visualizations, and weight trend modeling over time. Key
          metrics such as recent activity, upcoming due dates, and health events
          are surfaced immediately through a modern home dashboard experience.
        </p>

        <p>
          BleatBook was developed in direct collaboration with Twin Pine Farm,
          making requirement gathering and workflow-driven design a core part of
          the engineering process. Features were shaped around real operational
          needs, ensuring the system was intuitive for farm staff while still
          supporting complex recordkeeping at scale.
        </p>

        <p>
          Beyond the initial build, the project continued through deployment and
          real-world use, including post-launch updates, refinements, and
          ongoing support based on farmer feedback. The result is a maintained
          platform that continues to support real livestock recordkeeping needs
          in an active farm setting.
        </p>

        <p>
          BleatBook is currently deployed and in active use at Twin Pine Farm.
          You can view the live platform here:{" "}
          <a
            href="https://bleatbook.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://bleatbook.vercel.app/
          </a>
          .
        </p>
      </div>

      <ProjectGallery images={images} />
    </>
  );
}

export default BleatBookDetails;
