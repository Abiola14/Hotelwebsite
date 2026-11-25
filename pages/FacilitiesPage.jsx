
import {
  FaWifi,
  FaParking,
  FaConciergeBell,
  FaTshirt,
  FaShieldAlt,
  FaGlassCheers,
  FaArrowRight
} from 'react-icons/fa';

const facilities = [
  {
    id: 1,
    title: 'Restaurant',
    description: 'Enjoy delicious meals in a welcoming dining environment.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 2,
    title: 'Bar & Lounge',
    description: 'Unwind and enjoy a relaxing atmosphere with friends.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 3,
    title: 'Swimming Pool',
    description: 'Relax and enjoy a refreshing swimming experience.',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 4,
    title: 'Fitness Centre',
    description: 'Maintain your fitness routine during your stay.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 5,
    title: 'Comfortable Rooms',
    description: 'Enjoy a relaxing stay in our comfortable accommodation.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 6,
    title: 'Reception & Lobby',
    description: 'A welcoming space to begin your hotel experience.',
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=85'
  }
];

const additionalServices = [
  {
    icon: <FaWifi />,
    title: 'Free Wi-Fi',
    description: 'Stay connected during your visit.'
  },
  {
    icon: <FaParking />,
    title: 'Ample Parking',
    description: 'Convenient parking for guests.'
  },
  {
    icon: <FaConciergeBell />,
    title: 'Room Service',
    description: 'Convenient assistance during your stay.'
  },
  {
    icon: <FaTshirt />,
    title: 'Laundry Service',
    description: 'Laundry assistance for your clothing.'
  },
  {
    icon: <FaShieldAlt />,
    title: 'Security',
    description: 'A safe and welcoming environment.'
  },
  {
    icon: <FaGlassCheers />,
    title: 'Bar Service',
    description: 'Enjoy refreshments and relaxation.'
  }
];

const FacilitiesPage = () => {
  return (
    <>
      {/* HERO BANNER */}
      <section className="facilities-page-banner">
        <div className="facilities-page-overlay">
          <div className="container">
            <span>COMFORT & CONVENIENCE</span>
            <h1>Our Facilities</h1>
            <p>
              Discover the comfort, services and experiences
              that make your stay memorable.
            </p>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="facilities-intro">
        <div className="container text-center">
          <span className="facilities-subtitle">THE OCHEAN DE VIEW EXPERIENCE</span>
          <h2>Everything You Need for a Relaxing Stay</h2>
          <p>
            From comfortable accommodation to enjoyable leisure spaces,
            explore the facilities designed to make your experience special.
          </p>
        </div>
      </section>

      {/* FACILITY IMAGE CARDS */}
      <section className="facilities-gallery-section">
        <div className="container">
          <div className="row g-4">
            {facilities.map((facility) => (
              <div className="col-lg-4 col-md-6" key={facility.id}>
                <div className="facility-image-card">
                  <div className="facility-image">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="facility-image-content">
                    <h3>{facility.title}</h3>
                    <p>{facility.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="additional-services-section">
        <div className="container">
          <div className="section-heading text-center">
            <span>EXTRA COMFORT</span>
            <h2>Additional Services</h2>
            <p>
              Thoughtful services to make your stay more convenient.
            </p>
          </div>

          <div className="row g-4">
            {additionalServices.map((service, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="additional-service-card">
                  <div className="additional-service-icon">
                    {service.icon}
                  </div>

                  <div>
                    <h4>{service.title}</h4>
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING BANNER */}
      <section className="facilities-booking-banner">
        <div className="container text-center">
          <span>YOUR COMFORT IS OUR PRIORITY</span>
          <h2>Experience Comfort at Ochean de View</h2>
          <p>
            Make your next stay memorable. Get in touch with us
            to make an enquiry or reservation.
          </p>

          <a href="/contact" className="facilities-booking-btn">
            Contact Us <FaArrowRight />
          </a>
        </div>
      </section>
    </>
  );
};

export default FacilitiesPage;
