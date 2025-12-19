import React from "react";
import "./skills.css";
import UIDesign from "../../assets/ui-design.png";
import WebDesign from "../../assets/website-design.png";
import AppDesign from "../../assets/app-design.png";

const skills = () => {
  return (
    <section id="skills">
      <span className="skillTitle">What I do</span>
      <br></br>
      <span className="skillDesc">
        I’m a MERN Stack Developer with a strong foundation in React, Node.js,
        and MongoDB. I enjoy building full-stack applications with clean UI and
        optimized backend logic. Currently focused on improving system design
        and real-world project scalability.
      </span>

      <div className="skillBars">
        <div className="skillBar">
          <img src={UIDesign} alt="UIDesign" className="skillBarImg" />
          <div className="skillBarText">
            <h2>⚛ React.js</h2>
            <p>
              Components & Hooks • State Management • React Router • API
              Integration • Responsive UI website
            </p>
          </div>
        </div>

        <div className="skillBar">
          <img src={WebDesign} alt="UIDesign" className="skillBarImg" />
          <div className="skillBarText">
            <h2>🟢 Node.js</h2>
            <p>
              Backend Logic • REST APIs • Authentication • File Handling •
              Environment Config
            </p>
          </div>
        </div>

        <div className="skillBar">
          <img src={AppDesign} alt="UIDesign" className="skillBarImg" />
          <div className="skillBarText">
            <h2>🚀 Express.js</h2>
            <p>
              API Routing • Middleware • JWT Authentication • Error Handling •
              MVC Structure
            </p>
          </div>
        </div>

        <div className="skillBar ">
          <img src={AppDesign} alt="UIDesign" className="skillBarImg" />
          <div className="skillBarText">
            <h2>
              🍃 MongoDB 
            </h2>
            <p >
            • NoSQL Database • Mongoose ODM • CRUD Operations •
              Schema Design • Aggregation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default skills;
