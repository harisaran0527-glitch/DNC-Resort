import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM MEETINGS AND EVENTS PAGE
================================================== */

/* ORIGINAL VENUE GALLERY PATHS */

function createGallery(id, count) {

  return Array.from(
    { length: count },
    (_, index) =>
      `/images/events/${id}/${id}-${String(
        index + 1
      ).padStart(2, "0")}.jpg`
  );

}

/* ==================================================
   EVENT VENUE DATA
================================================== */

const venues = [

  {
    id: "boulevard",

    name: "Boulevard",

    category: "Outdoor Event Venue",

    subtitle: "Celebrate Under the Open Sky",

    area: 10000,

    theatre: 600,

    roundTable: 200,

    gallery: createGallery("boulevard", 2),

    description:
      "Boulevard provides an expansive outdoor setting for celebrations, corporate gatherings and special occasions. Surrounded by the natural beauty of Yercaud, the 10,000 sq. ft. venue offers flexible arrangements for large events.",

    features: [
      "Outdoor Event Space",
      "Wedding Celebrations",
      "Corporate Gatherings",
      "Flexible Seating Arrangements"
    ]

  },

  {
    id: "carnation",

    name: "Carnation",

    category: "Intimate Event Hall",

    subtitle: "Celebrate Your Special Moments",

    area: 1000,

    theatre: 60,

    roundTable: 36,

    gallery: createGallery("carnation", 1),

    description:
      "Carnation is a 1,000 sq. ft. indoor venue suitable for smaller corporate meetings, birthday celebrations and intimate functions. Its flexible seating arrangements provide a comfortable setting for private gatherings.",

    features: [
      "Corporate Meetings",
      "Birthday Celebrations",
      "Private Functions",
      "Intimate Gatherings"
    ]

  },

  {
    id: "lantana",

    name: "Lantana",

    category: "Premium Conference Hall",

    subtitle: "Where Business Meets Celebration",

    area: 3000,

    theatre: 450,

    roundTable: 180,

    gallery: createGallery("lantana", 2),

    description:
      "Lantana is a spacious 3,000 sq. ft. air-conditioned event hall designed for conferences, corporate programmes and celebrations. The venue supports theatre-style and round-table seating configurations.",

    features: [
      "Air-Conditioned Hall",
      "Corporate Conferences",
      "Business Meetings",
      "Social Celebrations"
    ]

  }

];

/* ==================================================
   EVENT PHOTO GALLERY
================================================== */

function EventGallery({ venue }) {

  const images = venue.gallery;

  const [currentImage, setCurrentImage] =
    useState(0);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const [playing, setPlaying] =
    useState(true);

  const [visible, setVisible] =
    useState(false);

  const [fullscreen, setFullscreen] =
    useState(false);

  const [reduceMotion, setReduceMotion] =
    useState(false);

  const galleryRef = useRef(null);

  const dialogRef = useRef(null);

  const fullscreenButtonRef = useRef(null);

  const touchStart = useRef(null);

  /* REDUCED MOTION SUPPORT */

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function update() {

      setReduceMotion(media.matches);

    }

    update();

    media.addEventListener("change", update);

    return () =>
      media.removeEventListener("change", update);

  }, []);

  /* VISIBILITY OPTIMIZATION */

  useEffect(() => {

    if (!galleryRef.current) return;

    if (!("IntersectionObserver" in window)) {

      setVisible(true);

      return;

    }

    const observer = new IntersectionObserver(
      ([entry]) => {

        setVisible(entry.isIntersecting);

      },
      {
        threshold: 0.25
      }
    );

    observer.observe(galleryRef.current);

    return () => observer.disconnect();

  }, []);

  /* AUTOMATIC SLIDESHOW */

  useEffect(() => {

    if (
      images.length <= 1 ||
      hovered ||
      focused ||
      !playing ||
      !visible ||
      fullscreen ||
      reduceMotion
    ) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setCurrentImage(previous =>
          (previous + 1) % images.length
        );

      }

    }, 4000);

    return () => window.clearInterval(timer);

  }, [
    images.length,
    hovered,
    focused,
    playing,
    visible,
    fullscreen,
    reduceMotion
  ]);

  function previousImage() {

    setCurrentImage(previous =>
      (previous - 1 + images.length) %
      images.length
    );

  }

  function nextImage() {

    setCurrentImage(previous =>
      (previous + 1) % images.length
    );

  }

  /* TOUCH SWIPE */

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].clientX;

  }

  function handleTouchEnd(event) {

    if (touchStart.current === null) return;

    const distance =
      touchStart.current -
      event.changedTouches[0].clientX;

    if (distance > 50) nextImage();

    if (distance < -50) previousImage();

    touchStart.current = null;

  }

  /* FULLSCREEN GALLERY */

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (fullscreen && !dialog.open) {

      dialog.showModal();

    }

    if (!fullscreen && dialog.open) {

      dialog.close();

    }

  }, [fullscreen]);

  /* FULLSCREEN KEYBOARD SUPPORT */

  useEffect(() => {

    if (!fullscreen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {

      if (event.key === "ArrowRight") {

        setCurrentImage(previous =>
          (previous + 1) % images.length
        );

      }

      if (event.key === "ArrowLeft") {

        setCurrentImage(previous =>
          (previous - 1 + images.length) %
          images.length
        );

      }

      if (event.key === "Escape") {

        setFullscreen(false);

      }

    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow =
        previousOverflow;

    };

  }, [fullscreen, images.length]);

  return (

    <>

      <div
        ref={galleryRef}
        className="dining-gallery event-gallery"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={event => {

          if (!event.currentTarget.contains(
            event.relatedTarget
          )) {

            setFocused(false);

          }

        }}
      >

        <div
          className="dining-gallery-slider"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >

          <div
            className="dining-slide-track"
            style={{
              transform:
                `translateX(-${currentImage * 100}%)`,
              transition: reduceMotion
                ? "none"
                : undefined
            }}
          >

            {images.map((image, index) => (

              <div
                key={image}
                className="dining-slide"
              >

                <img
                  src={image}
                  alt={`${venue.name} – View ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />

              </div>

            ))}

          </div>

          <div className="dining-image-overlay" />

          <span className="dining-gallery-label">

            {venue.category}

          </span>

          <span className="dining-image-counter">

            {currentImage + 1} / {images.length}

          </span>

          {images.length > 1 && (

            <>

              <button
                type="button"
                className="dining-slider-arrow dining-prev"
                onClick={previousImage}
                aria-label="Previous photo"
              >
                ‹
              </button>

              <button
                type="button"
                className="dining-slider-arrow dining-next"
                onClick={nextImage}
                aria-label="Next photo"
              >
                ›
              </button>

            </>

          )}

          <button
            ref={fullscreenButtonRef}
            type="button"
            className="dining-fullscreen-button"
            onClick={() => setFullscreen(true)}
            aria-label="Open fullscreen gallery"
          >

            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >

              <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />

            </svg>

          </button>

        </div>

        <div className="dining-gallery-controls">

          {images.length > 1 && (

            <button
              type="button"
              className="dining-autoplay"
              disabled={reduceMotion}
              onClick={() =>
                setPlaying(previous => !previous)
              }
            >

              {reduceMotion
                ? "Manual Gallery"
                : playing
                  ? "Ⅱ Auto Gallery"
                  : "▶ Play Gallery"}

            </button>

          )}

          <div className="dining-gallery-dots">

            {images.map((image, index) => (

              <button
                key={image}
                type="button"
                className={`dining-gallery-dot ${
                  index === currentImage
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setCurrentImage(index)
                }
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={index === currentImage}
              />

            ))}

          </div>

          <span className="dining-photo-count">

            {images.length} {images.length === 1
              ? "Photo"
              : "Photos"}

          </span>

        </div>

      </div>

      {/* FULLSCREEN DIALOG */}

      <dialog
        ref={dialogRef}
        className="dining-gallery-modal"
        aria-label={`${venue.name} fullscreen gallery`}
        onCancel={() => setFullscreen(false)}
        onClose={() => {

          setFullscreen(false);

          fullscreenButtonRef.current?.focus();

        }}
        onClick={event => {

          if (event.target === event.currentTarget) {

            setFullscreen(false);

          }

        }}
      >

        <div className="dining-modal-window">

          <div className="dining-modal-header">

            <div>

              <span>DNC SHEVAROYS</span>

              <h2>{venue.name}</h2>

            </div>

            <button
              type="button"
              className="dining-modal-close"
              onClick={() => setFullscreen(false)}
              aria-label="Close gallery"
            >
              ×
            </button>

          </div>

          <div
            className="dining-modal-image"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            {fullscreen && (

              <img
                src={images[currentImage]}
                alt={`${venue.name} – Photo ${currentImage + 1}`}
              />

            )}

            {images.length > 1 && (

              <>

                <button
                  type="button"
                  className="dining-slider-arrow dining-prev"
                  onClick={previousImage}
                  aria-label="Previous photo"
                >
                  ‹
                </button>

                <button
                  type="button"
                  className="dining-slider-arrow dining-next"
                  onClick={nextImage}
                  aria-label="Next photo"
                >
                  ›
                </button>

              </>

            )}

          </div>

          {fullscreen && (

            <div className="dining-modal-thumbnails">

              {images.map((image, index) => (

                <button
                  key={image}
                  type="button"
                  className={`dining-thumbnail ${
                    index === currentImage
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setCurrentImage(index)
                  }
                  aria-label={`Select photo ${index + 1}`}
                  aria-pressed={index === currentImage}
                >

                  <img
                    src={image}
                    alt={`${venue.name} thumbnail ${index + 1}`}
                  />

                </button>

              ))}

            </div>

          )}

        </div>

      </dialog>

    </>

  );

}

/* ==================================================
   EVENT VENUE CARD
================================================== */

function VenueCard({ venue, onEnquire }) {

  return (

    <article
      id={venue.id}
      className="premium-dining-card premium-event-card"
    >

      <EventGallery venue={venue} />

      <div className="premium-dining-content">

        <span className="section-eyebrow">

          {venue.category}

        </span>

        <h2>{venue.name}</h2>

        <p className="dining-subtitle">

          {venue.subtitle}

        </p>

        <div className="dining-divider" />

        <p className="dining-description">

          {venue.description}

        </p>

        {/* VENUE SPECIFICATIONS */}

        <div className="event-specifications">

          <div className="dining-information-card">

            <span>Venue Area</span>

            <strong>

              {venue.area.toLocaleString("en-IN")}

            </strong>

            <span>Sq. Ft.</span>

          </div>

          <div className="dining-information-card">

            <span>Theatre Style</span>

            <strong>{venue.theatre}</strong>

            <span>Guests</span>

          </div>

          <div className="dining-information-card">

            <span>Round Table Style</span>

            <strong>{venue.roundTable}</strong>

            <span>Guests</span>

          </div>

        </div>

        {/* VENUE FEATURES */}

        <div className="event-feature-list">

          {venue.features.map(feature => (

            <span
              key={feature}
              className="event-feature"
            >

              ✓ {feature}

            </span>

          ))}

        </div>

        {/* VENUE ACTIONS */}

        <div className="dining-card-actions">

          <button
            type="button"
            className="premium-offer-action-button"
            onClick={() => onEnquire(venue.name)}
          >

            Enquire Now →

          </button>

          <a
            href="tel:+919944999599"
            className="premium-offer-details-button"
          >

            Call Us

          </a>

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   EVENT ENQUIRY FORM
================================================== */

const initialForm = {

  name: "",

  email: "",

  phone: "",

  venue: "",

  guests: "",

  date: "",

  query: ""

};

function EventEnquiry({
  form,
  setForm,
  enquiryRef
}) {

  const [review, setReview] =
    useState(null);

  const [error, setError] =
    useState("");

  const [notice, setNotice] =
    useState("");

  const today =
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());

  function handleChange(event) {

    const { name, value } = event.target;

    setForm(previous => ({

      ...previous,

      [name]: value

    }));

    setReview(null);

    setError("");

    setNotice("");

  }

  /* VALIDATE AND PREVIEW ENQUIRY */

  function handleSubmit(event) {

    event.preventDefault();

    setError("");

    setNotice("");

    const cleanedPhone =
      form.phone.replace(/[\s()-]/g, "");

    if (!/^\+?\d{10,15}$/.test(cleanedPhone)) {

      setError("Please enter a valid phone number.");

      return;

    }

    if (!venues.some(item =>
      item.name === form.venue
    )) {

      setError("Please select an event venue.");

      return;

    }

    if (
      !Number.isInteger(Number(form.guests)) ||
      Number(form.guests) < 1
    ) {

      setError("Please enter a valid guest count.");

      return;

    }

    if (form.date < today) {

      setError("Please select a future event date or today.");

      return;

    }

    const selectedVenue = venues.find(
      item => item.name === form.venue
    );

    if (
      selectedVenue &&
      Number(form.guests) > Math.max(
        selectedVenue.theatre,
        selectedVenue.roundTable
      )
    ) {

      setError(
        "Guest count exceeds the listed venue capacity. Please contact the resort for suitable arrangements."
      );

      return;

    }

    setReview({

      ...form,

      name: form.name.trim(),

      phone: cleanedPhone

    });

  }

  /* PREPARE ENQUIRY EMAIL */

  function createEmailBody(data) {

    return [

      "Dear DNC Shevaroys Reservations Team,",

      "",

      "I would like to enquire about hosting an event.",

      "",

      `Name: ${data.name}`,

      `Email: ${data.email}`,

      `Phone Number: ${data.phone}`,

      `Event Venue: ${data.venue}`,

      `No. of Guests: ${data.guests}`,

      `Event Date: ${data.date}`,

      `Query: ${data.query || "Not provided"}`,

      "",

      "Please confirm availability and pricing.",

      "",

      "Thank you."

    ].join("\n");

  }

  /* EMAIL DRAFT FALLBACK */

  function openEmail() {

    if (!review) return;

    const subject = encodeURIComponent(
      `Event Enquiry - ${review.venue}`
    );

    const body = encodeURIComponent(
      createEmailBody(review)
    );

    window.location.href =
      `mailto:reservations@hotelshevaroys.com?subject=${subject}&body=${body}`;

    setNotice(
      "An email draft has been requested. Please send it through your email application."
    );

  }

  /* COPY ENQUIRY DETAILS */

  async function copyEnquiry() {

    if (!review) return;

    try {

      await navigator.clipboard.writeText(
        createEmailBody(review)
      );

      setNotice(
        "Enquiry details copied successfully."
      );

    } catch {

      setNotice(
        "Unable to copy automatically. Please select and copy the enquiry details."
      );

    }

  }

  return (

    <section
      id="event-enquiry"
      ref={enquiryRef}
      className="event-enquiry-section"
    >

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            PLAN YOUR SPECIAL OCCASION

          </span>

          <h2>Hit Us with Your Big Plans</h2>

          <div className="offers-section-divider" />

          <p>

            Tell us about your event and
            discover suitable arrangements
            at DNC Shevaroys.

          </p>

        </div>

        <div className="event-enquiry-layout">

          {/* ENQUIRY FORM */}

          <form
            className="event-enquiry-form"
            onSubmit={handleSubmit}
          >

            <h3>Event Enquiry</h3>

            <p className="event-form-intro">

              Complete the details below to
              prepare your enquiry.

            </p>

            <div className="event-form-grid">

              <div className="event-form-field">

                <label htmlFor="event-name">

                  Name *

                </label>

                <input
                  id="event-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="event-email">

                  Email *

                </label>

                <input
                  id="event-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                  autoComplete="email"
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="event-phone">

                  Phone Number *

                </label>

                <input
                  id="event-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  autoComplete="tel"
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="event-venue">

                  Event Venue *

                </label>

                <select
                  id="event-venue"
                  name="venue"
                  value={form.venue}
                  onChange={handleChange}
                  required
                >

                  <option value="">

                    Select an option

                  </option>

                  <option value="Boulevard">

                    Boulevard

                  </option>

                  <option value="Lantana">

                    Lantana

                  </option>

                  <option value="Carnation">

                    Carnation

                  </option>

                </select>

              </div>

              <div className="event-form-field">

                <label htmlFor="event-guests">

                  No. of Guests *

                </label>

                <input
                  id="event-guests"
                  name="guests"
                  type="number"
                  min="1"
                  step="1"
                  value={form.guests}
                  onChange={handleChange}
                  placeholder="Number of guests"
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="event-date">

                  Event Date *

                </label>

                <input
                  id="event-date"
                  name="date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="event-form-field event-form-full">

                <label htmlFor="event-query">

                  Query

                </label>

                <textarea
                  id="event-query"
                  name="query"
                  value={form.query}
                  onChange={handleChange}
                  placeholder="Tell us about your event..."
                  rows="5"
                  maxLength={2000}
                />

              </div>

            </div>

            {error && (

              <p
                className="event-form-error"
                role="alert"
              >

                {error}

              </p>

            )}

            <button
              type="submit"
              className="offers-hero-primary event-submit-button"
            >

              Review Enquiry →

            </button>

            <p className="event-form-notice">

              Online enquiry submission is not
              connected yet. You can review your
              details and send them through email.

            </p>

            {/* ENQUIRY REVIEW */}

            {review && (

              <div className="event-review-panel">

                <h3>Review Your Enquiry</h3>

                <dl>

                  <dt>Name</dt>
                  <dd>{review.name}</dd>

                  <dt>Email</dt>
                  <dd>{review.email}</dd>

                  <dt>Phone</dt>
                  <dd>{review.phone}</dd>

                  <dt>Venue</dt>
                  <dd>{review.venue}</dd>

                  <dt>Guests</dt>
                  <dd>{review.guests}</dd>

                  <dt>Event Date</dt>
                  <dd>{review.date}</dd>

                  <dt>Query</dt>
                  <dd>{review.query || "Not provided"}</dd>

                </dl>

                <div className="event-review-actions">

                  <button
                    type="button"
                    className="premium-offer-action-button"
                    onClick={openEmail}
                  >

                    Open Email Draft →

                  </button>

                  <button
                    type="button"
                    className="premium-offer-details-button"
                    onClick={copyEnquiry}
                  >

                    Copy Enquiry

                  </button>

                </div>

                {notice && (

                  <p role="status">

                    {notice}

                  </p>

                )}

              </div>

            )}

          </form>

          {/* EVENT CONTACT SIDEBAR */}

          <aside className="event-enquiry-sidebar">

            <div className="offer-details-summary">

              <span className="section-eyebrow">

                PERSONALIZED ASSISTANCE

              </span>

              <h2>Let's Plan Your Event</h2>

              <p>

                Contact our resort team to
                discuss venue availability,
                event arrangements and pricing.

              </p>

              <div className="event-contact-image">

                <img
                  src="/images/events/lantana/lantana-02.jpg"
                  alt="Lantana event venue"
                  loading="lazy"
                />

              </div>

              <div className="offer-summary-row">

                <span>Event Venues</span>

                <strong>3</strong>

              </div>

              <div className="offer-summary-row">

                <span>Largest Venue</span>

                <strong>10,000 Sq. Ft.</strong>

              </div>

              <a
                href="tel:+919944999599"
                className="premium-offer-action-button offer-summary-book"
              >

                Call Reservations →

              </a>

              <a
                href="mailto:reservations@hotelshevaroys.com"
                className="premium-offer-details-button offer-summary-book"
              >

                Email Reservations

              </a>

              <a
                href="/contact-us"
                className="offer-summary-email"
              >

                Contact Us

              </a>

            </div>

          </aside>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   MAIN MEETINGS AND EVENTS PAGE
================================================== */

function Events() {

  const [heroLoaded, setHeroLoaded] =
    useState(false);

  const [form, setForm] =
    useState(initialForm);

  const enquiryRef = useRef(null);

  /* PAGE TITLE */

  useEffect(() => {

    document.title =
      "Meetings & Events | DNC Shevaroys Resorts & Spa";

  }, []);

  /* SELECT VENUE AND OPEN ENQUIRY */

  function handleEnquire(venueName) {

    setForm(previous => ({

      ...previous,

      venue: venueName

    }));

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    enquiryRef.current?.scrollIntoView({

      behavior: reduceMotion
        ? "auto"
        : "smooth",

      block: "start"

    });

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-events-page">

        {/* CINEMATIC EVENT HERO */}

        <section className="offers-hero events-hero">

          <img
            src="/images/events/boulevard/boulevard-01.jpg"
            alt="Boulevard outdoor event venue"
            className={`offers-hero-image ${
              heroLoaded ? "hero-loaded" : ""
            }`}
            fetchPriority="high"
            onLoad={() => setHeroLoaded(true)}
          />

          <div className="offers-hero-overlay" />

          <div className="offers-hero-content">

            <nav
              className="offers-breadcrumb"
              aria-label="Breadcrumb"
            >

              <a href="/">Home</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">

                Meetings & Events

              </span>

            </nav>

            <span className="offers-hero-eyebrow">

              CELEBRATE EXTRAORDINARY MOMENTS

            </span>

            <h1>Meetings & Events</h1>

            <div className="offers-hero-divider" />

            <p>

              Discover exceptional event venues
              surrounded by the natural beauty
              of Yercaud.

            </p>

            <div className="offers-hero-actions">

              <a
                href="#event-venues"
                className="offers-hero-primary"
              >

                Explore Venues ↓

              </a>

              <a
                href="#event-enquiry"
                className="offers-hero-secondary"
              >

                Enquire Now →

              </a>

            </div>

          </div>

        </section>

        {/* EVENT INTRODUCTION */}

        <section className="offers-intro-section">

          <div className="offers-container">

            <div className="offers-intro-heading">

              <span className="section-eyebrow">

                MOMENTS THAT MATTER

              </span>

              <h2>

                Make Every Occasion Memorable

              </h2>

              <div className="offers-section-divider" />

              <p>

                From corporate meetings and
                conferences to weddings and
                private celebrations, explore
                indoor and outdoor venues
                suited to your special occasion.

              </p>

            </div>

            <div className="events-highlight-grid">

              {[
                {
                  icon: "◇",
                  title: "Weddings",
                  description:
                    "Beautiful settings for your special day."
                },
                {
                  icon: "▤",
                  title: "Corporate Events",
                  description:
                    "Professional spaces for business gatherings."
                },
                {
                  icon: "✦",
                  title: "Celebrations",
                  description:
                    "Memorable settings for private occasions."
                },
                {
                  icon: "♧",
                  title: "Outdoor Events",
                  description:
                    "Gather together amid Yercaud's natural scenery."
                }
              ].map(item => (

                <div
                  key={item.title}
                  className="offers-highlight-card"
                >

                  <span
                    className="offers-highlight-icon"
                    aria-hidden="true"
                  >

                    {item.icon}

                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <a
                    href="#event-venues"
                    className="event-highlight-link"
                  >

                    Explore Venues →

                  </a>

                </div>

              ))}

            </div>

          </div>

        </section>

        {/* ALL EVENT VENUES */}

        <section
          id="event-venues"
          className="dining-collection-section event-venues-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER OUR EVENT SPACES

              </span>

              <h2>Our Exceptional Venues</h2>

              <div className="offers-section-divider" />

              <p>

                Find the perfect setting for
                your next event.

              </p>

            </div>

            <div className="premium-dining-grid">

              {venues.map(venue => (

                <VenueCard
                  key={venue.id}
                  venue={venue}
                  onEnquire={handleEnquire}
                />

              ))}

            </div>

          </div>

        </section>

        {/* VENUE CAPACITY COMPARISON */}

        <section className="event-capacity-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                PLAN YOUR PERFECT EVENT

              </span>

              <h2>Venue Capacity Overview</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="event-capacity-table-wrapper">

              <table className="event-capacity-table">

                <thead>

                  <tr>

                    <th scope="col">Venue</th>

                    <th scope="col">Area (Sq. Ft.)</th>

                    <th scope="col">Theatre Style</th>

                    <th scope="col">Round Table</th>

                  </tr>

                </thead>

                <tbody>

                  {venues.map(venue => (

                    <tr key={venue.id}>

                      <th scope="row">{venue.name}</th>

                      <td>

                        {venue.area.toLocaleString("en-IN")}

                      </td>

                      <td>{venue.theatre}</td>

                      <td>{venue.roundTable}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            <p className="event-capacity-notice">

              Seating capacities depend on the
              event layout and resort approval.
              Please confirm final arrangements
              with our event team.

            </p>

          </div>

        </section>

        {/* EVENT ENQUIRY FORM */}

        <EventEnquiry
          key={form.venue}
          form={form}
          setForm={setForm}
          enquiryRef={enquiryRef}
        />

        {/* FINAL CALL TO ACTION */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src="/images/events/boulevard/boulevard-02.jpg"
              alt="Outdoor celebration venue"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR OCCASION, OUR HOSPITALITY

              </span>

              <h2>

                Create Unforgettable Memories

              </h2>

              <p>

                Celebrate your next special occasion
                at DNC Shevaroys Resorts & Spa.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="#event-enquiry"
                  className="offers-hero-primary"
                >

                  Plan Your Event →

                </a>

                <a
                  href="/rooms"
                  className="offers-hero-secondary"
                >

                  Explore Accommodation

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

    </>

  );

}

export default Events;
