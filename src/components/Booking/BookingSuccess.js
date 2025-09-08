import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./BookingSuccess.css";

const API_URL = 'https://onestopsalon-backend.onrender.com';

const BookingSuccess = () => {
  const [showBookingHistory, setShowBookingHistory] = useState(false);
  const [lastBooking, setLastBooking] = useState(null);
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    // Get last booking from sessionStorage
    const bookingData = sessionStorage.getItem("lastBooking");
    if (bookingData) {
      setLastBooking(JSON.parse(bookingData));
    }

    // Fetch user's bookings from backend
    const fetchBookings = async () => {
      try {
        const token = localStorage.getItem("token"); // if you store JWT in localStorage
        const res = await fetch(`${API_URL}/api/bookings/my-bookings`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();
        setMyBookings(data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      }
    };

    fetchBookings();
  }, []);

  const handleViewBookings = () => setShowBookingHistory(true);
  const handleBackToConfirmation = () => setShowBookingHistory(false);

  return (
    <div className="booking-success-container">
      {!showBookingHistory ? (
        <div className="confirmation-box">
          <h2>🎉 Booking Confirmed!</h2>

          {lastBooking && (
            <div className="booking-details">
              <h3>Appointment Details</h3>
              <p><strong>Service:</strong> {lastBooking.service?.name}</p>
              <p><strong>Stylist:</strong> {lastBooking.stylist?.name}</p>
              <p><strong>Date:</strong> {new Date(lastBooking.date).toLocaleDateString("en-IN")}</p>
              <p><strong>Time:</strong> {lastBooking.timeSlot}</p>
              <p><strong>Booking ID:</strong> {lastBooking.bookingId}</p>
            </div>
          )}

          <p className="info-text">
            Confirmation emails have been sent to both you and our salon team!
          </p>

          <div className="action-buttons">
            <button onClick={handleViewBookings}>View My Bookings</button>
            <Link to="/services">
              <button>Browse More Services</button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="history-box">
          <h2>📖 My Booking History</h2>

          {myBookings.length > 0 ? (
            <ul className="booking-history-list">
              {myBookings.map((booking) => (
                <li key={booking._id} className="booking-item">
                  <p><strong>Service:</strong> {booking.service?.name}</p>
                  <p>
                    <strong>Date:</strong> {new Date(booking.date).toLocaleDateString("en-IN")}{" "}
                    <strong>Time:</strong> {booking.timeSlot}
                  </p>
                  <p><strong>Status:</strong> {booking.status}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p>No bookings found.</p>
          )}

          <div className="action-buttons">
            <button onClick={handleBackToConfirmation}>Back to Confirmation</button>
            <Link to="/services">
              <button>Browse More Services</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSuccess;
