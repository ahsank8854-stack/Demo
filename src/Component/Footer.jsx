import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Column 1 */}
        <div className="footer-col">
          <h4>Let’s get in touch</h4>
          <p>Sign up for our newsletter and receive 10% off your</p>

          <div className="email-box">
            <input type="email" placeholder="Enter your email" />
            <span>➜</span>
          </div>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Refund Policy</a></li>
            <li><a href="#">Shipping Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Information</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#">Catalog</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>support@onevibe.in</p>

          <div className="social-icons">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>©️ ONEVIBE 2025 UNDER NSDVIBE CREATIONS LLP</p>
      </div>

    </footer>
  );
};

export default Footer;