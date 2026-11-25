
import { FaAward, FaHeart, FaStar, FaConciergeBell } from 'react-icons/fa';

const Aboutus = () => {
  return (
    <>
      {/* PAGE BANNER */}
      <section className="about-page-banner">
        <div className="about-page-overlay">
          <div className="container">
            <span>WELCOME TO OCHEAN DE VIEW</span>
            <h1>About Us</h1>
            <p>Discover comfort, elegance and exceptional hospitality.</p>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="our-story-section">
        <div className="container">
          <div className="row align-items-center g-5">

            <div className="col-lg-6">
              <div className="our-story-image">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85"
                  alt="Ochean de View hotel"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <span className="about-subtitle">OUR STORY</span>
              <h2>A Place Where Comfort Meets Elegance</h2>

              <p>
                Welcome to Ochean de View, where comfort, relaxation
                and warm hospitality come together to create a memorable
                experience.
              </p>

              <p>
                We believe every guest deserves a welcoming environment,
                comfortable accommodation and attentive service.
                Whether you are travelling for business or leisure,
                our goal is to make your stay enjoyable.
              </p>

              <p>
                At Ochean de View, we are committed to providing
                an experience that makes every visit worthwhile.
              </p>

              <div className="our-story-highlights">
                <div>
                  <FaAward />
                  <span>Quality Hospitality</span>
                </div>
                <div>
                  <FaHeart />
                  <span>Guest Satisfaction</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="row g-4">

            <div className="col-md-6">
              <div className="mission-card">
                <FaStar />
                <h3>Our Mission</h3>
                <p>
                  To provide comfortable accommodation, excellent
                  hospitality and memorable experiences through
                  quality service and attention to our guests.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mission-card">
                <FaConciergeBell />
                <h3>Our Vision</h3>
                <p>
                  To become a preferred hospitality destination
                  recognised for comfort, exceptional service
                  and guest satisfaction.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-section">
        <div className="container text-center">
          <div className="section-heading">
            <span>THE OCHEAN DE VIEW EXPERIENCE</span>
            <h2>Why Choose Us?</h2>
            <p>
              We are committed to making every guest feel welcome,
              comfortable and valued.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="why-choose-card">
                <FaHeart />
                <h4>Warm Hospitality</h4>
                <p>
                  Friendly service and a welcoming atmosphere
                  throughout your stay.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-choose-card">
                <FaAward />
                <h4>Quality Comfort</h4>
                <p>
                  A comfortable environment designed to help
                  you relax and enjoy your stay.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-choose-card">
                <FaConciergeBell />
                <h4>Guest Satisfaction</h4>
                <p>
                  We strive to make every visit a pleasant
                  and memorable experience.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Aboutus;
