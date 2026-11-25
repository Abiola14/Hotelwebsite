
import {
  FaWifi,
  FaParking,
  FaTshirt,
  FaUtensils,
  FaSwimmingPool,
  FaConciergeBell
} from 'react-icons/fa';

const facilities = [
  { id: 1, icon: <FaWifi />, name: 'Free Wi-Fi' },
  { id: 2, icon: <FaParking />, name: 'Ample Parking' },
  { id: 3, icon: <FaTshirt />, name: 'Laundry Service' },
  { id: 4, icon: <FaUtensils />, name: 'Restaurant' },
  { id: 5, icon: <FaSwimmingPool />, name: 'Swimming Pool' },
  { id: 6, icon: <FaConciergeBell />, name: 'Room Service' },
];

const Facilities = () => {
  return (
    <section className="facilities-section">
      <div className="container">

        <div className="section-heading text-center">
          <span>COMFORT & CONVENIENCE</span>
          <h2>Our Facilities</h2>
          <p>
            Everything you need to enjoy a comfortable
            and memorable stay at Ochean de View.
          </p>
        </div>

        <div className="row g-4">
          {facilities.map((facility) => (
            <div className="col-lg-4 col-md-6" key={facility.id}>
              <div className="facility-card">

                <div className="facility-icon">
                  {facility.icon}
                </div>

                <h4>{facility.name}</h4>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Facilities;
