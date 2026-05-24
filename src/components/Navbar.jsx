import React from "react";

const Navbar = ({ search, setSearch }) => {
  return (
    <div className="navbar">
      <h2>🎟️ Event Booking</h2>

      <input
        type="text"
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default Navbar;