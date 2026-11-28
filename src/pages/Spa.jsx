import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM PRANA SPA PAGE
================================================== */

const spaImages = [
  "/images/spa/spa-01.jpg",
  "/images/spa/spa-02.jpg",
  "/images/spa/spa-03.jpg"
];

const spaImageDescriptions = [
  "Prana Spa treatment room",
  "Prana Spa amenities and towels",
  "Prana Spa treatment table"
];

/* ==================================================
   SPA WELLNESS SERVICES
================================================== */

const services = [

  {
    id: "western-therapies",

    title: "Western Spa Therapies",

    icon: "western",

    description:
      "Relax and unwind with Western spa therapies designed to provide a soothing wellness experience."

  },

  {
    id: "ayurvedic-therapies",

    title: "Ayurvedic Therapies",

    icon: "leaf",

    description:
      "Discover traditional Ayurvedic wellness rituals in a calm and comfortable setting."

  },

  {
    id: "body-scrubs",

    title: "Body Scrubs",

    icon: "sparkles",

    description:
      "Enjoy refreshing body scrub treatments as part of your relaxing spa experience."

  },

  {
    id: "steam-therapies",

    title: "Steam Therapies",

    icon: "steam",

    description:
      "Take time to relax with revitalising steam therapies in a tranquil environment."

  }

];

/* ==================================================
   REUSABLE WELLNESS ICONS
================================================== */

function WellnessIcon({ type }) {

  const paths = {

    western: (
      <>
        <path d="M12 21C8 18 4 14 4 9a4 4 0 018-1 4 4 0 018 1c0 5-4 9-8 12Z" />
        <path d="M8 13h8M12 9v8" />
      </>
    ),

    leaf: (
      <>
        <path d="M20 4C9 3 4 8 5 15c7 4 15-1 15-11Z" />
        <path d="M4 21 15 10" />
        <path d="M9 16v-5M14 11h5" />
      </>
    ),

    sparkles: (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
        <path d="M19 3v4M17 5h4M5 17v4M3 19h4" />
      </>
    ),

    steam: (
      <>
        <path d="M5 20h14M4 16h16" />
        <path d="M8 12c-5-5 5-5 0-10" />
        <path d="M16 12c-5-5 5-5 0-10" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    people: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-3a6 6 0 0112 0v3" />
        <path d="M17 4a3 3 0 010 6M18 14a5 5 0 013 5v2" />
      </>
    ),

    comfort: (
      <>
        <path d="M3 17h18M5 17v4M19 17v4" />
        <path d="M5 17v-5a2 2 0 012-2h10a2 2 0 012 2v5" />
        <path d="M8 10V7a4 4 0 018 0v3" />
      </>
    )

  };

  return (

    <svg
      viewBox="0 0 24 24"
      width="32"
      height="32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {paths[type] || paths.leaf}

    </svg>

  );

}

/* ==================================================
   SPA IMAGE GALLERY
================================================== */

function SpaGallery() {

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
      { threshold: 0.25 }
    );

    observer.observe(galleryRef.current);

    return () => observer.disconnect();

  }, []);

  /* AUTOMATIC 4-SECOND IMAGE SLIDER */

  useEffect(() => {

    if (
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
          (previous + 1) % spaImages.length
        );

      }

    }, 4000);

    return () => window.clearInterval(timer);

  }, [
    hovered,
    focused,
    playing,
    visible,
    fullscreen,
    reduceMotion
  ]);

  function previousImage() {

    setCurrentImage(previous =>
      (previous - 1 + spaImages.length) %
      spaImages.length
    );

  }

  function nextImage() {

    setCurrentImage(previous =>
      (previous + 1) % spaImages.length
    );

  }

  /* MOBILE TOUCH SWIPE */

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

  /* FULLSCREEN KEYBOARD NAVIGATION */

  useEffect(() => {

    if (!fullscreen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {

      if (event.key === "ArrowRight") {

        setCurrentImage(previous =>
          (previous + 1) % spaImages.length
        );

      }

      if (event.key === "ArrowLeft") {

        setCurrentImage(previous =>
          (previous - 1 + spaImages.length) %
          spaImages.length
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

  }, [fullscreen]);

  return (

    <>

      <div
        ref={galleryRef}
        className="dining-gallery spa-gallery"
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

            {spaImages.map((image, index) => (

              <div
                className="dining-slide"
                key={image}
              >

                <img
                  src={image}
                  alt={spaImageDescriptions[index]}
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                />

              </div>

            ))}

          </div>

          <div className="dining-image-overlay" />

          <span className="dining-gallery-label">

            PRANA SPA EXPERIENCE

          </span>

          <span className="dining-image-counter">

            {currentImage + 1} / {spaImages.length}

          </span>

          <button
            type="button"
            className="dining-slider-arrow dining-prev"
            aria-label="Previous spa photo"
            onClick={previousImage}
          >

            ‹

          </button>

          <button
            type="button"
            className="dining-slider-arrow dining-next"
            aria-label="Next spa photo"
            onClick={nextImage}
          >

            ›

          </button>

          <button
            ref={fullscreenButtonRef}
            type="button"
            className="dining-fullscreen-button"
            aria-label="Open fullscreen spa gallery"
            onClick={() => setFullscreen(true)}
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

          <div className="dining-gallery-dots">

            {spaImages.map((image, index) => (

              <button
                key={image}
                type="button"
                className={`dining-gallery-dot ${
                  index === currentImage
                    ? "active"
                    : ""
                }`}
                aria-label={`View spa photo ${index + 1}`}
                aria-pressed={index === currentImage}
                onClick={() =>
                  setCurrentImage(index)
                }
              />

            ))}

          </div>

          <span className="dining-photo-count">

            {spaImages.length} Photos

          </span>

        </div>

      </div>

      {/* FULLSCREEN SPA GALLERY */}

      <dialog
        ref={dialogRef}
        className="dining-gallery-modal"
        aria-label="Prana Spa fullscreen gallery"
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

              <h2>Prana Spa</h2>

            </div>

            <button
              type="button"
              className="dining-modal-close"
              aria-label="Close gallery"
              onClick={() => setFullscreen(false)}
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
                src={spaImages[currentImage]}
                alt={spaImageDescriptions[currentImage]}
              />

            )}

            <button
              type="button"
              className="dining-slider-arrow dining-prev"
              aria-label="Previous photo"
              onClick={previousImage}
            >

              ‹

            </button>

            <button
              type="button"
              className="dining-slider-arrow dining-next"
              aria-label="Next photo"
              onClick={nextImage}
            >

              ›

            </button>

          </div>

          {fullscreen && (

            <div className="dining-modal-thumbnails">

              {spaImages.map((image, index) => (

                <button
                  key={image}
                  type="button"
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
                    alt={spaImageDescriptions[index]}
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
   WELLNESS SERVICE CARD
================================================== */

function WellnessCard({ service }) {

  return (

    <article className="spa-service-card">

      <div className="spa-service-icon">

        <WellnessIcon type={service.icon} />

      </div>

      <span className="spa-service-label">

        PRANA WELLNESS

      </span>

      <h3>{service.title}</h3>

      <div className="spa-small-divider" />

      <p>{service.description}</p>

      <a
        href="/contact-us"
        className="spa-service-link"
      >

        Enquire Now →

      </a>

    </article>

  );

}

/* ==================================================
   MAIN SPA PAGE
================================================== */

function Spa() {

  const [heroLoaded, setHeroLoaded] =
    useState(false);

  useEffect(() => {

    document.title =
      "Prana Spa | DNC Shevaroys Resorts & Spa";

  }, []);

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-spa-page">

        {/* ==================================================
            CINEMATIC SPA HERO
        ================================================== */}

        <section className="offers-hero spa-hero">

          <img
            src={spaImages[0]}
            alt={spaImageDescriptions[0]}
            fetchPriority="high"
            className={`offers-hero-image ${
              heroLoaded ? "hero-loaded" : ""
            }`}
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

              <span aria-current="page">Spa</span>

            </nav>

            <span className="offers-hero-eyebrow">

              RELAX • RESTORE • REJUVENATE

            </span>

            <h1>Prana Spa</h1>

            <div className="offers-hero-divider" />

            <p>Wellness with a Wink of Magic</p>

            <div className="offers-hero-actions">

              <a
                href="#spa-experience"
                className="offers-hero-primary"
              >

                Explore Wellness ↓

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

        {/* ==================================================
            SPA INTRODUCTION
        ================================================== */}

        <section
          id="spa-experience"
          className="spa-experience-section"
        >

          <div className="offers-container">

            <div className="spa-experience-layout">

              <SpaGallery />

              <div className="spa-experience-content">

                <span className="section-eyebrow">

                  THE PRANA SPA EXPERIENCE

                </span>

                <h2>

                  Discover a Moment of Tranquillity

                </h2>

                <div className="dining-divider" />

                <p className="dining-description">

                  Prana Spa in Yercaud brings together
                  Western treatments and traditional
                  Ayurvedic rituals in a peaceful,
                  unhurried setting.

                </p>

                <p className="dining-description">

                  Refresh yourself with body scrubs
                  and steam therapies. Experienced
                  therapists and comfortable treatment
                  spaces create an inviting environment
                  for relaxation.

                </p>

                <div className="spa-hours-card">

                  <div className="spa-hours-icon">

                    <WellnessIcon type="clock" />

                  </div>

                  <div>

                    <span>SPA OPENING HOURS</span>

                    <strong>

                      8:00 AM – 8:00 PM

                    </strong>

                  </div>

                </div>

                <div className="dining-card-actions">

                  <a
                    href="#spa-services"
                    className="premium-offer-action-button"
                  >

                    Explore Therapies →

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

        {/* ==================================================
            WELLNESS SERVICE CARDS
        ================================================== */}

        <section
          id="spa-services"
          className="spa-services-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                THE ART OF RELAXATION

              </span>

              <h2>Our Wellness Therapies</h2>

              <div className="offers-section-divider" />

              <p>

                Discover relaxing treatments and
                traditional wellness experiences
                at Prana Spa.

              </p>

            </div>

            <div className="spa-services-grid">

              {services.map(service => (

                <WellnessCard
                  key={service.id}
                  service={service}
                />

              ))}

            </div>

            <p className="spa-service-notice">

              Please contact the resort for
              treatment availability, session
              durations and pricing.

            </p>

          </div>

        </section>

        {/* ==================================================
            SPA FACILITIES AND HIGHLIGHTS
        ================================================== */}

        <section className="spa-facilities-section">

          <div className="offers-container">

            <div className="spa-facilities-layout">

              <div className="spa-facilities-image">

                <img
                  src={spaImages[1]}
                  alt={spaImageDescriptions[1]}
                  loading="lazy"
                  decoding="async"
                />

              </div>

              <div className="spa-facilities-content">

                <span className="section-eyebrow">

                  A SPACE TO UNWIND

                </span>

                <h2>Designed for Your Comfort</h2>

                <div className="dining-divider" />

                <div className="spa-feature-list">

                  {[
                    {
                      icon: "steam",
                      title: "Tranquil Steam Room",
                      description:
                        "A peaceful environment for steam therapies."
                    },
                    {
                      icon: "people",
                      title: "Experienced Therapists",
                      description:
                        "Wellness treatments with experienced spa professionals."
                    },
                    {
                      icon: "comfort",
                      title: "Comfortable Treatment Spaces",
                      description:
                        "Thoughtfully arranged spaces for relaxation."
                    }
                  ].map(feature => (

                    <article
                      key={feature.title}
                      className="spa-feature-item"
                    >

                      <div className="spa-feature-icon">

                        <WellnessIcon
                          type={feature.icon}
                        />

                      </div>

                      <div>

                        <h3>{feature.title}</h3>

                        <p>{feature.description}</p>

                      </div>

                    </article>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ==================================================
            EXISTING SPA DISCOUNT OFFER
        ================================================== */}

        <section className="spa-offer-section">

          <div className="offers-container">

            <article className="spa-exclusive-offer">

              <div className="spa-offer-image">

                <img
                  src={spaImages[2]}
                  alt={spaImageDescriptions[2]}
                  loading="lazy"
                  decoding="async"
                />

              </div>

              <div className="spa-offer-content">

                <span className="section-eyebrow">

                  EXCLUSIVE DIRECT BOOKING OFFER

                </span>

                <div className="spa-discount-value">

                  20<span>% OFF</span>

                </div>

                <h2>Discount on Spa Services</h2>

                <div className="dining-divider" />

                <p>

                  Enjoy 20% off spa treatments
                  with eligible direct bookings
                  made through our website.

                </p>

                <a
                  href="/offers/20-discount-on-spa-services"
                  className="premium-offer-action-button"
                >

                  View Offer Details →

                </a>

                <span className="spa-offer-notice">

                  Confirm offer availability
                  and applicable terms with
                  the resort.

                </span>

              </div>

            </article>

          </div>

        </section>

        {/* ==================================================
            SPA CONTACT SECTION
        ================================================== */}

        <section className="offers-contact-section">

          <div className="offers-container">

            <div className="offers-contact-card">

              <div className="offers-contact-content">

                <span className="section-eyebrow">

                  YOUR WELLNESS JOURNEY

                </span>

                <h2>Plan Your Spa Experience</h2>

                <p>

                  Contact our resort team to enquire
                  about spa treatments, availability
                  and appointments.

                </p>

                <p>

                  Opening Hours:
                  8:00 AM – 8:00 PM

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

        {/* ==================================================
            FINAL SPA CALL TO ACTION
        ================================================== */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={spaImages[0]}
              alt={spaImageDescriptions[0]}
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                REST • RELAX • RENEW

              </span>

              <h2>Take a Moment for Yourself</h2>

              <p>

                Discover a relaxing wellness
                experience at DNC Shevaroys
                Resorts & Spa.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="/contact-us"
                  className="offers-hero-primary"
                >

                  Spa Enquiry →

                </a>

                <a
                  href="/offers/20-discount-on-spa-services"
                  className="offers-hero-secondary"
                >

                  Explore Spa Offer

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

    </>

  );

}

export default Spa;
