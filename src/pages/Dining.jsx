import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM DINING EXPERIENCE
================================================== */

/* ORIGINAL GALLERY IMAGE PATHS */

function createGallery(id, count) {

  return Array.from(
    { length: count },
    (_, index) => {

      const number =
        String(index + 1).padStart(2, "0");

      return `/images/dining/${id}/${id}-${number}.jpg`;

    }
  );

}

/* ==================================================
   RESTAURANT DATA
================================================== */

const restaurants = [

  {
    id: "shevaroys-signature",

    name: "Shevaroys Signature",

    category: "Multi-Cuisine Restaurant",

    subtitle: "Global Flavours in the Hills",

    timing: "7:30 AM – 10:30 PM",

    breakfast: "7:30 AM – 10:30 AM",

    capacity: "150 Guests",

    gallery: createGallery(
      "shevaroys-signature",
      7
    ),

    description:
      "Experience international flavours in a peaceful hillside restaurant. Indoor and outdoor seating make Shevaroys Signature suitable for relaxed meals, romantic dinners and corporate gatherings. The restaurant accommodates up to 150 diners and serves both buffet and à la carte meals.",

    features: [
      "Multi-Cuisine Dining",
      "Buffet Dining",
      "À La Carte Menu",
      "Indoor & Outdoor Seating",
      "Candlelight Dining",
      "Corporate Gatherings",
      "Breakfast Buffet"
    ],

    menuAvailable: true

  },

  {
    id: "above-clouds",

    name: "Above Clouds",

    category: "Multi-Cuisine Restobar",

    subtitle: "Relax Above the Hills",

    timing: "11:00 AM – 11:00 PM",

    capacity: "85 Guests",

    gallery: createGallery(
      "above-clouds",
      10
    ),

    description:
      "Above Clouds combines scenic hilltop views with international cuisine and a relaxed social atmosphere. The restobar offers indoor seating and an open-air ambience for casual gatherings and celebrations, with buffet and à la carte dining options.",

    features: [
      "Multi-Cuisine Menu",
      "Panoramic Hilltop Views",
      "Buffet Dining",
      "À La Carte Menu",
      "Indoor Seating",
      "Open-Air Ambience",
      "Social Gatherings"
    ],

    menuAvailable: true

  },

  {
    id: "silver-oak",

    name: "Silver Oak",

    category: "Pure Vegetarian Restaurant",

    subtitle: "Vegetarian Dining, Naturally",

    timing: "12:00 PM – 10:30 PM",

    gallery: createGallery(
      "silver-oak",
      6
    ),

    description:
      "Silver Oak offers a varied vegetarian menu in a comfortable and welcoming setting. Its generous seating makes it suitable for family meals, smaller gatherings and groups. Convenient parking complements the relaxed lunch and dinner experience.",

    features: [
      "Pure Vegetarian Cuisine",
      "Spacious Seating",
      "Family Dining",
      "Group Dining",
      "Ample Parking",
      "Lunch & Dinner"
    ],

    menuAvailable: false

  }

];

/* ==================================================
   PREMIUM RESTAURANT PHOTO GALLERY
================================================== */

function DiningGallery({ restaurant }) {

  const images = restaurant.gallery;

  const [currentImage, setCurrentImage] =
    useState(0);

  const [paused, setPaused] =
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

    const update = () =>
      setReduceMotion(media.matches);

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

  /* AUTOMATIC IMAGE SLIDER */

  useEffect(() => {

    if (
      paused ||
      !playing ||
      !visible ||
      fullscreen ||
      reduceMotion ||
      images.length <= 1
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
    paused,
    playing,
    visible,
    fullscreen,
    reduceMotion,
    images.length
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

  /* FULLSCREEN DIALOG */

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

  /* FULLSCREEN KEYBOARD CONTROLS */

  useEffect(() => {

    if (!fullscreen) return;

    const oldOverflow =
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
        oldOverflow;

    };

  }, [fullscreen, images.length]);

  /* MOBILE SWIPE */

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].clientX;

  }

  function handleTouchEnd(event) {

    if (touchStart.current === null) return;

    const end =
      event.changedTouches[0].clientX;

    const distance =
      touchStart.current - end;

    if (distance > 50) nextImage();

    if (distance < -50) previousImage();

    touchStart.current = null;

  }

  return (

    <>

      <div
        ref={galleryRef}
        className="dining-gallery"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={event => {

          if (!event.currentTarget.contains(
            event.relatedTarget
          )) {

            setPaused(false);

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
                  alt={`${restaurant.name} – View ${index + 1}`}
                  loading={
                    index === 0 ? "eager" : "lazy"
                  }
                  decoding="async"
                  draggable="false"
                />

              </div>

            ))}

          </div>

          <div className="dining-image-overlay" />

          <span className="dining-gallery-label">

            {restaurant.category}

          </span>

          <span className="dining-image-counter">

            {currentImage + 1} / {images.length}

          </span>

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

        {/* GALLERY CONTROLS */}

        <div className="dining-gallery-controls">

          <button
            type="button"
            className="dining-autoplay"
            disabled={reduceMotion}
            onClick={() =>
              setPlaying(previous => !previous)
            }
            aria-label={
              playing
                ? "Pause slideshow"
                : "Play slideshow"
            }
          >

            {reduceMotion
              ? "Manual Gallery"
              : playing
                ? "Ⅱ Auto Gallery"
                : "▶ Play Gallery"}

          </button>

          <div className="dining-gallery-dots">

            {images.map((image, index) => (

              <button
                type="button"
                key={image}
                className={`dining-gallery-dot ${
                  index === currentImage
                    ? "active"
                    : ""
                }`}
                aria-label={`View photo ${index + 1}`}
                aria-pressed={index === currentImage}
                onClick={() =>
                  setCurrentImage(index)
                }
              />

            ))}

          </div>

          <span className="dining-photo-count">

            {images.length} Photos

          </span>

        </div>

      </div>

      {/* FULLSCREEN PHOTO GALLERY */}

      <dialog
        ref={dialogRef}
        className="dining-gallery-modal"
        aria-label={`${restaurant.name} fullscreen gallery`}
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

              <h2>{restaurant.name}</h2>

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
                alt={`${restaurant.name} – View ${currentImage + 1}`}
              />

            )}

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

          </div>

          {fullscreen && (

            <div className="dining-modal-thumbnails">

              {images.map((image, index) => (

                <button
                  type="button"
                  key={image}
                  className={`dining-thumbnail ${
                    index === currentImage
                      ? "active"
                      : ""
                  }`}
                  aria-label={`Select photo ${index + 1}`}
                  aria-pressed={index === currentImage}
                  onClick={() =>
                    setCurrentImage(index)
                  }
                >

                  <img
                    src={image}
                    alt={`${restaurant.name} photo ${index + 1}`}
                    loading="lazy"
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
   PREMIUM DINING HERO
================================================== */

function DiningHero({ restaurant }) {

  const [loaded, setLoaded] =
    useState(false);

  return (

    <section className="offers-hero dining-hero">

      <img
        src={
          restaurant
            ? restaurant.gallery[0]
            : restaurants[2].gallery[0]
        }
        alt={
          restaurant
            ? restaurant.name
            : "Dining at DNC Shevaroys"
        }
        className={`offers-hero-image ${
          loaded ? "hero-loaded" : ""
        }`}
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
      />

      <div className="offers-hero-overlay" />

      <div className="offers-hero-content">

        <nav
          className="offers-breadcrumb"
          aria-label="Breadcrumb"
        >

          <a href="/">Home</a>

          <span aria-hidden="true">/</span>

          {restaurant ? (

            <>

              <a href="/dining">Dining</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">

                {restaurant.name}

              </span>

            </>

          ) : (

            <span aria-current="page">
              Dining
            </span>

          )}

        </nav>

        <span className="offers-hero-eyebrow">

          {restaurant
            ? restaurant.category
            : "EXCEPTIONAL CULINARY EXPERIENCES"}

        </span>

        <h1>

          {restaurant
            ? restaurant.name
            : "Dining at DNC Shevaroys"}

        </h1>

        <div className="offers-hero-divider" />

        <p>

          {restaurant
            ? restaurant.subtitle
            : "Discover distinctive flavours and memorable dining experiences in the hills of Yercaud."}

        </p>

        <div className="offers-hero-actions">

          <a
            href={
              restaurant
                ? "#restaurant-details"
                : "#dining-collection"
            }
            className="offers-hero-primary"
          >

            Explore Dining ↓

          </a>

          <a
            href="/contact-us"
            className="offers-hero-secondary"
          >

            Contact Us →

          </a>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   RESTAURANT CARD
================================================== */

function RestaurantCard({ restaurant }) {

  return (

    <article className="premium-dining-card">

      <DiningGallery restaurant={restaurant} />

      <div className="premium-dining-content">

        <span className="section-eyebrow">

          {restaurant.category}

        </span>

        <h2>{restaurant.name}</h2>

        <p className="dining-subtitle">

          {restaurant.subtitle}

        </p>

        <div className="dining-divider" />

        <p className="dining-description">

          {restaurant.description}

        </p>

        <div className="dining-information-grid">

          <div className="dining-information-card">

            <span>Restaurant Timing</span>

            <strong>

              {restaurant.timing}

            </strong>

          </div>

          {restaurant.capacity && (

            <div className="dining-information-card">

              <span>Seating Capacity</span>

              <strong>

                {restaurant.capacity}

              </strong>

            </div>

          )}

          {restaurant.breakfast && (

            <div className="dining-information-card">

              <span>Breakfast Buffet</span>

              <strong>

                {restaurant.breakfast}

              </strong>

            </div>

          )}

        </div>

        <div className="dining-card-actions">

          <a
            href={`/dining/${restaurant.id}`}
            className="premium-offer-details-button"
          >

            Explore Restaurant →

          </a>

          <a
            href="/contact-us"
            className="premium-offer-action-button"
          >

            Contact Us

          </a>

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   DINING LISTING PAGE
================================================== */

function DiningListing() {

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-dining-page">

        <DiningHero />

        <section
          id="dining-collection"
          className="dining-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DNC SHEVAROYS COLLECTION

              </span>

              <h2>Our Dining Experiences</h2>

              <div className="offers-section-divider" />

              <p>

                Explore our three distinctive
                dining venues, each offering
                its own atmosphere and cuisine.

              </p>

            </div>

            <div className="premium-dining-grid">

              {restaurants.map(restaurant => (

                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />

              ))}

            </div>

          </div>

        </section>

        <DiningContact />

      </main>

    </>

  );

}

/* ==================================================
   INDIVIDUAL RESTAURANT DETAILS
================================================== */

function RestaurantDetails({ restaurantId }) {

  const restaurant = restaurants.find(
    item => item.id === restaurantId
  );

  useEffect(() => {

    document.title = restaurant
      ? `${restaurant.name} | DNC Shevaroys Resorts & Spa`
      : "Restaurant Not Found | DNC Shevaroys";

  }, [restaurant]);

  if (!restaurant) {

    return (

      <>

        <Navbar />

        <main className="room-not-found">

          <h1>Restaurant Not Found</h1>

          <p>

            The requested restaurant
            could not be found.

          </p>

          <a
            href="/dining"
            className="luxury-book-button"
          >

            View All Restaurants

          </a>

        </main>

      </>

    );

  }

  const relatedRestaurants =
    restaurants.filter(
      item => item.id !== restaurant.id
    );

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-dining-page">

        <DiningHero restaurant={restaurant} />

        <section
          id="restaurant-details"
          className="dining-details-section"
        >

          <div className="offers-container">

            <div className="dining-details-layout">

              <div className="dining-details-content">

                <span className="section-eyebrow">

                  {restaurant.category}

                </span>

                <h2>About {restaurant.name}</h2>

                <div className="dining-divider" />

                <p className="dining-description">

                  {restaurant.description}

                </p>

                <DiningGallery
                  key={restaurant.id}
                  restaurant={restaurant}
                />

                <h2>Dining Highlights</h2>

                <div className="dining-divider" />

                <div className="dining-features-grid">

                  {restaurant.features.map(feature => (

                    <div
                      key={feature}
                      className="dining-feature-card"
                    >

                      <span aria-hidden="true">✓</span>

                      {feature}

                    </div>

                  ))}

                </div>

              </div>

              {/* STICKY RESTAURANT INFORMATION */}

              <aside className="dining-details-sidebar">

                <div className="offer-details-summary">

                  <span className="section-eyebrow">

                    RESTAURANT INFORMATION

                  </span>

                  <h2>{restaurant.name}</h2>

                  <div className="offer-summary-row">

                    <span>Cuisine</span>

                    <strong>

                      {restaurant.category}

                    </strong>

                  </div>

                  <div className="offer-summary-row">

                    <span>Opening Hours</span>

                    <strong>

                      {restaurant.timing}

                    </strong>

                  </div>

                  {restaurant.capacity && (

                    <div className="offer-summary-row">

                      <span>Capacity</span>

                      <strong>

                        {restaurant.capacity}

                      </strong>

                    </div>

                  )}

                  {restaurant.breakfast && (

                    <div className="offer-summary-row">

                      <span>Breakfast Buffet</span>

                      <strong>

                        {restaurant.breakfast}

                      </strong>

                    </div>

                  )}

                  <a
                    href="/contact-us"
                    className="premium-offer-action-button offer-summary-book"
                  >

                    Contact Us →

                  </a>

                  {restaurant.menuAvailable && (

                    <a
                      href="/contact-us"
                      className="premium-offer-details-button offer-summary-book"
                    >

                      View Menu / Enquire

                    </a>

                  )}

                  <a
                    href="tel:+919944999599"
                    className="premium-offer-details-button offer-summary-book"
                  >

                    Call Restaurant

                  </a>

                  <a
                    href="mailto:reservations@hotelshevaroys.com"
                    className="offer-summary-email"
                  >

                    Email Us

                  </a>

                  <p className="offer-summary-notice">

                    Contact the resort to confirm
                    current dining timings, menu
                    and table availability.

                  </p>

                </div>

              </aside>

            </div>

          </div>

        </section>

        <section className="dining-collection-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER MORE

              </span>

              <h2>Other Dining Experiences</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="premium-dining-grid">

              {relatedRestaurants.map(item => (

                <RestaurantCard
                  key={item.id}
                  restaurant={item}
                />

              ))}

            </div>

            <div className="offer-details-back">

              <a
                href="/dining"
                className="premium-offer-details-button"
              >

                ← View All Restaurants

              </a>

            </div>

          </div>

        </section>

        <DiningContact />

      </main>

    </>

  );

}

/* ==================================================
   DINING CONTACT SECTION
================================================== */

function DiningContact() {

  return (

    <section className="offers-contact-section">

      <div className="offers-container">

        <div className="offers-contact-card">

          <div className="offers-contact-content">

            <span className="section-eyebrow">

              WE ARE HERE TO HELP

            </span>

            <h2>Plan Your Dining Experience</h2>

            <p>

              Contact our resort team for
              restaurant enquiries, menus,
              group dining and special occasions.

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
   DINING PAGE ROUTER
================================================== */

function Dining({ restaurantId }) {

  if (restaurantId) {

    return (

      <RestaurantDetails
        key={restaurantId}
        restaurantId={restaurantId}
      />

    );

  }

  return <DiningListing />;

}

export default Dining;
