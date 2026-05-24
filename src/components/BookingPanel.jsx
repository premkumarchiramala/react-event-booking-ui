import React from "react";

const BookingPanel = ({ bookings, onCancel }) => {
  return (
    <div className="panel">
      <h2>🎫 My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        bookings.map((b, index) => (
          <div key={index} className="booking">
            <h4>{b.title}</h4>
            <p>{b.date} | {b.location}</p>

            <button onClick={() => onCancel(b.id)}>
              Cancel
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default BookingPanel;