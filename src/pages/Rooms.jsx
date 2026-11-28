
import React from "react";
import RoomCard from "../components/RoomCard.jsx";
import { rooms } from "../data/rooms.js";

function Rooms() {
  return (
    <section id="rooms" className="rooms-section">

      <div className="container">

        <div className="section-heading">

          <span className="section-eyebrow">
            OUR ACCOMMODATIONS
          </span>

          <h2>Heritage Hues, Modern Snooze</h2>

          <p>
            Explore our collection of elegant rooms
            and luxury villas.
          </p>

        </div>

        <div className="rooms-grid">

          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default Rooms;
