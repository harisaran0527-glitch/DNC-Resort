
import React, {
  useState,
  useEffect,
  useRef
} from "react";

import RoomCard from "./RoomCard.jsx";
import { rooms } from "../data/rooms.js";

/* =========================================
   DATE UTILITIES
========================================= */

function formatDate(date) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function nextDate(value) {
  const date = new Date(`${value}T12:00:00`);

  date.setDate(date.getDate() + 1);

  return formatDate(date);
}

function displayDate(value) {
  if (!value) return "Not selected";

  return new Date(
    `${value}T12:00:00`
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* =========================================
   BOOKING ICONS
========================================= */

function BookingIcon({ type }) {
  const icons = {
    calendar: (
      <>
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="3"
        />

        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),

    checkout: (
      <>
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="3"
        />

        <path d="M16 3v4M8 3v4M3 10h18M8 15l3 3 5-5" />
      </>
    ),

    adults: (
      <>
        <circle cx="9" cy="7" r="4" />

        <path d="M2 21v-3a7 7 0 0114 0v3M17 3a4 4 0 010 8M19 14a6 6 0 013 5v2" />
      </>
    ),

    children: (
      <>
        <circle cx="12" cy="7" r="4" />

        <path d="M5 22v-3a7 7 0 0114 0v3" />
      </>
    ),

    search: (
      <>
        <circle cx="10" cy="10" r="7" />

        <path d="M15 15l6 6" />
      </>
    ),

    check: (
      <>
        <circle cx="12" cy="12" r="9" />

        <path d="m8 12 3 3 5-6" />
      </>
    ),

    lock: (
      <>
        <rect
          x="5"
          y="10"
          width="14"
          height="11"
          rx="2"
        />

        <path d="M8 10V7a4 4 0 018 0v3" />
      </>
    )
  };

  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
}

/* =========================================
   INITIAL GUEST INFORMATION
========================================= */

const emptyGuest = {
  name: "",
  email: "",
  phone: "",
  requests: ""
};

/* =========================================
   MAIN BOOKING COMPONENT
========================================= */

function BookingBar() {

  const today = formatDate(new Date());

  const [checkIn, setCheckIn] = useState(today);

  const [checkOut, setCheckOut] = useState(
    nextDate(today)
  );

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const [showRooms, setShowRooms] = useState(false);

  const [preferredRoom, setPreferredRoom] =
    useState(null);

  const [selectedRoom, setSelectedRoom] =
    useState(null);

  const [showSummary, setShowSummary] =
    useState(false);

  const [searchError, setSearchError] =
    useState("");

  const [guestError, setGuestError] =
    useState("");

  const [guest, setGuest] = useState({
    ...emptyGuest
  });

  const scrollFrame = useRef(null);

  /* =====================================
     BOOKING CALCULATIONS
  ===================================== */

  const totalGuests = adults + children;

  const nights = checkIn && checkOut
    ? Math.round(
        (
          Date.parse(checkOut) -
          Date.parse(checkIn)
        ) / 86400000
      )
    : 0;

  const filteredRooms = rooms.filter(
    (room) => room.guests >= totalGuests
  );

  /* Show preferred room first */

  const sortedRooms = [...filteredRooms].sort(
    (first, second) =>
      Number(second.id === preferredRoom?.id) -
      Number(first.id === preferredRoom?.id)
  );

  /* =====================================
     SMOOTH INTERNAL SCROLLING
  ===================================== */

  function scrollToSection(id) {

    if (scrollFrame.current) {
      cancelAnimationFrame(
        scrollFrame.current
      );
    }

    scrollFrame.current = requestAnimationFrame(() => {

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: reduceMotion
            ? "auto"
            : "smooth",

          block: "start"
        });

    });
  }

  /* =====================================
     RECEIVE ROOM FROM HOMEPAGE CARDS
  ===================================== */

  useEffect(() => {

    function receiveSelectedRoom(event) {

      const roomId = event.detail?.roomId;

      const room = rooms.find(
        (item) => item.id === roomId
      );

      if (!room) return;

      setPreferredRoom(room);
      setSelectedRoom(null);
      setShowRooms(false);
      setShowSummary(false);
      setSearchError("");
      setGuestError("");

      scrollToSection("booking");

    }

    window.addEventListener(
      "dnc:select-room",
      receiveSelectedRoom
    );

    return () => {

      window.removeEventListener(
        "dnc:select-room",
        receiveSelectedRoom
      );

      if (scrollFrame.current) {
        cancelAnimationFrame(
          scrollFrame.current
        );
      }

    };

  }, []);

  /* =====================================
     RESET ROOM RESULTS
  ===================================== */

  function resetResults() {
    setShowRooms(false);
    setSelectedRoom(null);
    setShowSummary(false);
    setSearchError("");
    setGuestError("");
  }

  /* =====================================
     CHECK-IN UPDATE
  ===================================== */

  function handleCheckIn(event) {

    const value = event.target.value;

    if (!value) return;

    setCheckIn(value);

    if (!checkOut || checkOut <= value) {
      setCheckOut(nextDate(value));
    }

    resetResults();
  }

  /* =====================================
     VALIDATE BOOKING SEARCH
  ===================================== */

  function validateSearch() {

    if (!checkIn || !checkOut) {

      setSearchError(
        "Please select your stay dates."
      );

      return false;
    }

    if (checkIn < formatDate(new Date())) {

      setSearchError(
        "Check-in cannot be a past date."
      );

      return false;
    }

    if (checkOut <= checkIn) {

      setSearchError(
        "Check-out must be after check-in."
      );

      return false;
    }

    if (filteredRooms.length === 0) {

      setSearchError(
        "No listed single room matches this guest count. Please reduce the number of guests."
      );

      return false;
    }

    setSearchError("");

    return true;
  }

  /* =====================================
     EXPLORE ROOMS
  ===================================== */

  function handleExplore(event) {

    event.preventDefault();

    if (!validateSearch()) return;

    setShowSummary(false);
    setGuestError("");

    if (
      preferredRoom &&
      preferredRoom.guests >= totalGuests
    ) {

      setSelectedRoom(preferredRoom);
      setShowRooms(false);

      scrollToSection(
        "booking-guest-details"
      );

      return;
    }

    if (
      preferredRoom &&
      preferredRoom.guests < totalGuests
    ) {

      setSearchError(
        "Your preferred room cannot accommodate all selected guests. Please choose another room."
      );

    }

    setSelectedRoom(null);
    setShowRooms(true);

    scrollToSection("booking-room-list");

  }

  /* =====================================
     SELECT ROOM FROM BOOKING GALLERY
  ===================================== */

  function handleSelectRoom(room) {

    if (!validateSearch()) return;

    if (room.guests < totalGuests) {

      setSearchError(
        "This room cannot accommodate the selected guests."
      );

      return;

    }

    setPreferredRoom(room);
    setSelectedRoom(room);
    setShowSummary(false);
    setShowRooms(false);
    setGuestError("");

    scrollToSection(
      "booking-guest-details"
    );

  }

  /* =====================================
     CHANGE SELECTED ROOM
  ===================================== */

  function handleChangeRoom() {

    if (!validateSearch()) return;

    setSelectedRoom(null);
    setShowSummary(false);
    setShowRooms(true);
    setGuestError("");

    scrollToSection("booking-room-list");

  }

  /* =====================================
     REMOVE ROOM PREFERENCE
  ===================================== */

  function clearPreferredRoom() {

    setPreferredRoom(null);
    resetResults();

  }

  /* =====================================
     GUEST FORM UPDATE
  ===================================== */

  function handleGuestChange(event) {

    const { name, value } = event.target;

    setGuest((previous) => ({
      ...previous,

      [name]: value
    }));

    setGuestError("");
    setShowSummary(false);

  }

  /* =====================================
     REVIEW BOOKING DETAILS
  ===================================== */

  function handleReview(event) {

    event.preventDefault();

    if (!selectedRoom) {

      setGuestError(
        "Please select your room."
      );

      return;

    }

    if (!validateSearch()) return;

    if (selectedRoom.guests < totalGuests) {

      setGuestError(
        "The selected room cannot accommodate all guests."
      );

      return;

    }

    if (
      !guest.name.trim() ||
      !guest.email.trim() ||
      !guest.phone.trim()
    ) {

      setGuestError(
        "Please complete all required fields."
      );

      return;

    }

    const phoneDigits = guest.phone.replace(
      /\D/g,
      ""
    );

    if (
      !/^\+?[\d\s()-]+$/.test(guest.phone) ||
      phoneDigits.length < 10 ||
      phoneDigits.length > 15
    ) {

      setGuestError(
        "Please enter a valid mobile number."
      );

      return;

    }

    setGuestError("");
    setShowSummary(true);

    scrollToSection("booking-summary");

  }

  /* =====================================
     RESET COMPLETE BOOKING
  ===================================== */

  function resetBooking() {

    const newToday = formatDate(new Date());

    setCheckIn(newToday);
    setCheckOut(nextDate(newToday));

    setAdults(2);
    setChildren(0);

    setPreferredRoom(null);
    setSelectedRoom(null);

    setShowRooms(false);
    setShowSummary(false);

    setSearchError("");
    setGuestError("");

    setGuest({ ...emptyGuest });

    scrollToSection("booking");

  }

  /* =====================================
     BOOKING USER INTERFACE
  ===================================== */

  return (

    <section
      id="booking"
      className="booking-section"
    >

      <div className="premium-booking-container">

        {/* BOOKING HEADING */}

        <div className="premium-booking-heading">

          <span className="section-eyebrow">
            YOUR YERCAUD ESCAPE
          </span>

          <h2>Book Your Stay</h2>

          <p>
            Discover exceptional stays at
            DNC Shevaroys Resorts & Spa.
          </p>

          <div className="section-divider"></div>

        </div>

        {/* PREFERRED ROOM PREVIEW */}

        {preferredRoom && (

          <div className="premium-preferred-room">

            <img
              src={
                preferredRoom.gallery?.[0] ||
                preferredRoom.image
              }
              alt={preferredRoom.name}
              loading="lazy"
            />

            <div className="premium-preferred-info">

              <span>
                YOUR PREFERRED ROOM
              </span>

              <h3>{preferredRoom.name}</h3>

              <p>
                {preferredRoom.size} sq. ft.
                {" · "}
                {preferredRoom.guests} Guests
              </p>

            </div>

            <button
              type="button"
              className="premium-outline-button"
              onClick={clearPreferredRoom}
            >
              Change Room
            </button>

          </div>

        )}

        {/* SEARCH FORM */}

        <form
          className="premium-search-form"
          onSubmit={handleExplore}
        >

          <div className="premium-search-grid">

            {/* CHECK-IN CARD */}

            <div className="premium-search-card">

              <span className="booking-card-icon">
                <BookingIcon type="calendar" />
              </span>

              <label htmlFor="premium-check-in">
                CHECK-IN
              </label>

              <input
                id="premium-check-in"
                type="date"
                min={today}
                value={checkIn}
                onChange={handleCheckIn}
                required
              />

            </div>

            {/* CHECK-OUT CARD */}

            <div className="premium-search-card">

              <span className="booking-card-icon">
                <BookingIcon type="checkout" />
              </span>

              <label htmlFor="premium-check-out">
                CHECK-OUT
              </label>

              <input
                id="premium-check-out"
                type="date"
                min={nextDate(checkIn)}
                value={checkOut}
                onChange={(event) => {

                  setCheckOut(event.target.value);

                  resetResults();

                }}
                required
              />

            </div>

            {/* ADULTS CARD */}

            <div className="premium-search-card">

              <span className="booking-card-icon">
                <BookingIcon type="adults" />
              </span>

              <label htmlFor="premium-adults">
                ADULTS
              </label>

              <select
                id="premium-adults"
                value={adults}
                onChange={(event) => {

                  setAdults(
                    Number(event.target.value)
                  );

                  resetResults();

                }}
              >

                {[1, 2, 3, 4, 5, 6].map(
                  (number) => (

                    <option
                      key={number}
                      value={number}
                    >
                      {number}{" "}
                      {number === 1
                        ? "Adult"
                        : "Adults"}
                    </option>

                  )
                )}

              </select>

            </div>

            {/* CHILDREN CARD */}

            <div className="premium-search-card">

              <span className="booking-card-icon">
                <BookingIcon type="children" />
              </span>

              <label htmlFor="premium-children">
                CHILDREN
              </label>

              <select
                id="premium-children"
                value={children}
                onChange={(event) => {

                  setChildren(
                    Number(event.target.value)
                  );

                  resetResults();

                }}
              >

                {[0, 1, 2, 3, 4].map(
                  (number) => (

                    <option
                      key={number}
                      value={number}
                    >
                      {number}{" "}
                      {number === 1
                        ? "Child"
                        : "Children"}
                    </option>

                  )
                )}

              </select>

            </div>

          </div>

          {/* SEARCH BUTTON */}

          <button
            type="submit"
            className="premium-explore-button"
          >

            <BookingIcon type="search" />

            {preferredRoom
              ? "Continue with Selected Room"
              : "Explore Rooms"}

            <span aria-hidden="true">→</span>

          </button>

        </form>

        {searchError && (

          <p
            className="booking-error"
            role="alert"
          >
            {searchError}
          </p>

        )}

        {/* =================================
            PREMIUM ROOM GALLERY RESULTS
        ================================= */}

        {showRooms && (

          <div
            id="booking-room-list"
            className="premium-room-section"
          >

            <div className="premium-section-header">

              <span className="section-eyebrow">
                THE SHEVAROYS COLLECTION
              </span>

              <h2>Find Your Perfect Retreat</h2>

              <p>
                {displayDate(checkIn)}
                {" — "}
                {displayDate(checkOut)}
              </p>

              <p>
                {nights} Night(s)
                {" · "}
                {totalGuests} Guest(s)
                {" · "}
                {sortedRooms.length} Room Type(s)
              </p>

            </div>

            <p className="booking-note">
              These room types match the selected
              guest capacity. Live availability
              and room tariffs are not yet connected.
            </p>

            <div className="premium-room-grid">

              {sortedRooms.map((room) => (

                <RoomCard
                  key={room.id}
                  room={room}
                  onBook={handleSelectRoom}
                />

              ))}

            </div>

          </div>

        )}

        {/* =================================
            SELECTED ROOM + GUEST DETAILS
        ================================= */}

        {selectedRoom && (

          <div
            id="booking-guest-details"
            className="premium-checkout-grid"
          >

            {/* SELECTED ROOM GALLERY */}

            <div className="premium-selected-room-panel">

              <RoomCard
                key={selectedRoom.id}
                room={selectedRoom}
                onBook={() => {

                  scrollToSection(
                    "premium-guest-form"
                  );

                }}
              />

              {/* STAY DETAILS CARD */}

              <div className="premium-stay-card">

                <h3>Your Stay Details</h3>

                <div className="premium-summary-row">

                  <span>Check-in</span>

                  <strong>
                    {displayDate(checkIn)}
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Check-out</span>

                  <strong>
                    {displayDate(checkOut)}
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Duration</span>

                  <strong>
                    {nights} Night(s)
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Adults</span>

                  <strong>{adults}</strong>

                </div>

                <div className="premium-summary-row">

                  <span>Children</span>

                  <strong>{children}</strong>

                </div>

                <button
                  type="button"
                  className="premium-outline-button"
                  onClick={handleChangeRoom}
                >
                  Change Room
                </button>

              </div>

            </div>

            {/* GUEST INFORMATION */}

            <article className="premium-guest-card">

              <span className="section-eyebrow">
                PERSONAL INFORMATION
              </span>

              <h2>Guest Information</h2>

              <p>
                Complete your details to prepare
                your reservation preview.
              </p>

              <form
                id="premium-guest-form"
                className="premium-guest-form"
                onSubmit={handleReview}
              >

                {/* GUEST NAME */}

                <div className="premium-input-group">

                  <label htmlFor="guest-name">
                    Full Name *
                  </label>

                  <input
                    id="guest-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={guest.name}
                    onChange={handleGuestChange}
                    required
                  />

                </div>

                {/* EMAIL */}

                <div className="premium-input-group">

                  <label htmlFor="guest-email">
                    Email Address *
                  </label>

                  <input
                    id="guest-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    value={guest.email}
                    onChange={handleGuestChange}
                    required
                  />

                </div>

                {/* PHONE */}

                <div className="premium-input-group">

                  <label htmlFor="guest-phone">
                    Mobile Number *
                  </label>

                  <input
                    id="guest-phone"
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="+91 XXXXX XXXXX"
                    value={guest.phone}
                    onChange={handleGuestChange}
                    required
                  />

                </div>

                {/* SPECIAL REQUESTS */}

                <div className="premium-input-group">

                  <label htmlFor="guest-requests">
                    Special Requests
                  </label>

                  <textarea
                    id="guest-requests"
                    name="requests"
                    rows="5"
                    maxLength={500}
                    placeholder="Tell us about your special requirements..."
                    value={guest.requests}
                    onChange={handleGuestChange}
                  />

                </div>

                {guestError && (

                  <p
                    className="booking-error"
                    role="alert"
                  >
                    {guestError}
                  </p>

                )}

                <button
                  type="submit"
                  className="premium-select-button"
                >
                  Review Booking →
                </button>

                <p className="booking-note">
                  This is a reservation preview.
                  Your details are not submitted
                  to a server.
                </p>

              </form>

            </article>

          </div>

        )}

        {/* =================================
            FINAL BOOKING SUMMARY
        ================================= */}

        {showSummary && selectedRoom && (

          <article
            id="booking-summary"
            className="premium-final-summary"
          >

            <div className="premium-section-header">

              <span className="booking-card-icon">

                <BookingIcon type="check" />

              </span>

              <span className="section-eyebrow">
                REVIEW YOUR STAY
              </span>

              <h2>Booking Summary</h2>

              <p>
                Please review your selected room,
                dates and guest details.
              </p>

            </div>

            <div className="premium-final-grid">

              {/* RESERVATION SUMMARY */}

              <div className="premium-summary-card">

                <h3>Reservation Details</h3>

                <div className="premium-summary-row">

                  <span>Room</span>

                  <strong>
                    {selectedRoom.name}
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Check-in</span>

                  <strong>
                    {displayDate(checkIn)}
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Check-out</span>

                  <strong>
                    {displayDate(checkOut)}
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Duration</span>

                  <strong>
                    {nights} Night(s)
                  </strong>

                </div>

                <div className="premium-summary-row">

                  <span>Adults</span>

                  <strong>{adults}</strong>

                </div>

                <div className="premium-summary-row">

                  <span>Children</span>

                  <strong>{children}</strong>

                </div>

              </div>

              {/* GUEST SUMMARY */}

              <div className="premium-summary-card">

                <h3>Guest Details</h3>

                <div className="premium-summary-row">

                  <span>Name</span>

                  <strong>{guest.name}</strong>

                </div>

                <div className="premium-summary-row">

                  <span>Email</span>

                  <strong>{guest.email}</strong>

                </div>

                <div className="premium-summary-row">

                  <span>Mobile</span>

                  <strong>{guest.phone}</strong>

                </div>

                <div className="premium-summary-row">

                  <span>Special Requests</span>

                  <strong>
                    {guest.requests || "None"}
                  </strong>

                </div>

              </div>

            </div>

            {/* PAYMENT STATUS */}

            <div className="premium-booking-notice">

              <BookingIcon type="lock" />

              <div>

                <h3>Reservation Preview</h3>

                <p>
                  Live room availability, official
                  tariffs and secure payment
                  integration are pending.
                  No reservation has been confirmed
                  and no payment has been collected.
                </p>

              </div>

            </div>

            {/* SUMMARY ACTIONS */}

            <div className="premium-summary-actions">

              <button
                type="button"
                className="premium-outline-button"
                onClick={() => {

                  setShowSummary(false);

                  scrollToSection(
                    "premium-guest-form"
                  );

                }}
              >
                Edit Guest Details
              </button>

              <button
                type="button"
                className="premium-outline-button"
                onClick={resetBooking}
              >
                Start Again
              </button>

              <button
                type="button"
                className="premium-select-button"
                disabled
              >
                Payment Unavailable
              </button>

            </div>

          </article>

        )}

      </div>

    </section>

  );

}

export default BookingBar;
