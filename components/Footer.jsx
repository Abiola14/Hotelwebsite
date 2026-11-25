
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="hotel-footer">
      <div className="container">
        <div className="row gy-4">

          <div className="col-lg-4 col-md-6">
            <h3 className="footer-logo">
              OCHEAN <span>DE VIEW</span>
            </h3>

            <p>
              Experience comfort, relaxation and exceptional
              hospitality. Your perfect stay begins with us.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5>Quick Links</h5>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/rooms">Our Rooms</Link></li>
              <li><Link to="/facilities">Facilities</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Contact Us</h5>
            <p><FaMapMarkerAlt /> Hotel Address</p>
            <p><FaPhoneAlt /> Hotel Phone Number</p>
            <p><FaEnvelope /> Hotel Email Address</p>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5>Opening Hours</h5>
            <p>Monday - Sunday</p>
            <p>24 Hours Reception</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Ochean de View.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
