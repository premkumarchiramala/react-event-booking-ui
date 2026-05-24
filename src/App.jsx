import React, { useState } from "react";
import Navbar from "./components/Navbar";
import EventList from "./components/EventList";
import BookingPanel from "./components/BookingPanel";
import eventsData from "./data/events";
import "./styles.css";

const App = () => {
  const [search, setSearch] = useState("");
  const [bookings, setBookings] = useState([]);

  const filteredEvents = eventsData.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleBook = (event) => {
    const exists = bookings.find((b) => b.id === event.id);
    if (!exists) {
      setBookings([...bookings, event]);
    }
  };

  const handleCancel = (id) => {
    setBookings(bookings.filter((b) => b.id !== id));
  };

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />

      <div className="container">
        <div>
          <h2>Available Events</h2>
          <EventList events={filteredEvents} onBook={handleBook} />
        </div>

        <BookingPanel bookings={bookings} onCancel={handleCancel} />
      </div>
    </div>
  );
};

export default App;