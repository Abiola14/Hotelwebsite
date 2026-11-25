
import { Link } from 'react-router-dom';
import { FaUsers, FaBed, FaArrowRight } from 'react-icons/fa';

const rooms = [
  {
    id: 1,
    name: 'Standard Room',
    description: 'A comfortable and peaceful space for a relaxing stay.',
    price: '₦45,000',
    guests: '2 Guests',
    beds: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    name: 'Deluxe Room',
    description: 'Enjoy extra comfort, beautiful interiors and modern amenities.',
    price: '₦65,000',
    guests: '2 Guests',
    beds: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    name: 'Executive Suite',
    description: 'Experience spacious luxury and an elevated hotel experience.',
    price: '₦95,000',
    guests: '3 Guests',
    beds: '1 King Bed',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85',
  },
];

const FeaturedRooms = () => {
  return (
    <section className="featured-rooms">
      <div className="container">

        <div className="section-heading text-center">
          <span>COMFORT & ELEGANCE</span>
          <h2>Our Featured Rooms</h2>
          <p>
            Discover thoughtfully designed spaces that make
            every stay comfortable and memorable.
          </p>
        </div>

        <div className="row g-4">
          {rooms.map((room) => (
            <div className="col-lg-4 col-md-6" key={room.id}>
              <div className="room-card">

                <div className="room-image">
                  <img src={room.image} alt={room.name} />

                  <span className="room-price">
                    {room.price} <small>/ night</small>
                  </span>
                </div>

                <div className="room-content">
                  <h3>{room.name}</h3>

                  <p>{room.description}</p>

                  <div className="room-info">
                    <span><FaUsers /> {room.guests}</span>
                    <span><FaBed /> {room.beds}</span>
                  </div>

                  <div className="room-footer">
                    <Link to={`/rooms/${room.id}`}>
                      View Details <FaArrowRight />
                    </Link>

                    <Link to="/rooms" className="room-book-btn">
                      Book Now
                    </Link>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <Link to="/rooms" className="all-rooms-btn">
            Explore All Rooms <FaArrowRight />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedRooms;
