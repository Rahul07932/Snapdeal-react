import React from 'react';
import './Footer.css';
import { Link } from 'react-router-dom';
const Footer = () => (
  <footer className="footer">
    <div className="footer-columns">
      <div className="footer-column">
        <h4>Help</h4>
        <ul>
         <li> <Link to='/CustomerCare'>Customer Care</Link></li>
          <li><Link to='/Faq'>FAQ</Link></li>
          <li><Link to='/Contact'>Contact Us</Link></li>
          <li><Link to="/">Online Shopping</Link></li>
        </ul>
      </div>
      <div className="footer-column">
        <h4>Policies</h4>
        <ul>
          <li><Link to="/Return">Return Policy</Link></li>
          <li><Link to="/Terms">Terms of Use</Link></li>
          <li><Link to="/Secure">Security</Link></li>
          <li><Link to="/Privacy">Privacy</Link></li>
        </ul>
      </div>
      <div className="footer-column">
        <h4>Company</h4>
        <ul>
          <li><Link to="/About">About Us</Link></li>
          <li><Link to="/Careers">Careers</Link></li>
          <li><Link to="/Press">Press</Link></li>
          <li><Link to="/Blog">Blog</Link></li>
        </ul>
      </div>
      <div className="footer-column">
        <h4>Subscribe</h4>
        <form>
          <input type="email" placeholder="Enter your email" required />
          <button type="submit">Subscribe</button>
        </form>
      </div>
    </div>
    <div className="footer-bottom">&copy; 2025 Snapdeal Clone. All Rights Reserved.</div>
  </footer>
);

export default Footer;
