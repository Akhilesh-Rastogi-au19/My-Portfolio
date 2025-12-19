import React from "react";
import "./intro.css";
import { Link } from "react-scroll";

const Intro = () => {
  return (
    <section id="intro">
      <div className="introContent">
        <span className="hello">Hello</span>

        <h1 className="introText">
          I'm <span className="introName">Akhilesh Rastogi</span>
          <br />
          Website Designer
        </h1>

        <p className="introPara ">
          Hi, I'm Akhilesh Rastogi 👋 MERN Stack Developer I build scalable
          full-stack web applications using MongoDB, Express, React & Node.js
        </p>

        {/* FIXED LINK */}
        <Link to="contactPage" smooth={true} offset={-80} duration={500}>
          <button className="btn">Hire Me</button>
        </Link>
      </div>
    </section>
  );
};

export default Intro;
