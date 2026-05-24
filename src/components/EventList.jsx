import React from "react";
import EventCard from "./EventCard";

const EventList = ({ events, onBook }) => {
  return (
    <div className="grid">
      {events.map((event) => (
        <EventCard key={event.id} event={event} onBook={onBook} />
      ))}
    </div>
  );
};

export default EventList;