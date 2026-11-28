import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";
import OfferCard from "../components/OfferCard.jsx";

import {
  offers,
  offersPage,
  getOffersByCategory,
  getOfferById
} from "../data/offers.js";

/* =========================================
   PREMIUM OFFERS PAGE
========================================= */

function Offers({ offerId }) {

  if (offerId) {
    return <OfferDetails offerId={offerId} />;
  }

  return <OffersListing />;

}

function OffersListing() {

  const [activeCategory, setActiveCategory] =
    useState("All Offers");

  const [heroLoaded, setHeroLoaded] =
    useState(false);

  const offersRef = useRef(null);

  const filteredOffers =
    getOffersByCategory(activeCategory);

  /* =====================================
     PAGE TITLE
  ===================================== */

  useEffect(() => {

    const previousTitle = document.title;

    document.title =
      "Exclusive Offers | DNC Shevaroys Resorts & Spa";

    return () => {
      document.title = previousTitle;
    };

  }, []);

  /* =====================================
     SCROLL TO OFFERS
  ===================================== */

  function scrollToOffers() {

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    offersRef.current?.scrollIntoView({
      behavior: reduceMotion
        ? "auto"
        : "smooth",

      block: "start"
    });

  }

  /* =====================================
     CATEGORY FILTER
  ===================================== */

  function handleCategoryChange(category) {

    setActiveCategory(category);

  }

  /* =====================================
     CATEGORY OFFER COUNT
  ===================================== */

  function getCategoryCount(category) {

    if (category === "All Offers") {
      return offers.length;
    }

    return offers.filter(
      (offer) => offer.category === category
    ).length;

  }

  /* =====================================
     CATEGORY ICONS
  ===================================== */

  const categoryIcons = {

    "All Offers": "✦",

    "Stay Offers": "⌂",

    "Wellness": "✿",

    "Adventure": "△",

    "Dining & Bar": "♧"

  };

  /* =====================================
     OFFERS PAGE INTERFACE
  ===================================== */

  return (

    <>

      <Navbar />

      <main className="premium-offers-page">

        {/* =================================
            CINEMATIC OFFERS HERO
        ================================= */}

        <section className="offers-hero">

          <img
            src={offersPage.heroImage}
            alt="DNC Shevaroys Resorts and Spa"
            className={`offers-hero-image ${
              heroLoaded ? "hero-loaded" : ""
            }`}
            fetchPriority="high"
            onLoad={() => setHeroLoaded(true)}
          />

          <div className="offers-hero-overlay" />

          <div className="offers-hero-content">

            {/* BREADCRUMB */}

            <nav
              className="offers-breadcrumb"
              aria-label="Breadcrumb"
            >

              <a href="/">Home</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">
                Offers
              </span>

            </nav>

            <span className="offers-hero-eyebrow">

              {offersPage.eyebrow}

            </span>

            <h1>

              {offersPage.title}

            </h1>

            <div className="offers-hero-divider" />

            <p>

              {offersPage.description}

            </p>

            <div className="offers-hero-actions">

              <button
                type="button"
                className="offers-hero-primary"
                onClick={scrollToOffers}
              >

                Explore Offers

                <span aria-hidden="true">↓</span>

              </button>

              <a
                href="/#booking"
                className="offers-hero-secondary"
              >

                Book Your Stay →

              </a>

            </div>

          </div>

        </section>

        {/* =================================
            OFFERS INTRODUCTION
        ================================= */}

        <section className="offers-intro-section">

          <div className="offers-container">

            <div className="offers-intro-heading">

              <span className="section-eyebrow">

                DNC SHEVAROYS COLLECTION

              </span>

              <h2>

                Exclusive Offers & Experiences

              </h2>

              <div className="offers-section-divider" />

              <p>

                Make the most of your stay in
                Yercaud with accommodation offers,
                wellness experiences, dining
                promotions and outdoor adventures.

              </p>

            </div>

            {/* OFFER CATEGORY SUMMARY */}

            <div className="offers-highlight-grid">

              <div className="offers-highlight-card">

                <span
                  className="offers-highlight-icon"
                  aria-hidden="true"
                >
                  ⌂
                </span>

                <h3>Stay Offers</h3>

                <p>

                  Discover special accommodation
                  discounts and extended stay offers.

                </p>

                <button
                  type="button"
                  onClick={() => {

                    handleCategoryChange(
                      "Stay Offers"
                    );

                    scrollToOffers();

                  }}
                >

                  Explore Stay Offers →

                </button>

              </div>

              <div className="offers-highlight-card">

                <span
                  className="offers-highlight-icon"
                  aria-hidden="true"
                >
                  ✿
                </span>

                <h3>Wellness</h3>

                <p>

                  Discover spa experiences and
                  relaxation during your stay.

                </p>

                <button
                  type="button"
                  onClick={() => {

                    handleCategoryChange(
                      "Wellness"
                    );

                    scrollToOffers();

                  }}
                >

                  Explore Wellness →

                </button>

              </div>

              <div className="offers-highlight-card">

                <span
                  className="offers-highlight-icon"
                  aria-hidden="true"
                >
                  △
                </span>

                <h3>Adventure</h3>

                <p>

                  Explore Yercaud through scenic
                  trails and outdoor experiences.

                </p>

                <button
                  type="button"
                  onClick={() => {

                    handleCategoryChange(
                      "Adventure"
                    );

                    scrollToOffers();

                  }}
                >

                  Explore Adventures →

                </button>

              </div>

              <div className="offers-highlight-card">

                <span
                  className="offers-highlight-icon"
                  aria-hidden="true"
                >
                  ♧
                </span>

                <h3>Dining & Bar</h3>

                <p>

                  Discover the resort's dining
                  experiences and listed promotions.

                </p>

                <button
                  type="button"
                  onClick={() => {

                    handleCategoryChange(
                      "Dining & Bar"
                    );

                    scrollToOffers();

                  }}
                >

                  View Dining Offers →

                </button>

              </div>

            </div>

          </div>

        </section>

        {/* =================================
            MAIN OFFERS COLLECTION
        ================================= */}

        <section
          id="exclusive-offers"
          ref={offersRef}
          className="offers-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                FIND YOUR PERFECT EXPERIENCE

              </span>

              <h2>Explore Our Offers</h2>

              <div className="offers-section-divider" />

              <p>

                Choose an experience that
                complements your Yercaud getaway.

              </p>

            </div>

            {/* =================================
                DYNAMIC CATEGORY FILTERS
            ================================= */}

            <div
              className="offers-filter-bar"
              role="group"
              aria-label="Filter offers by category"
            >

              {offersPage.categories.map(
                (category) => (

                  <button
                    key={category}
                    type="button"
                    className={`offers-filter-button ${
                      activeCategory === category
                        ? "active"
                        : ""
                    }`}
                    aria-pressed={
                      activeCategory === category
                    }
                    onClick={() =>
                      handleCategoryChange(category)
                    }
                  >

                    <span
                      className="offers-filter-icon"
                      aria-hidden="true"
                    >

                      {categoryIcons[category] || "✦"}

                    </span>

                    <span>{category}</span>

                    <span className="offers-filter-count">

                      {getCategoryCount(category)}

                    </span>

                  </button>

                )
              )}

            </div>

            {/* FILTER RESULTS INFORMATION */}

            <div
              className="offers-results-bar"
              aria-live="polite"
            >

              <p>

                Showing{" "}

                <strong>

                  {filteredOffers.length}

                </strong>

                {" "}

                {filteredOffers.length === 1
                  ? "offer"
                  : "offers"}

              </p>

              {activeCategory !== "All Offers" && (

                <button
                  type="button"
                  className="offers-clear-filter"
                  onClick={() =>
                    setActiveCategory("All Offers")
                  }
                >

                  Clear Filter ×

                </button>

              )}

            </div>

            {/* =================================
                PREMIUM OFFER CARDS
            ================================= */}

            {filteredOffers.length > 0 ? (

              <div
                key={activeCategory}
                className="premium-offers-grid"
              >

                {filteredOffers.map(
                  (offer) => (

                    <OfferCard
                      key={offer.id}
                      offer={offer}
                    />

                  )
                )}

              </div>

            ) : (

              <div className="offers-empty-state">

                <span aria-hidden="true">✦</span>

                <h3>No Offers Found</h3>

                <p>

                  Explore another category to
                  discover available experiences.

                </p>

                <button
                  type="button"
                  className="offers-hero-primary"
                  onClick={() =>
                    setActiveCategory("All Offers")
                  }
                >

                  View All Offers

                </button>

              </div>

            )}

            {/* OFFER AVAILABILITY NOTICE */}

            <div className="offers-availability-note">

              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >

                <circle cx="12" cy="12" r="9" />

                <path d="M12 11v6M12 7h.01" />

              </svg>

              <div>

                <h3>Offer Information</h3>

                <p>

                  Offers are subject to applicable
                  terms, eligibility and availability.
                  Please confirm current prices and
                  offer validity with the resort.

                </p>

              </div>

            </div>

          </div>

        </section>

        {/* =================================
            PREMIUM BOOKING CTA
        ================================= */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src="/images/offers/stay-longer.jpg"
              alt="Accommodation at DNC Shevaroys"
              loading="lazy"
              decoding="async"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR NEXT YERCAUD ESCAPE

              </span>

              <h2>

                Make Every Stay Memorable

              </h2>

              <p>

                Discover comfortable rooms,
                luxury villas and memorable
                experiences at DNC Shevaroys
                Resorts & Spa.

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

                  Explore Our Rooms

                </a>

              </div>

            </div>

          </div>

        </section>

        {/* =================================
            CONTACT SECTION
        ================================= */}

        <section className="offers-contact-section">

          <div className="offers-container">

            <div className="offers-contact-card">

              <div className="offers-contact-content">

                <span className="section-eyebrow">

                  WE ARE HERE TO HELP

                </span>

                <h2>Need More Information?</h2>

                <p>

                  Contact our reservation team
                  for offer details, eligibility
                  and assistance with your stay.

                </p>

              </div>

              <div className="offers-contact-actions">

                <a
                  href="tel:+919944999599"
                  className="offers-contact-button"
                >

                  Call Reservations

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

      </main>

    </>

  );

}


/* =========================================
   INDIVIDUAL PREMIUM OFFER DETAILS
========================================= */

function OfferDetails({ offerId }) {

  const offer = getOfferById(offerId);

  const [imageLoaded, setImageLoaded] =
    useState(false);

  /* PAGE TITLE */

  useEffect(() => {

    document.title = offer
      ? `${offer.title} | DNC Shevaroys Resorts & Spa`
      : "Offer Not Found | DNC Shevaroys";

  }, [offer]);

  /* RELATED OFFERS */

  const relatedOffers = offer
    ? [
        ...offers.filter(
          item =>
            item.id !== offer.id &&
            item.category === offer.category
        ),

        ...offers.filter(
          item =>
            item.id !== offer.id &&
            item.category !== offer.category
        )
      ].slice(0, 3)
    : [];

  /* INVALID OFFER URL */

  if (!offer) {

    return (

      <>

        <Navbar />

        <main className="room-not-found">

          <span className="section-eyebrow">
            DNC SHEVAROYS
          </span>

          <h1>Offer Not Found</h1>

          <p>
            The selected offer could not be found.
          </p>

          <a
            href="/offers"
            className="luxury-book-button"
          >
            View All Offers
          </a>

        </main>

      </>

    );

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page offer-details-page">

        {/* =================================
            INDIVIDUAL OFFER HERO
        ================================= */}

        <section className="offers-hero offer-details-hero">

          <img
            src={offer.image}
            alt={offer.imageAlt || offer.title}
            className={`offers-hero-image ${
              imageLoaded ? "hero-loaded" : ""
            }`}
            fetchPriority="high"
            onLoad={() => setImageLoaded(true)}
          />

          <div className="offers-hero-overlay" />

          <div className="offers-hero-content">

            {/* BREADCRUMB */}

            <nav
              className="offers-breadcrumb"
              aria-label="Breadcrumb"
            >

              <a href="/">Home</a>

              <span aria-hidden="true">/</span>

              <a href="/offers">Offers</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">
                {offer.title}
              </span>

            </nav>

            <span className="offers-hero-eyebrow">

              {offer.category}

            </span>

            <div className="offer-details-hero-badge">

              {offer.badge}

            </div>

            <h1>{offer.title}</h1>

            <div className="offers-hero-divider" />

            <p>{offer.shortDescription}</p>

            <div className="offers-hero-actions">

              <a
                href={offer.actionLink}
                className="offers-hero-primary"
              >

                {offer.actionLabel} →

              </a>

              <a
                href="/offers"
                className="offers-hero-secondary"
              >

                View All Offers

              </a>

            </div>

          </div>

        </section>

        {/* =================================
            COMPLETE OFFER INFORMATION
        ================================= */}

        <section className="offer-details-section">

          <div className="offers-container">

            <div className="offer-details-layout">

              {/* MAIN OFFER CONTENT */}

              <div className="offer-details-content">

                <span className="section-eyebrow">

                  EXCLUSIVE DNC SHEVAROYS EXPERIENCE

                </span>

                <h2>About This Offer</h2>

                <div className="offer-details-divider" />

                <p className="offer-details-description">

                  {offer.description}

                </p>

                {/* ORIGINAL OFFER PHOTO */}

                <div className="offer-details-photo">

                  <img
                    src={offer.image}
                    alt={offer.imageAlt || offer.title}
                    loading="lazy"
                    decoding="async"
                  />

                </div>

                {/* OFFER BENEFITS */}

                <h2>Offer Highlights</h2>

                <div className="offer-details-divider" />

                <div className="offer-details-benefits">

                  {(offer.benefits || []).map(
                    (benefit, index) => (

                      <div
                        key={`${benefit}-${index}`}
                        className="offer-details-benefit"
                      >

                        <span
                          className="offer-details-check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>

                        <span>{benefit}</span>

                      </div>

                    )
                  )}

                </div>

                {/* TERMS AND CONDITIONS */}

                <div className="offer-details-terms">

                  <h2>Terms & Conditions</h2>

                  <ul>

                    {offer.bookingRequired && (

                      <li>

                        Applicable to eligible
                        direct website bookings.

                      </li>

                    )}

                    {offer.minimumNights && (

                      <li>

                        Minimum stay of{" "}
                        {offer.minimumNights} nights
                        required.

                      </li>

                    )}

                    {offer.ageRestricted && (

                      <li>

                        Applicable legal drinking-age
                        restrictions apply.

                      </li>

                    )}

                    <li>

                      Subject to resort availability.

                    </li>

                    <li>

                      Confirm current offer validity
                      and applicable charges with
                      the reservation team.

                    </li>

                  </ul>

                </div>

              </div>

              {/* =================================
                  PREMIUM BOOKING SIDEBAR
              ================================= */}

              <aside className="offer-details-sidebar">

                <div className="offer-details-summary">

                  <span className="section-eyebrow">

                    EXCLUSIVE OFFER

                  </span>

                  <div className="offer-summary-badge">

                    {offer.badge}

                  </div>

                  <h2>{offer.title}</h2>

                  <p>{offer.shortDescription}</p>

                  {/* DISCOUNT */}

                  {typeof offer.discountPercent ===
                    "number" && (

                    <div className="offer-summary-row">

                      <span>Discount</span>

                      <strong>

                        {offer.discountPercent}%

                      </strong>

                    </div>

                  )}

                  {/* PACKAGE PRICE */}

                  {typeof offer.price === "number" && (

                    <div className="offer-summary-row">

                      <span>Listed Price</span>

                      <strong>

                        ₹{offer.price.toLocaleString("en-IN")}

                        {offer.priceUnit && (

                          <small>

                            {" "}/ {offer.priceUnit}

                          </small>

                        )}

                      </strong>

                    </div>

                  )}

                  {/* MINIMUM STAY */}

                  {offer.minimumNights && (

                    <div className="offer-summary-row">

                      <span>Minimum Stay</span>

                      <strong>

                        {offer.minimumNights} Nights

                      </strong>

                    </div>

                  )}

                  <div className="offer-summary-row">

                    <span>Category</span>

                    <strong>{offer.category}</strong>

                  </div>

                  {/* ACTION BUTTON */}

                  <a
                    href={offer.actionLink}
                    className="premium-offer-action-button offer-summary-book"
                  >

                    {offer.actionLabel} →

                  </a>

                  <a
                    href="tel:+919944999599"
                    className="premium-offer-details-button offer-summary-book"
                  >

                    Call Reservations

                  </a>

                  <a
                    href="mailto:reservations@hotelshevaroys.com"
                    className="offer-summary-email"
                  >

                    Email Reservations

                  </a>

                  <p className="offer-summary-notice">

                    Terms, eligibility and
                    availability apply.

                  </p>

                </div>

              </aside>

            </div>

          </div>

        </section>

        {/* =================================
            RELATED OFFERS
        ================================= */}

        <section className="offers-collection-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER MORE EXPERIENCES

              </span>

              <h2>You May Also Like</h2>

              <div className="offers-section-divider" />

              <p>

                Discover more offers and experiences
                at DNC Shevaroys Resorts & Spa.

              </p>

            </div>

            <div className="premium-offers-grid">

              {relatedOffers.map(item => (

                <OfferCard
                  key={item.id}
                  offer={item}
                />

              ))}

            </div>

            <div className="offer-details-back">

              <a
                href="/offers"
                className="premium-offer-details-button"
              >

                ← View All Offers

              </a>

            </div>

          </div>

        </section>

        {/* =================================
            FINAL BOOKING CTA
        ================================= */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src="/images/offers/stay-longer.jpg"
              alt="DNC Shevaroys accommodation"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR NEXT YERCAUD ESCAPE

              </span>

              <h2>Make Every Stay Memorable</h2>

              <p>

                Discover our rooms, villas
                and exclusive resort experiences.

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

    </>

  );

}

export default Offers;
