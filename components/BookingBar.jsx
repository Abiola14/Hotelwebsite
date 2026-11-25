
import { useState } from 'react';
import { FaCalendarAlt, FaUsers, FaSearch } from 'react-icons/fa';

const BookingBar = () => {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const today = new Date().toISOString().split('T')[0];

  const handleBooking = (e) => {
    e.preventDefault();

    if (!checkIn || !checkOut) {
      alert('Please select your check-in and check-out dates.');
      return;
    }

    if (checkOut <= checkIn) {
      alert('Check-out must be after check-in.');
      return;
    }

    const message = `Hello Ochean de View, I would like to make a booking enquiry.

Check-in: ${checkIn}
Check-out: ${checkOut}
Guests: ${guests}

Please confirm availability and room prices.`;

    const phone = '2348000000000'; // Replace with hotel WhatsApp number

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <section className="booking-section">
      <div className="container">
        <form className="booking-bar" onSubmit={handleBooking}>

          <div className="booking-field">
            <label><FaCalendarAlt /> Check In</label>
            <input
              type="date"
              value={checkIn}
              min={today}
              onChange={(e) => setCheckIn(e.target.value)}
              required
            />
          </div>

          <div className="booking-divider"></div>

          <div className="booking-field">
            <label><FaCalendarAlt /> Check Out</label>
            <input
              type="date"
              value={checkOut}
              min={checkIn || today}
              onChange={(e) => setCheckOut(e.target.value)}
              required
            />
          </div>

          <div className="booking-divider"></div>

          <div className="booking-field">
            <label><FaUsers /> Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6+ Guests</option>
            </select>
          </div>

          <button type="submit" className="booking-submit">
            <FaSearch /> Check Availability
          </button>

        </form>
      </div>
    </section>
  );
};

export default BookingBar;
