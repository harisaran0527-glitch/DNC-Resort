import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM FACILITIES PAGE
================================================== */

const imageRoot = "/images/facilities";

const heroImage = `${imageRoot}/hero.jpg`;

/* ==================================================
   ORIGINAL RESORT FACILITIES
================================================== */

const facilities = [

  {
    id: "swimming-pool",

    name: "Infinity Swimming Pool",

    category: "Leisure",

    icon: "pool",

    image: `${imageRoot}/swimming-pool.jpg`,

    label: "Opening Hours",

    detail: "9:00 AM – 6:00 PM",

    description:
      "Relax in the infinity swimming pool overlooking the greenery of Yercaud.",

    action: "Enquire Now",

    link: "/contact-us"
  },

  {
    id: "indoor-recreation",

    name: "Kids' Indoor Recreation Area",

    category: "Recreation",

    icon: "game",

    image: `${imageRoot}/indoor-play-area.jpg`,

    label: "Opening Hours",

    detail: "7:00 PM – 8:00 PM",

    description:
      "A colourful indoor recreation space for children to enjoy their leisure time.",

    action: "Enquire Now",

    link: "/contact-us"
  },

  {
    id: "outdoor-play-area",

    name: "Kids' Outdoor Play Area",

    category: "Recreation",

    icon: "play",

    image: `${imageRoot}/outdoor-play-area.jpg`,

    label: "Experience",

    detail: "Outdoor Recreation",

    description:
      "An outdoor children's play area featuring swings, slides and green surroundings.",

    action: "Enquire Now",

    link: "/contact-us"
  },

  {
    id: "car-parking",

    name: "120+ Cars Parking",

    category: "Convenience",

    icon: "car",

    image: `${imageRoot}/car-parking.jpg`,

    label: "Parking Capacity",

    detail: "120+ Cars",

    description:
      "Ample parking space for guests arriving at the resort by car.",

    action: "Get Directions",

    link: "/location"
  },

  {
    id: "restaurant",

    name: "Multi-cuisine Restaurant",

    category: "Dining",

    icon: "restaurant",

    image:
      "/images/dining/shevaroys-signature/shevaroys-signature-05.jpg",

    label: "Experience",

    detail: "Multi-cuisine Dining",

    description:
      "Discover a variety of dining experiences in the resort's welcoming restaurant.",

    action: "Explore Dining",

    link: "/dining"
  },

  {
    id: "restobar",

    name: "Restobar",

    category: "Dining",

    icon: "bar",

    image:
      "/images/dining/above-clouds/above-clouds-04.jpg",

    label: "Experience",

    detail: "Above Clouds",

    description:
      "Unwind with refreshments in the resort's thoughtfully designed restobar.",

    action: "Explore Restobar",

    link: "/dining/above-clouds"
  },

  {
    id: "event-lawn",

    name: "Lawn for Events",

    category: "Events",

    icon: "lawn",

    image:
      "/images/events/boulevard/boulevard-01.jpg",

    label: "Venue Type",

    detail: "Outdoor Events",

    description:
      "An open-air lawn surrounded by greenery for celebrations and special gatherings.",

    action: "Explore Events",

    link: "/meetings-events"
  },

  {
    id: "banquet-halls",

    name: "Banquet Halls",

    category: "Events",

    icon: "hall",

    image:
      "/images/events/lantana/lantana-02.jpg",

    label: "Venue Type",

    detail: "Indoor Events",

    description:
      "Indoor venues for meetings, functions and special occasions.",

    action: "Explore Venues",

    link: "/meetings-events"
  }

];

const categories = [
  "All Facilities",
  "Leisure",
  "Recreation",
  "Convenience",
  "Dining",
  "Events"
];

/* ==================================================
   REUSABLE FACILITY ICONS
================================================== */

function FacilityIcon({ type, size = 24 }) {

  const paths = {

    pool: (
      <>
        <path d="M3 16c3-3 3 3 6 0s3 3 6 0 3 3 6 0" />
        <path d="M3 21c3-3 3 3 6 0s3 3 6 0 3 3 6 0" />
        <path d="M8 13V5a2 2 0 014 0M16 13V5a2 2 0 014 0M8 8h8M8 12h8" />
      </>
    ),

    game: (
      <>
        <path d="M6 8h12c2 0 3 2 4 8 0 4-3 4-6 0H8c-3 4-6 4-6 0 1-6 2-8 4-8Z" />
        <path d="M7 10v5M4.5 12.5h5M16 11h.01M19 14h.01" />
      </>
    ),

    play: (
      <>
        <path d="M3 21 8 3h8l5 18M6 9h12M9 9v8M15 9v8M8 17h8" />
      </>
    ),

    car: (
      <>
        <path d="m5 11 2-6h10l2 6M3 17v3M21 17v3" />
        <rect x="3" y="11" width="18" height="7" rx="2" />
        <path d="M7 14h.01M17 14h.01" />
      </>
    ),

    restaurant: (
      <>
        <path d="M4 3v7a3 3 0 006 0V3M7 3v18" />
        <path d="M20 3v18M20 3c-5 2-5 10 0 10" />
      </>
    ),

    bar: (
      <>
        <path d="M4 3h16l-8 10Z" />
        <path d="M12 13v8M7 21h10M8 7h8" />
      </>
    ),

    lawn: (
      <>
        <path d="M20 4C9 3 4 8 5 15c7 4 15-1 15-11Z" />
        <path d="M4 21 15 10" />
      </>
    ),

    hall: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="1" />
        <path d="M8 9h2M14 9h2M8 13h2M14 13h2M10 21v-4h4v4" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    expand: (
      <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
    )

  };

  return (

    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {paths[type] || paths.lawn}

    </svg>

  );

}

/* ==================================================
   CINEMATIC FACILITIES HERO
================================================== */

function FacilitiesHero() {

  const [loaded, setLoaded] = useState(false);

  return (

    <section className="offers-hero facilities-hero">

      <img
        src={heroImage}
        alt="Infinity swimming pool at DNC Shevaroys Resorts and Spa"
        className={`offers-hero-image ${
          loaded ? "hero-loaded" : ""
        }`}
        onLoad={() => setLoaded(true)}
        fetchPriority="high"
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

            Facilities

          </span>

        </nav>

        <span className="offers-hero-eyebrow">

          COMFORT • LEISURE • CONVENIENCE

        </span>

        <h1>Resort Facilities</h1>

        <div className="offers-hero-divider" />

        <p>

          Thoughtful Touches that Do All the Talking

        </p>

        <div className="offers-hero-actions">

          <a
            href="#facility-collection"
            className="offers-hero-primary"
          >

            Explore Facilities ↓

          </a>

          <a
            href="/#booking"
            className="offers-hero-secondary"
          >

            Book Your Stay →

          </a>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   FACILITY HIGHLIGHT CARDS
================================================== */

function FacilityHighlights({ onSelect }) {

  const highlights = [

    {
      icon: "pool",
      title: "Infinity Pool",
      detail: "9:00 AM – 6:00 PM",
      category: "Leisure"
    },

    {
      icon: "game",
      title: "Kids' Recreation",
      detail: "Indoor & Outdoor",
      category: "Recreation"
    },

    {
      icon: "car",
      title: "Ample Parking",
      detail: "120+ Cars",
      category: "Convenience"
    },

    {
      icon: "restaurant",
      title: "Resort Dining",
      detail: "Restaurant & Restobar",
      category: "Dining"
    }

  ];

  return (

    <section className="facility-highlights-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            DESIGNED AROUND YOUR STAY

          </span>

          <h2>Experience Exceptional Comfort</h2>

          <div className="offers-section-divider" />

          <p>

            Enjoy a comfortable stay with leisure
            facilities, recreation areas, dining,
            event venues and ample parking.

          </p>

        </div>

        <div className="facility-highlights-grid">

          {highlights.map(item => (

            <button
              key={item.title}
              type="button"
              className="facility-highlight-card"
              onClick={() => onSelect(item.category)}
            >

              <div className="facility-highlight-icon">

                <FacilityIcon
                  type={item.icon}
                  size={32}
                />

              </div>

              <h3>{item.title}</h3>

              <p>{item.detail}</p>

              <span>Explore →</span>

            </button>

          ))}

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   PREMIUM FACILITY CARD
================================================== */

function FacilityCard({ facility, onPreview }) {

  return (

    <article className="premium-activity-card premium-facility-card">

      <div className="activity-card-image facility-card-image">

        <img
          src={facility.image}
          alt={facility.name}
          loading="lazy"
          decoding="async"
        />

        <div className="activity-image-overlay" />

        <span className="activity-card-category">

          {facility.category}

        </span>

        <button
          type="button"
          className="dining-fullscreen-button"
          onClick={() => onPreview(facility)}
          aria-label={`View ${facility.name} photo`}
        >

          <FacilityIcon type="expand" />

        </button>

      </div>

      <div className="activity-card-content facility-card-content">

        <div className="facility-card-heading">

          <div className="facility-card-icon">

            <FacilityIcon
              type={facility.icon}
              size={24}
            />

          </div>

          <span className="section-eyebrow">

            {facility.category}

          </span>

        </div>

        <h3>{facility.name}</h3>

        <div className="dining-divider" />

        <p className="activity-description">

          {facility.description}

        </p>

        <div className="activity-timing facility-information">

          <FacilityIcon
            type={
              facility.label === "Opening Hours"
                ? "clock"
                : facility.icon
            }
          />

          <div>

            <span>

              {facility.label.toUpperCase()}

            </span>

            <strong>{facility.detail}</strong>

          </div>

        </div>

        <div className="activity-card-actions">

          <a
            href={facility.link}
            className="premium-offer-action-button"
          >

            {facility.action} →

          </a>

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   FULLSCREEN FACILITY PHOTO GALLERY
================================================== */

function FacilityGallery({
  selected,
  onSelect,
  onClose
}) {

  const dialogRef = useRef(null);

  const touchStart = useRef(null);

  const isOpen = Boolean(selected);

  const index = facilities.findIndex(
    item => item.id === selected?.id
  );

  function previousImage() {

    onSelect(
      facilities[
        (index - 1 + facilities.length) %
        facilities.length
      ]
    );

  }

  function nextImage() {

    onSelect(
      facilities[
        (index + 1) % facilities.length
      ]
    );

  }

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {

      dialog.showModal();

    }

    if (!isOpen && dialog.open) {

      dialog.close();

    }

  }, [isOpen]);

  useEffect(() => {

    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {

      document.body.style.overflow =
        previousOverflow;

    };

  }, [isOpen]);

  function handleKeyDown(event) {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      previousImage();

    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      nextImage();

    }

  }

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

  return (

    <dialog
      ref={dialogRef}
      className="dining-gallery-modal facility-gallery-modal"
      aria-label="Resort facilities photo gallery"
      onKeyDown={handleKeyDown}
      onCancel={onClose}
      onClose={onClose}
      onClick={event => {

        if (event.target === event.currentTarget) {

          onClose();

        }

      }}
    >

      {selected && (

        <div className="dining-modal-window">

          <div className="dining-modal-header">

            <div>

              <span>DNC SHEVAROYS FACILITIES</span>

              <h2>{selected.name}</h2>

            </div>

            <button
              type="button"
              className="dining-modal-close"
              aria-label="Close gallery"
              onClick={onClose}
              autoFocus
            >

              ×

            </button>

          </div>

          <div
            className="dining-modal-image"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            <img
              src={selected.image}
              alt={selected.name}
            />

            <button
              type="button"
              className="dining-slider-arrow dining-prev"
              onClick={previousImage}
              aria-label="Previous facility photo"
            >

              ‹

            </button>

            <button
              type="button"
              className="dining-slider-arrow dining-next"
              onClick={nextImage}
              aria-label="Next facility photo"
            >

              ›

            </button>

            <span className="dining-image-counter">

              {index + 1} / {facilities.length}

            </span>

          </div>

          <div className="dining-modal-thumbnails">

            {facilities.map(facility => (

              <button
                key={facility.id}
                type="button"
                className={`dining-thumbnail ${
                  facility.id === selected.id
                    ? "active"
                    : ""
                }`}
                onClick={() => onSelect(facility)}
                aria-label={`View ${facility.name}`}
                aria-pressed={
                  selected.id === facility.id
                }
              >

                <img
                  src={facility.image}
                  alt={facility.name}
                  loading="lazy"
                />

              </button>

            ))}

          </div>

        </div>

      )}

    </dialog>

  );

}

/* ==================================================
   SWIMMING POOL FEATURE SECTION
================================================== */

function SwimmingPoolFeature() {

  return (

    <section className="facility-pool-section">

      <div className="offers-container">

        <div className="spa-facilities-layout">

          <div className="spa-facilities-image">

            <img
              src={heroImage}
              alt="Infinity swimming pool overlooking Yercaud greenery"
              loading="lazy"
              decoding="async"
            />

          </div>

          <div className="spa-facilities-content">

            <span className="section-eyebrow">

              RELAX WITH A VIEW

            </span>

            <h2>Infinity Pool Experience</h2>

            <div className="dining-divider" />

            <p className="dining-description">

              Enjoy a refreshing swim surrounded
              by the beautiful greenery of Yercaud.
              The resort describes its infinity pool
              as the largest in Yercaud.

            </p>

            <p className="dining-description">

              Take time to relax and enjoy the
              natural surroundings during your stay.

            </p>

            <div className="spa-hours-card">

              <div className="spa-hours-icon">

                <FacilityIcon
                  type="clock"
                  size={30}
                />

              </div>

              <div>

                <span>SWIMMING POOL HOURS</span>

                <strong>

                  9:00 AM – 6:00 PM

                </strong>

              </div>

            </div>

            <div className="dining-card-actions">

              <a
                href="/#booking"
                className="premium-offer-action-button"
              >

                Book Your Stay →

              </a>

              <a
                href="/contact-us"
                className="premium-offer-details-button"
              >

                Contact Us

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   DINING AND EVENTS NAVIGATION
================================================== */

function ExploreMore() {

  const experiences = [

    {
      title: "Dining Experiences",

      label: "DISCOVER EXCEPTIONAL FLAVOURS",

      image:
        "/images/dining/shevaroys-signature/shevaroys-signature-05.jpg",

      link: "/dining",

      action: "Explore Dining"
    },

    {
      title: "Meetings & Events",

      label: "CELEBRATE SPECIAL MOMENTS",

      image:
        "/images/events/boulevard/boulevard-01.jpg",

      link: "/meetings-events",

      action: "Explore Venues"
    }

  ];

  return (

    <section className="activity-offers-section facility-explore-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            MORE TO DISCOVER

          </span>

          <h2>Beyond Your Stay</h2>

          <div className="offers-section-divider" />

        </div>

        <div className="activity-offers-grid">

          {experiences.map(item => (

            <article
              key={item.title}
              className="activity-offer-card"
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />

              <div className="activity-offer-overlay" />

              <div className="activity-offer-content">

                <span>{item.label}</span>

                <h3>{item.title}</h3>

                <a
                  href={item.link}
                  className="offers-hero-primary"
                >

                  {item.action} →

                </a>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   FACILITY CONTACT SECTION
================================================== */

function FacilitiesContact() {

  return (

    <section className="offers-contact-section">

      <div className="offers-container">

        <div className="offers-contact-card">

          <div className="offers-contact-content">

            <span className="section-eyebrow">

              HERE TO HELP YOU

            </span>

            <h2>Have a Question About Our Facilities?</h2>

            <p>

              Contact our resort team for information
              about facilities, operating hours
              and availability.

            </p>

          </div>

          <div className="offers-contact-actions">

            <a
              href="tel:+919944999599"
              className="offers-contact-button"
            >

              Call Us

            </a>

            <a
              href="mailto:reservations@hotelshevaroys.com"
              className="offers-contact-secondary"
            >

              Email Us

            </a>

            <a
              href="/contact-us"
              className="offers-contact-secondary"
            >

              Contact Us →

            </a>

          </div>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   MAIN FACILITIES PAGE
================================================== */

function Facilities() {

  const [category, setCategory] =
    useState("All Facilities");

  const [selectedPhoto, setSelectedPhoto] =
    useState(null);

  const collectionRef = useRef(null);

  useEffect(() => {

    document.title =
      "Resort Facilities | DNC Shevaroys Resorts & Spa";

  }, []);

  const filteredFacilities = facilities.filter(
    facility =>

      category === "All Facilities" ||
      facility.category === category

  );

  function selectCategory(value) {

    setCategory(value);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    collectionRef.current?.scrollIntoView({

      behavior: reduceMotion
        ? "auto"
        : "smooth",

      block: "start"

    });

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-facilities-page">

        {/* HERO SECTION */}

        <FacilitiesHero />

        {/* FACILITY HIGHLIGHTS */}

        <FacilityHighlights
          onSelect={selectCategory}
        />

        {/* FEATURED SWIMMING POOL */}

        <SwimmingPoolFeature />

        {/* ALL FACILITY CARDS */}

        <section
          id="facility-collection"
          ref={collectionRef}
          className="activity-collection-section facility-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                EVERYTHING YOU NEED

              </span>

              <h2>Explore Our Facilities</h2>

              <div className="offers-section-divider" />

              <p>

                Discover the thoughtful facilities
                available throughout the resort.

              </p>

            </div>

            {/* CATEGORY FILTER */}

            <div className="activity-filter-panel facility-filter-panel">

              <div className="activity-filter-group">

                <span className="activity-filter-label">

                  Category

                </span>

                <div className="activity-filter-buttons">

                  {categories.map(item => (

                    <button
                      key={item}
                      type="button"
                      className={`activity-filter-button ${
                        item === category
                          ? "active"
                          : ""
                      }`}
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                    >

                      {item}

                    </button>

                  ))}

                </div>

              </div>

            </div>

            {/* FACILITY COUNT */}

            <div className="activity-results-bar">

              <p aria-live="polite">

                Showing {filteredFacilities.length}
                {" "}of {facilities.length} facilities

              </p>

              {category !== "All Facilities" && (

                <button
                  type="button"
                  className="activity-reset-button"
                  onClick={() =>
                    setCategory("All Facilities")
                  }
                >

                  Clear Filters

                </button>

              )}

            </div>

            {/* FACILITIES GRID */}

            <div className="premium-activities-grid premium-facilities-grid">

              {filteredFacilities.map(facility => (

                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  onPreview={setSelectedPhoto}
                />

              ))}

            </div>

            <p className="activity-availability-notice">

              Facility operating hours and
              availability may be subject to change.
              Please contact the resort for
              current information.

            </p>

          </div>

        </section>

        {/* DINING AND EVENT LINKS */}

        <ExploreMore />

        {/* CONTACT SECTION */}

        <FacilitiesContact />

        {/* FINAL BOOKING CALL TO ACTION */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={heroImage}
              alt="DNC Shevaroys resort swimming pool"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR PERFECT GETAWAY

              </span>

              <h2>Enjoy a Comfortable Stay</h2>

              <p>

                Experience comfort, recreation
                and memorable moments at
                DNC Shevaroys Resorts & Spa.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="/#booking"
                  className="offers-hero-primary"
                >

                  Book Your Stay →

                </a>

                <a
                  href="/rooms"
                  className="offers-hero-secondary"
                >

                  Explore Rooms

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FULLSCREEN FACILITY GALLERY */}

      <FacilityGallery
        selected={selectedPhoto}
        onSelect={setSelectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />

    </>

  );

}

export default Facilities;
