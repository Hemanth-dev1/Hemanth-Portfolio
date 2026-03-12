import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Robotics Software Engineer</h4>
                <h5>Vir Innovations Pvt Ltd</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Developed and maintained software modules using C++ and Python for
              real-time robotic control and monitoring systems. Built GUI
              interfaces using Qt/QML and PyQt for operational dashboards.
              Implemented TCP/UDP networking protocols for low-latency
              communication between distributed robotic subsystems. Used
              AI-assisted tools (GitHub Copilot, Claude) for code debugging and
              refactoring, reducing development cycle time.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Developer — Java / Full Stack</h4>
                <h5>BeamX TechLabs Pvt Ltd</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Designed and developed scalable backend services and RESTful APIs
              using Spring Boot. Built responsive frontend web interfaces using
              Angular and JavaScript. Implemented JWT authentication and Spring
              Security workflows. Optimized MySQL database schemas and SQL
              queries. Documented APIs using Swagger/OpenAPI and managed source
              code via Git and GitHub across Agile sprints.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
