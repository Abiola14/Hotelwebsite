
import {
  FaBed,
  FaUsers,
  FaWifi,
  FaBath,
  FaTv,
  FaSnowflake,
  FaConciergeBell,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';

const rooms = [
  {
    id: 1,
    name: 'Standard Room',
    category: 'COMFORT & RELAXATION',
    description:
      'A welcoming and comfortable space designed for guests who appreciate simplicity, relaxation and convenience.',
    price: '₦45,000',
    guests: '2 Guests',
    beds: '1 Bed',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85',
    features: ['Comfortable Bed', 'Air Conditioning', 'Private Bathroom', 'Television']
  },
  {
    id: 2,
    name: 'Deluxe Room',
    category: 'EXTRA COMFORT',
    description:
      'Enjoy a little more space and comfort in a thoughtfully arranged room for a refreshing hotel experience.',
    price: '₦65,000',
    guests: '2 Guests',
    beds: '1 King Bed',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=85',
    features: ['King Size Bed', 'Air Conditioning', 'Private Bathroom', 'Television']
  },
  {
    id: 3,
    name: 'Executive Suite',
    category: 'PREMIUM EXPERIENCE',
    description:
      'Experience spacious accommodation with an elegant atmosphere, ideal for guests seeking an elevated stay.',
    price: '₦95,000',
    guests: '2 Guests',
    beds: '1 King Bed',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85',
    features: ['Spacious Interior', 'Air Conditioning', 'Private Bathroom', 'Television']
  }
];

const roomServices = [
  {
    icon: <FaWifi />,
    title: 'Wi-Fi Access',
    description: 'Stay connected during your visit.'
  },
  {
    icon: <FaSnowflake />,
    title: 'Air Conditioning',
    description: 'Enjoy a cool and comfortable environment.'
  },
  {
    icon: <FaConciergeBell />,
    title: 'Room Service',
    description: 'Convenient assistance during your stay.'
  },
  {
    icon: <FaTv />,
    title: 'Entertainment',
    description: 'Relax with in-room entertainment.'
  },
  {
    icon: <FaBath />,
    title: 'Private Bathroom',
    description: 'Enjoy privacy and convenience.'
  },
  {
    icon: <FaBed />,
    title: 'Comfortable Bedding',
    description: 'Rest comfortably after a busy day.'
  }
];

const Rooms = () => {
  return (
    <>
      {/* PAGE HERO */}
      <section className="rooms-page-hero">
        <div className="rooms-page-overlay">
          <div className="container">
            <span>REST. RELAX. RECHARGE.</span>
            <h1>Rooms & Accommodation</h1>
            <p>
              Discover thoughtfully designed spaces where comfort,
              elegance and relaxation come together.
            </p>
            <a href="#available-rooms" className="rooms-hero-btn">
              Explore Our Rooms <FaArrowRight />
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="rooms-intro-section">
        <div className="container text-center">
          <span>YOUR COMFORT IS OUR PRIORITY</span>
          <h2>Find Your Perfect Stay</h2>
          <p>
            Whether you are visiting for business or leisure,
            discover accommodation designed to make you feel
            welcome, relaxed and at home.
          </p>
        </div>
      </section>

      {/* ROOM COLLECTION */}
      <section className="rooms-listing-section" id="available-rooms">
        <div className="container">
          <div className="section-heading text-center">
            <span>OUR ACCOMMODATION</span>
            <h2>Explore Our Rooms</h2>
            <p>
              Choose the room that best suits your preferences
              and enjoy a comfortable stay.
            </p>
          </div>

          <div className="row g-4">
            {rooms.map((room) => (
              <div className="col-lg-4 col-md-6" key={room.id}>
                <div className="rooms-page-card">

                  <div className="rooms-page-image">
                    <img src={room.image} alt={room.name} loading="lazy" />
                    <span className="room-category">{room.category}</span>
                  </div>

                  <div className="rooms-page-content">
                    <div className="rooms-page-title">
                      <h3>{room.name}</h3>
                      <div className="rooms-page-price">
                        {room.price}
                        <small> / night</small>
                      </div>
                    </div>

                    <p className="rooms-page-description">
                      {room.description}
                    </p>

                    <div className="rooms-page-meta">
                      <span><FaUsers /> {room.guests}</span>
                      <span><FaBed /> {room.beds}</span>
                    </div>

                    <div className="rooms-page-features">
                      {room.features.map((feature) => (
                        <span key={feature}>
                          <FaCheckCircle /> {feature}
                        </span>
                      ))}
                    </div>

                    <a
                      href="/contact"
                      className="rooms-book-btn"
                    >
                      Enquire About This Room <FaArrowRight />
                    </a>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROOM SERVICES */}
      <section className="room-services-section">
        <div className="container">
          <div className="section-heading text-center">
            <span>EXTRA COMFORT</span>
            <h2>Room Services & Amenities</h2>
            <p>
              Enjoy convenient amenities designed to make
              your stay more comfortable.
            </p>
          </div>

          <div className="row g-4">
            {roomServices.map((service, index) => (
              <div className="col-lg-4 col-md-6" key={index}>
                <div className="room-service-card">
                  <div className="room-service-icon">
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

      {/* FINAL BOOKING SECTION */}
      <section className="rooms-booking-section">
        <div className="container text-center">
          <span>YOUR NEXT STAY STARTS HERE</span>
          <h2>Ready for a Memorable Stay?</h2>
          <p>
            Let us help you find the perfect room.
            Contact us today to make an enquiry or reservation.
          </p>
          <a href="/contact" className="rooms-booking-cta">
            Make an Enquiry <FaArrowRight />
          </a>
        </div>
      </section>
    </>
  );
};

export default Rooms;
