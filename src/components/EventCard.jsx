import React from "react";

const EventCard = ({ event, onBook }) => {
  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p>📅 {event.date}</p>
      <p>📍 {event.location}</p>
      <p>💰 ₹{event.price}</p>

      <button onClick={() => onBook(event)}>Book Now</button>
    </div>
  );
};

export default EventCard;