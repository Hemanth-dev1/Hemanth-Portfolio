import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Software engineer with 3+ years of experience spanning backend development,
          robotics/embedded systems, and — most recently — conversational and agentic AI
          engineering on Google Cloud. I've built HIPAA-compliant contact center agents on
          Dialogflow CX and Vertex AI, and architected Resona, a multi-agent AI research
          assistant with LangGraph pipelines, RAG-based citation grounding, and
          multi-provider LLM fallback. My foundation in Spring Boot/Java backends and
          C++/ROS robotics gives me a systems-level approach to building reliable,
          production-ready AI applications.
        </p>
      </div>
    </div>
  );
};

export default About;
