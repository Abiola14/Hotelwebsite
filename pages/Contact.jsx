
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="container">

        <div className="section-heading text-center">
          <span>GET IN TOUCH</span>
          <h2>Contact Us</h2>
          <p>
            Have a question or planning your next stay?
            We'd love to hear from you.
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Information */}
          <div className="col-lg-5">
            <div className="contact-info">
              <h3>Let's Talk</h3>
              <p>
                Get in touch with us for enquiries, reservations
                or any assistance you may need.
              </p>

              <div className="contact-item">
                <FaMapMarkerAlt />
                <div>
                  <h5>Our Location</h5>
                  <p>Hotel address goes here</p>
                </div>
              </div>

              <div className="contact-item">
                <FaPhoneAlt />
                <div>
                  <h5>Phone Number</h5>
                  <p>+234 800 000 0000</p>
                </div>
              </div>

              <div className="contact-item">
                <FaEnvelope />
                <div>
                  <h5>Email Address</h5>
                  <p>info@ocheandeview.com</p>
                </div>
              </div>

              <div className="contact-item">
                <FaClock />
                <div>
                  <h5>Working Hours</h5>
                  <p>Available 24 Hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="contact-form">
              <h3>Send Us a Message</h3>

              <form>
                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      required
                    />
                  </div>

                  <div className="col-12">
                    <textarea
                      className="form-control"
                      rows="6"
                      placeholder="Your Message"
                      required
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="contact-submit">
                      Send Message
                    </button>
                  </div>

                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
