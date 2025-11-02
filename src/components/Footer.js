// components/Footer.js
import React from 'react';
import './Footer.css';
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>SHOP.CO</h3>
            <p>We have clothes that suits your style and which you're proud to wear. From women to men.</p>
          </div>
          
          <div className="footer-section">
            <h3>COMPANY</h3>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#works">Works</a></li>
              <li><a href="#career">Career</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>HELP</h3>
            <ul className="footer-links">
              <li><a href="#support">Customer Support</a></li>
              <li><a href="#delivery">Delivery Details</a></li>
              <li><a href="#terms">Terms & Conditions</a></li>
              <li><a href="#policy">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>NEWSLETTER</h3>
            <p>Subscribe to our newsletter for updates</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Shop.co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;