import { NavLink } from "react-router-dom";
import './Footer.css'

import { IoIosAlarm } from "react-icons/io";
import { FaClock } from "react-icons/fa";
import { IoTimer } from "react-icons/io5";
import { FaStopwatch } from "react-icons/fa";

const Navlinks = () => (
  <footer className="footer-div">
    <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>
      <FaClock className="footer-icon" />
      <span className="footer-span">Clock</span>
    </NavLink>
    <NavLink to="/stopwatch" className={({ isActive }) => isActive ? "active-link" : ""}>
      <IoTimer className="footer-icon" />
      <span className="footer-span">Stopwatch</span>
    </NavLink>
    <NavLink to="/timer" className={({ isActive }) => isActive ? "active-link" : ""}>
      <FaStopwatch className="footer-icon" />
      <span className="footer-span">Timer</span>
    </NavLink>
  </footer>
);

export default Navlinks;
