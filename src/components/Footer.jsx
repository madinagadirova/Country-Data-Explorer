import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Navigate</h3>
          <ul>
            <li><Link to="/">All Countries</Link></li>
            <li><Link to="/antartic">Antartic</Link></li>
            <li><Link to="/americas">Americas</Link></li>
            <li><Link to="/europe">Europe</Link></li>
            <li><Link to="/africa">Africa</Link></li>
            <li><Link to="/asia">Asia</Link></li>
            <li><Link to="/oceania">Oceania</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>About the Project</h3>
          <p>Data source: <strong>REST Countries API</strong></p>
        </div>
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@worldexplorer.com</p>
          <p>For collaboration: team@worldexplorer.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} World Explorer — Discover the World.
      </div>
    </footer>
  );
};

export default Footer;
