
import React from "react";

import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import BookingBar from "../components/BookingBar.jsx";
import Rooms from "./Rooms.jsx";
import Testimonials from "../components/Testimonials.jsx"; 

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM HOME PAGE
================================================== */

/* ==================================================
   SPECIAL OFFERS
================================================== */

const homeOffers = [
  {
    id: "instant-25-discount-on-direct-bookings",
    title: "25% Discount on Direct Bookings",
    badge: "25% OFF",
    description:
      "Book directly with us and enjoy exclusive savings on your Yercaud getaway.",
    image: "/images/offers/direct-booking.jpg"
  },
  {
    id: "20-discount-on-spa-services",
    title: "20% Discount on Spa Services",
    badge: "20% OFF",
    description:
      "Discover rejuvenating spa treatments with exclusive direct booking savings.",
    image: "/images/offers/spa-discount.jpg"
  },
  {
    id: "10-discount-on-jeep-safari",
    title: "10% Discount on Jeep Safari",
    badge: "10% OFF",
    description:
      "Explore Yercaud's scenic landscapes with an adventurous jeep safari.",
    image: "/images/offers/jeep-safari.jpg"
  },
  {
    id: "happy-hours",
    title: "2+1 During Our Happy Hours!",
    badge: "2+1 OFFER",
    description:
      "Enjoy our exclusive offer on domestic liquor during Happy Hours.",
    image: "/images/offers/happy-hours.jpg"
  },
  {
    id: "stay-longer-save-more",
    title: "Stay Longer, Save More",
    badge: "30% OFF",
    description:
      "Save on direct bookings for stays of three nights or longer.",
    image: "/images/offers/stay-longer.jpg"
  },
  {
    id: "waterfall-trek-package",
    title: "Exclusive Waterfall Trek",
    badge: "₹800 / PERSON",
    description:
      "Discover a scenic waterfall and enjoy a refreshing cup of coffee.",
    image: "/images/offers/waterfall-trek.jpg"
  },
  {
    id: "beer-fest",
    title: "Beer Fest",
    badge: "₹999",
    description:
      "Enjoy three large beers with curated vegetarian and non-vegetarian snacks.",
    image: "/images/offers/beer-fest.jpg"
  }
];

/* ==================================================
   ORIGINAL FACILITIES AND ACTIVITIES
================================================== */

const experiences = [
  {
    name: "Infinity Pool",
    timing: "9:00 AM to 6:00 PM",
    image: "/images/facilities/swimming-pool.jpg",
    href: "/facilities"
  },
  {
    name: "Restobar",
    image: "/images/dining/above-clouds/above-clouds-04.jpg",
    href: "/dining/above-clouds"
  },
  {
    name: "Multi-cuisine Restaurant",
    image: "/images/dining/shevaroys-signature/shevaroys-signature-05.jpg",
    href: "/dining"
  },
  {
    name: "Jeep Safari",
    timing: "5:30 AM to 10:00 PM",
    image: "/images/activities/jeep-safari.jpg",
    href: "/activities"
  },
  {
    name: "Waterfall Trek",
    timing: "6:00 AM to 4:00 PM",
    image: "/images/activities/waterfall-trek.jpg",
    href: "/activities"
  },
  {
    name: "Plantation Walk",
    timing: "7:30 AM",
    image: "/images/activities/plantation-walk.jpg",
    href: "/activities"
  },
  {
    name: "Lake Hike",
    image: "/images/activities/lake-hike.jpg",
    href: "/activities"
  },
  {
    name: "Paint Ball",
    timing: "9:00 AM to 5:00 PM",
    image: "/images/activities/paintball.jpg",
    href: "/activities"
  },
  {
    name: "Feeding Swans & Birds",
    image: "/images/activities/birds-swan-feeding.jpg",
    href: "/activities"
  },
  {
    name: "Elephant Rock Trek",
    image: "/images/activities/elephant-rock-trek.jpg",
    href: "/activities"
  },
  {
    name: "Fire Show",
    image: "/images/activities/fire-show.jpg",
    href: "/activities"
  },
  {
    name: "Magic Show",
    image: "/images/activities/magic-show.jpg",
    href: "/activities"
  },
  {
    name: "Bonfire",
    image: "/images/activities/bonfire-night.jpg",
    href: "/activities"
  },
  {
    name: "Bicycle Rides",
    image: "/images/activities/cycle-rides.jpg",
    href: "/activities"
  }
];

/* ==================================================
   SECTION HEADING
================================================== */

function SectionHeading({
  eyebrow,
  title,
  description
}) {
  return (
    <div className="offers-section-heading home-section-heading">

      <span className="section-eyebrow">
        {eyebrow}
      </span>

      <h2>{title}</h2>

      <div className="offers-section-divider" />

      {description && (
        <p>{description}</p>
      )}

    </div>
  );
}

/* ==================================================
   RESORT INTRODUCTION
================================================== */

function ResortIntroduction() {
  return (
    <section className="home-introduction-section">

      <div className="offers-container">

        <div className="home-introduction-layout">

          <div className="home-introduction-images">

            <img
              className="home-introduction-main-image"
              src="/images/activities/hero/hero-03.jpg"
              alt="Aerial view of DNC Shevaroys Resorts and Spa"
              loading="lazy"
              decoding="async"
            />

            <img
              className="home-introduction-secondary-image"
              src="/images/gallery/exterior/facade.jpg"
              alt="DNC Shevaroys resort entrance"
              loading="lazy"
              decoding="async"
            />

          </div>

          <div className="home-introduction-content">

            <img
              src="/logos/logo.png"
              alt="DNC Shevaroys Resorts and Spa"
              className="home-introduction-logo"
              loading="lazy"
            />

            <span className="section-eyebrow">
              WELCOME TO YERCAUD
            </span>

            <h1>
              DNC Shevaroys Resorts & Spa, Yercaud:
              Lounge, Leap, and Live the Hills
            </h1>

            <div className="dining-divider" />

            <p>
              Discover a relaxing hillside getaway near
              Yercaud Lake. Enjoy comfortable rooms,
              international cuisine, refreshing drinks,
              event spaces and wellness experiences.
            </p>

            <p>
              Explore scenic plantations, lakeside
              hikes and exciting evening entertainment
              while discovering the natural beauty
              of Yercaud.
            </p>

            <div className="home-introduction-actions">

              <a
                href="/rooms"
                className="premium-offer-action-button"
              >
                Explore Rooms →
              </a>

              <a
                href="/gallery"
                className="premium-offer-details-button"
              >
                Discover Our Resort
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* ==================================================
   HOME PAGE OFFERS
================================================== */

function HomeOffers() {

  const scrollRef = React.useRef(null);

  function moveCarousel(direction) {

    const container = scrollRef.current;

    if (!container) return;

    const card = container.querySelector(
      ".home-offer-card"
    );

    const width = card
      ? card.getBoundingClientRect().width + 22
      : 350;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    container.scrollBy({
      left: direction * width,
      behavior: reducedMotion ? "auto" : "smooth"
    });
  }

  return (
    <section className="home-offers-section">

      <div className="offers-container">

        <SectionHeading
          eyebrow="EXCLUSIVE EXPERIENCES"
          title="Special Offers"
          description="Discover more value and memorable experiences during your stay."
        />

        <div className="home-carousel-toolbar">

          <span>
            {homeOffers.length} exclusive offers
          </span>

          <div className="home-carousel-arrows">

            <button
              type="button"
              aria-label="Previous offer"
              onClick={() => moveCarousel(-1)}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next offer"
              onClick={() => moveCarousel(1)}
            >
              ›
            </button>

          </div>

        </div>

        <div
          className="home-offers-carousel"
          ref={scrollRef}
          aria-label="Special offers"
          tabIndex={0}
        >

          {homeOffers.map(offer => (

            <article
              key={offer.id}
              className="home-offer-card"
            >

              <div className="home-offer-image">

                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  decoding="async"
                />

                <span className="home-offer-badge">
                  {offer.badge}
                </span>

              </div>

              <div className="home-offer-content">

                <h3>{offer.title}</h3>

                <p>{offer.description}</p>

                <a
                  href={`/offers/${offer.id}`}
                  className="premium-offer-action-button"
                >
                  Know More →
                </a>

              </div>

            </article>

          ))}

        </div>

        <div className="home-section-actions">

          <a
            href="/offers"
            className="premium-offer-details-button"
          >
            View All Offers →
          </a>

        </div>

      </div>

    </section>
  );
}

/* ==================================================
   REUSABLE EXPERIENCE PHOTO GALLERY
================================================== */

function HomeFeatureGallery({
  images,
  title
}) {

  const [activeIndex, setActiveIndex] =
    React.useState(0);

  const [paused, setPaused] =
    React.useState(false);

  const [hovered, setHovered] =
    React.useState(false);

  const [focused, setFocused] =
    React.useState(false);

  const [visible, setVisible] =
    React.useState(false);

  const [reducedMotion, setReducedMotion] =
    React.useState(false);

  const galleryRef = React.useRef(null);

  const touchStart = React.useRef(null);

  React.useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updateMotion() {
      setReducedMotion(media.matches);
    }

    updateMotion();

    media.addEventListener(
      "change",
      updateMotion
    );

    return () => {

      media.removeEventListener(
        "change",
        updateMotion
      );

    };

  }, []);

  React.useEffect(() => {

    if (!galleryRef.current) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        setVisible(entries[0].isIntersecting);
      },
      { threshold: 0.2 }
    );

    observer.observe(galleryRef.current);

    return () => observer.disconnect();

  }, []);

  React.useEffect(() => {

    if (
      paused ||
      hovered ||
      focused ||
      !visible ||
      reducedMotion ||
      images.length < 2
    ) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setActiveIndex(previous =>
          (previous + 1) % images.length
        );

      }

    }, 4500);

    return () => window.clearInterval(timer);

  }, [
    paused,
    hovered,
    focused,
    visible,
    reducedMotion,
    images.length
  ]);

  function changeSlide(direction) {

    setActiveIndex(previous =>
      (
        previous +
        direction +
        images.length
      ) % images.length
    );

  }

  return (
    <div
      ref={galleryRef}
      className="home-feature-gallery"
      aria-label={`${title} photo gallery`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => {

        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {
          setFocused(false);
        }

      }}
      onTouchStart={event => {

        touchStart.current =
          event.changedTouches[0].clientX;

      }}
      onTouchEnd={event => {

        if (touchStart.current === null) return;

        const distance =
          touchStart.current -
          event.changedTouches[0].clientX;

        if (distance > 50) changeSlide(1);

        if (distance < -50) changeSlide(-1);

        touchStart.current = null;

      }}
    >

      <div className="home-feature-image-stage">

        {images.map((image, index) => (

          <img
            key={image}
            src={image}
            alt={`${title} photo ${index + 1}`}
            className={`home-feature-slide ${
              activeIndex === index
                ? "active"
                : ""
            }`}
            aria-hidden={activeIndex !== index}
            loading="lazy"
            decoding="async"
          />

        ))}

        <button
          type="button"
          className="home-gallery-arrow home-gallery-prev"
          aria-label="Previous photo"
          onClick={() => changeSlide(-1)}
        >
          ‹
        </button>

        <button
          type="button"
          className="home-gallery-arrow home-gallery-next"
          aria-label="Next photo"
          onClick={() => changeSlide(1)}
        >
          ›
        </button>

        <span className="home-gallery-counter">
          {activeIndex + 1} / {images.length}
        </span>

      </div>

      <div className="home-gallery-controls">

        {images.map((image, index) => (

          <button
            key={image}
            type="button"
            className={`home-gallery-dot ${
              index === activeIndex
                ? "active"
                : ""
            }`}
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />

        ))}

        <button
          type="button"
          className="home-gallery-pause"
          disabled={reducedMotion}
          onClick={() =>
            setPaused(previous => !previous)
          }
          aria-label={
            paused
              ? "Play slideshow"
              : "Pause slideshow"
          }
        >
          {paused ? "▶" : "Ⅱ"}
        </button>

      </div>

    </div>
  );
}

/* ==================================================
   REUSABLE HOME FEATURE SECTION
================================================== */

function HomeFeature({
  id,
  eyebrow,
  title,
  description,
  images,
  highlights,
  href,
  action,
  reverse = false
}) {

  return (
    <section
      id={id}
      className={`home-feature-section ${
        reverse
          ? "home-feature-reverse"
          : ""
      }`}
    >

      <div className="offers-container">

        <div className="home-feature-layout">

          <HomeFeatureGallery
            images={images}
            title={title}
          />

          <div className="home-feature-content">

            <span className="section-eyebrow">
              {eyebrow}
            </span>

            <h2>{title}</h2>

            <div className="dining-divider" />

            <p>{description}</p>

            <div className="home-feature-highlights">

              {highlights.map(item => (

                <span key={item}>
                  {item}
                </span>

              ))}

            </div>

            <a
              href={href}
              className="premium-offer-action-button"
            >
              {action} →
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}

/* ==================================================
   DINING SECTION
================================================== */

function HomeDining() {
  return (
    <HomeFeature
      id="home-dining"
      eyebrow="EXCEPTIONAL DINING"
      title="From Yercaud’s Peaks to Your Plate"
      description="Enjoy global cuisine at Shevaroys Signature and discover the relaxing atmosphere of Above Clouds, our modern restobar. From family meals to corporate gatherings, experience memorable dining in the hills."
      images={[
        "/images/dining/shevaroys-signature/shevaroys-signature-01.jpg",
        "/images/dining/shevaroys-signature/shevaroys-signature-05.jpg",
        "/images/dining/above-clouds/above-clouds-04.jpg"
      ]}
      highlights={[
        "Shevaroys Signature",
        "Above Clouds"
      ]}
      href="/dining"
      action="Explore Dining"
    />
  );
}

/* ==================================================
   MEETINGS AND EVENTS SECTION
================================================== */

function HomeEvents() {
  return (
    <HomeFeature
      id="home-events"
      eyebrow="MEMORABLE CELEBRATIONS"
      title="Skyline Social Sessions"
      description="Discover flexible venues for corporate meetings, celebrations and social gatherings. Choose Lantana, Carnation or Boulevard for indoor and outdoor events."
      images={[
        "/images/events/lantana/lantana-01.jpg",
        "/images/events/boulevard/boulevard-01.jpg",
        "/images/events/carnation/carnation-01.jpg"
      ]}
      highlights={[
        "Lantana",
        "Carnation",
        "Boulevard"
      ]}
      href="/meetings-events"
      action="Explore Event Venues"
      reverse
    />
  );
}

/* ==================================================
   SPA SECTION
================================================== */

function HomeSpa() {
  return (
    <HomeFeature
      id="home-spa"
      eyebrow="WELLNESS AND RELAXATION"
      title="Relax the Shevaroy Way"
      description="Experience Prana Spa, where Western and Ayurvedic therapies, body scrubs and steam treatments offer a relaxing escape."
      images={[
        "/images/spa/spa-01.jpg",
        "/images/spa/spa-02.jpg",
        "/images/spa/spa-03.jpg"
      ]}
      highlights={[
        "Western Therapies",
        "Ayurvedic Therapies",
        "Body Scrubs",
        "Steam Therapies"
      ]}
      href="/spa"
      action="Explore Prana Spa"
    />
  );
}

/* ==================================================
   FACILITIES AND ACTIVITIES SECTION
================================================== */

function HomeExperiences() {

  const [showAll, setShowAll] =
    React.useState(false);

  const visibleExperiences = showAll
    ? experiences
    : experiences.slice(0, 8);

  return (
    <section className="home-experiences-section">

      <div className="offers-container">

        <SectionHeading
          eyebrow="MAKE EVERY MOMENT COUNT"
          title="Designed for Joy & Ease"
          description="Discover relaxing facilities and exciting experiences throughout your stay."
        />

        <div className="home-experiences-grid">

          {visibleExperiences.map(item => (

            <a
              key={item.name}
              href={item.href}
              className="home-experience-card"
            >

              <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                decoding="async"
              />

              <div className="home-experience-overlay" />

              <div className="home-experience-content">

                <h3>{item.name}</h3>

                {item.timing && (
                  <span>{item.timing}</span>
                )}

                <span className="home-experience-link">
                  Explore →
                </span>

              </div>

            </a>

          ))}

        </div>

        <div className="home-section-actions">

          <button
            type="button"
            className="premium-offer-action-button"
            onClick={() =>
              setShowAll(previous => !previous)
            }
            aria-expanded={showAll}
          >
            {showAll
              ? "Show Less"
              : "View All 14 Experiences"}
          </button>

          <a
            href="/facilities"
            className="premium-offer-details-button"
          >
            All Facilities →
          </a>

          <a
            href="/activities"
            className="premium-offer-details-button"
          >
            All Activities →
          </a>

        </div>

      </div>

    </section>
  );
}

/* ==================================================
   HOME PAGE LOCATION SECTION
================================================== */

function HomeLocation() {

  const coordinates =
    "11.782064723184726,78.21261543527613";

  const encodedCoordinates =
    encodeURIComponent(coordinates);

  const mapUrl =
    "https://maps.google.com/maps" +
    `?q=${encodedCoordinates}&z=16&output=embed`;

  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1" +
    `&destination=${encodedCoordinates}`;

  return (
    <section className="home-location-section">

      <div className="offers-container">

        <SectionHeading
          eyebrow="YOUR JOURNEY BEGINS HERE"
          title="Location"
          description="Find DNC Shevaroys Resorts & Spa in the beautiful hills of Yercaud."
        />

        <div className="home-location-layout">

          <div className="home-location-map">

            <iframe
              src={mapUrl}
              title="DNC Shevaroys Resorts and Spa location"
              width="100%"
              height="420"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              style={{
                border: 0,
                display: "block"
              }}
            />

          </div>

          <div className="home-location-details">

            <span className="section-eyebrow">
              VISIT OUR RESORT
            </span>

            <h3>
              DNC Shevaroys Resorts & Spa
            </h3>

            <div className="dining-divider" />

            <p>
              No. 1, Government Hospital Road,
              Yercaud, Salem, Tamil Nadu - 636601
            </p>

            <a href="tel:+919944999599">
              +91 99449 99599
            </a>

            <a href="tel:+917449040100">
              +91 74490 40100
            </a>

            <a href="mailto:reservations@hotelshevaroys.com">
              reservations@hotelshevaroys.com
            </a>

            <div className="home-location-actions">

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-offer-action-button"
              >
                Get Directions ↗
              </a>

              <a
                href="/location"
                className="premium-offer-details-button"
              >
                Explore Location →
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

/* ==================================================
   MAIN HOME PAGE
================================================== */

function Home() {
  return (
    <>

      <Navbar />

      <main className="premium-home-page">

        {/* EXISTING HERO */}

        <Hero />

        {/* EXISTING BOOKING SYSTEM */}

        <BookingBar />

        {/* RESORT INTRODUCTION */}

        <ResortIntroduction />

        {/* EXISTING ROOMS COLLECTION */}

        <Rooms />

        {/* SPECIAL OFFERS */}

        <HomeOffers />

        {/* DINING */}

        <HomeDining />

        {/* MEETINGS & EVENTS */}

        <HomeEvents />

        {/* SPA */}

        <HomeSpa />

        {/* FACILITIES AND ACTIVITIES */}

        <HomeExperiences />

        {/* LOCATION */}

        <HomeLocation />

       {/* GUEST TESTIMONIALS */}

            <Testimonials />
            
      </main>

      {/* GLOBAL FOOTER IS ALREADY IN APP.JSX */}

    </>
  );
}

export default Home;
