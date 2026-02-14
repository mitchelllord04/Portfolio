import splashscreen from "../assets/SpendWise/splashscreen.png";
import dashboard from "../assets/SpendWise/dashboard.png";
import expenselog from "../assets/SpendWise/expenselog.png";
import budgets from "../assets/SpendWise/budgets.png";
import budgetDetails from "../assets/SpendWise/budgetdetails.png";
import expenseCreationForm from "../assets/SpendWise/expensecreation.png";
import userProfile from "../assets/SpendWise/userprofile.png";
import ProjectGallery from "../components/ProjectGallery";

function SpendWiseDetails() {
  const images = [
    {
      src: dashboard,
      title: "Personal Finance Dashboard",
      description:
        "Main overview screen showing spending trends, budget progress, and financial summaries.",
    },
    {
      src: expenselog,
      title: "Expense Log & History",
      description:
        "Organized transaction tracking interface for reviewing expenses over time.",
    },
    {
      src: expenseCreationForm,
      title: "Add Expense Workflow",
      description:
        "Fast, mobile-friendly form for logging new expenses with category and amount details.",
    },
    {
      src: budgets,
      title: "Budget Planning",
      description:
        "Budget management system allowing users to set limits and monitor spending goals.",
    },
    {
      src: budgetDetails,
      title: "Budget Detail View",
      description:
        "Expanded breakdown of individual budgets with progress indicators and insights.",
    },
    {
      src: userProfile,
      title: "User Account & Settings",
      description:
        "Secure profile screen backed by Firebase Authentication and persistent cloud storage.",
    },
  ];
  return (
    <>
      <div class="project-title-row mb-4">
        <h1>SpendWise</h1>
        <span class="project-date">
          <i class="bi bi-calendar-event"></i> Fall 2025
        </span>
      </div>
      <div className="project-details">
        <p>
          SpendWise is a personal finance Android application designed to help
          users track spending, manage budgets, and build healthier financial
          habits through an intuitive mobile experience. I developed this
          project as part of a six-person Agile team across four two-week
          sprints, taking a leadership role in coordinating development and
          implementing key technical features.
        </p>

        <img className="project-image" src={splashscreen} />

        <p>
          The app supports core finance functionality including expense logging,
          budget planning, and collaborative savings goals, allowing users to
          organize transactions and monitor progress over time. To ensure
          scalability and maintainability, we built the application using the
          MVVM architecture, separating UI components from business logic and
          improving long-term extensibility.
        </p>

        <p>
          SpendWise integrates Firebase Authentication to provide secure user
          accounts and persistent cloud-based data storage. One of the most
          distinctive aspects of the project is its AI-powered chatbot feature,
          which leverages an LLM-based interface to generate personalized
          spending summaries, answer financial questions, and provide
          recommendations based on user activity.
        </p>

        <p>
          Through this project, I gained hands-on experience in mobile
          development, collaborative software engineering, Firebase integration,
          and applying AI-driven tools within a real-world application context.
        </p>
      </div>

      <ProjectGallery images={images} />
    </>
  );
}

export default SpendWiseDetails;
