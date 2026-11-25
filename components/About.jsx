
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const About= () => {
  return (
    <section className="about-section">
      <div className="container">
        <div className="row align-items-center g-5">

          <div className="col-lg-6">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
                alt="Elegant hotel interior"
              />

              <div className="about-image-label">
                <h3>Comfort & Elegance</h3>
                <p>Your comfort is our priority.</p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="about-content">

              <span className="about-subtitle">
                ABOUT OCHEAN DE VIEW
              </span>

              <h2>
                A Place Where Comfort Meets Hospitality
              </h2>

              <p className="about-description">
                At Ochean de View, we believe every stay
                should be a memorable experience. Our goal
                is to provide a welcoming atmosphere,
                comfortable accommodation and exceptional
                hospitality for every guest.
              </p>

              <div className="about-features">
                <div>
                  <FaCheckCircle />
                  Comfortable Accommodation
                </div>

                <div>
                  <FaCheckCircle />
                  Exceptional Guest Service
                </div>

                <div>
                  <FaCheckCircle />
                  Relaxing Environment
                </div>
              </div>

              <Link to="/about" className="about-btn">
                Discover More <FaArrowRight />
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
