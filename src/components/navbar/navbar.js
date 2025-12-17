import React, { useState } from "react";
import "./navbar.css";
import { Link } from "react-scroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="navbarWrapper">
      <nav className="navbar">
        {/* Logo */}
        <div className="logo">Akhilesh</div>

        {/* Desktop Menu */}
        <div className="desktopMenu">
          <Link
            to="intro"
            spy={true}
            smooth={true}
            offset={-100}
            duration={500}
            activeClass="active"
            className="desktopMenuListItem"
          >
            Home
          </Link>

          <Link
            to="skills"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            activeClass="active"
            className="desktopMenuListItem"
          >
            About
          </Link>

          <Link
            to="works"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            activeClass="active"
            className="desktopMenuListItem"
          >
            Portfolio
          </Link>

          <Link
            to="clients"
            spy={true}
            smooth={true}
            offset={-80}
            duration={500}
            activeClass="active"
            className="desktopMenuListItem"
          >
            Clients
          </Link>
        </div>

        {/* Desktop Button */}
        <button
          type="button"
          className="desktopMenuBtn"
          onClick={() =>
            document
              .getElementById("contactPage")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          Contact Me
        </button>

        {/* Hamburger */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span className={open ? "bar rotate1" : "bar"}></span>
          <span className={open ? "bar fade" : "bar"}></span>
          <span className={open ? "bar rotate2" : "bar"}></span>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="mobileMenu">
            <Link
              to="intro"
              spy={true}
              smooth={true}
              offset={-100}
              duration={500}
              onClick={closeMenu}
            >
              Home
            </Link>

            <Link
              to="skills"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={closeMenu}
            >
              About
            </Link>

            <Link
              to="works"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={closeMenu}
            >
              Portfolio
            </Link>

            <Link
              to="clients"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={closeMenu}
            >
              Clients
            </Link>

            <Link
              to="contactPage"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              onClick={closeMenu}
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
