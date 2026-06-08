import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
            <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Robotics & Artificial Intelligence</h4>
                <h5>Institute of Engineering & Management (IEM)</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Pursuing a Bachelor of Technology in Robotics & Artificial Intelligence. Core areas of study include Artificial Intelligence, Machine Learning, Data Science, Programming Fundamentals, and Robotics Systems.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathon Participant</h4>
                <h5>4+ Events</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Actively participated in multiple hackathons, collaborating with teams to develop innovative solutions under time constraints. Gained experience in rapid problem-solving, team collaboration, and technical presentation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Developer</h4>
                <h5>IndoThon</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributing to development activities and collaborative projects. Working with teams to design and build innovative solutions, enhancing technical and problem-solving skills through practical implementation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
