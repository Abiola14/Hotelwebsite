
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="hotel-hero">
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-content">

            <span className="hero-subtitle">
              WELCOME TO OCHEAN DE VIEW
            </span>

            <h1>
              Experience Comfort,
              <br />
              Elegance & <span>Relaxation.</span>
            </h1>

            <p>
              Discover a place where comfort meets exceptional
              hospitality. Enjoy a relaxing stay and create
              unforgettable memories with us.
            </p>

            <div className="hero-buttons">
              <Link to="/rooms" className="hero-btn-primary">
                Explore Our Rooms <FaArrowRight />
              </Link>

              <Link to="/contact" className="hero-btn-secondary">
                Contact Us
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
