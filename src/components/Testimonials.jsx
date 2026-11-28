import React, {
  useState,
  useEffect,
  useRef
} from "react";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   ORIGINAL GUEST TESTIMONIALS
================================================== */

const testimonials = [

  {
    id: 1,

    title:
      "Exceptional Service, Memorable Stay",

    review:
      "I recently visited the hotel and received excellent assistance from Mr Vijay. He was extremely helpful, making my stay a wonderful experience. I will definitely return!",

    rating: 5
  },

  {
    id: 2,

    title:
      "Fun, Flavours & Fantastic Shows",

    review:
      "The room was spotless and comfortable. The food was delicious, and the magic show left us mesmerised. The fire show was spectacular—hats off to the team!",

    rating: 5
  },

  {
    id: 3,

    title:
      "Smiles, Space & Savoury Moments",

    review:
      "Excellent service with a warm smile, a clean and spacious environment to relax and explore, and delicious, tasty food. Truly a delightful stay!",

    rating: 5
  },

  {
    id: 4,

    title:
      "Memorable Meals & Warm Hospitality",

    review:
      "Beautiful ambiance and mouth-watering food! My family thoroughly enjoyed our stay. The staff were attentive and offered excellent guidance throughout our visit",

    rating: 5
  }

];

/* ==================================================
   RESPONSIVE CARDS PER SCREEN
================================================== */

function getVisibleCards() {

  if (window.innerWidth <= 767) {

    return 1;

  }

  if (window.innerWidth <= 991) {

    return 2;

  }

  return 3;

}

/* ==================================================
   TESTIMONIAL CARD
================================================== */

function TestimonialCard({
  testimonial
}) {

  return (

    <article className="premium-testimonial-card">

      <div className="testimonial-quote-icon">

        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >

          <path d="M3 21c3 0 7-3 7-8V3H1v10h5c0 3-1 5-3 8Zm12 0c3 0 7-3 7-8V3h-9v10h5c0 3-1 5-3 8Z" />

        </svg>

      </div>

      <div
        className="testimonial-stars"
        aria-label={`${testimonial.rating} out of 5 stars`}
      >

        {Array.from(
          { length: testimonial.rating },
          (_, index) => (

            <span
              key={index}
              aria-hidden="true"
            >

              ★

            </span>

          )
        )}

      </div>

      <h3 className="testimonial-title">

        {testimonial.title}

      </h3>

      <blockquote className="testimonial-review">

        <p>{testimonial.review}</p>

      </blockquote>

      <div className="testimonial-card-divider" />

      <div className="testimonial-guest">

        <div className="testimonial-guest-icon">

          <svg
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            aria-hidden="true"
          >

            <circle
              cx="12"
              cy="8"
              r="4"
            />

            <path d="M4 22v-3a8 8 0 0 1 16 0v3" />

          </svg>

        </div>

        <div>

          <strong>Guest Review</strong>

          <span>DNC Shevaroys Resorts & Spa</span>

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   MAIN TESTIMONIAL CAROUSEL
================================================== */

function Testimonials() {

  const [activeIndex, setActiveIndex] =
    useState(0);

  const [visibleCards, setVisibleCards] =
    useState(getVisibleCards);

  const [playing, setPlaying] =
    useState(true);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const [visible, setVisible] =
    useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const sectionRef = useRef(null);

  const touchStart = useRef(null);

  const touchStartY = useRef(null);

  const totalReviews = testimonials.length;

  const displayedReviews = Array.from(

    { length: visibleCards },

    (_, offset) =>

      testimonials[
        (activeIndex + offset) % totalReviews
      ]

  );

  /* =====================================
     RESPONSIVE CARD COUNT
  ===================================== */

  useEffect(() => {

    function handleResize() {

      setVisibleCards(getVisibleCards());

    }

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {

      window.removeEventListener(
        "resize",
        handleResize
      );

    };

  }, []);

  /* =====================================
     REDUCED MOTION SUPPORT
  ===================================== */

  useEffect(() => {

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

  /* =====================================
     VIEWPORT OPTIMIZATION
  ===================================== */

  useEffect(() => {

    if (!sectionRef.current) return;

    if (!("IntersectionObserver" in window)) {

      setVisible(true);

      return;

    }

    const observer =
      new IntersectionObserver(

        entries => {

          setVisible(
            entries[0].isIntersecting
          );

        },

        {
          threshold: 0.2
        }

      );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();

  }, []);

  /* =====================================
     AUTOMATIC SLIDESHOW
  ===================================== */

  useEffect(() => {

    if (
      !playing ||
      hovered ||
      focused ||
      !visible ||
      reducedMotion
    ) {

      return;

    }

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setActiveIndex(previous =>

          (previous + 1) % totalReviews

        );

      }

    }, 7000);

    return () => {

      window.clearInterval(timer);

    };

  }, [
    playing,
    hovered,
    focused,
    visible,
    reducedMotion,
    totalReviews
  ]);

  /* =====================================
     PREVIOUS AND NEXT REVIEWS
  ===================================== */

  function previousReview() {

    setActiveIndex(previous =>

      (
        previous - 1 + totalReviews
      ) % totalReviews

    );

  }

  function nextReview() {

    setActiveIndex(previous =>

      (previous + 1) % totalReviews

    );

  }

  /* =====================================
     MOBILE SWIPE CONTROLS
  ===================================== */

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].clientX;

    touchStartY.current =
      event.changedTouches[0].clientY;

  }

  function handleTouchEnd(event) {

    if (touchStart.current === null) {

      return;

    }

    const distanceX =
      touchStart.current -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStartY.current -
      event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) >
      Math.abs(distanceY)
    ) {

      if (distanceX > 50) {

        nextReview();

      }

      if (distanceX < -50) {

        previousReview();

      }

    }

    touchStart.current = null;

    touchStartY.current = null;

  }

  /* =====================================
     KEYBOARD NAVIGATION
  ===================================== */

  function handleKeyDown(event) {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      previousReview();

    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      nextReview();

    }

  }

  return (

    <section
      id="guest-testimonials"
      className="premium-testimonials-section"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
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
    >

      <div className="offers-container">

        {/* SECTION HEADING */}

        <div className="offers-section-heading testimonial-section-heading">

          <span className="section-eyebrow">

            GUEST EXPERIENCES

          </span>

          <h2 id="testimonials-heading">

            Hear it from Our Happy Guests

          </h2>

          <div className="offers-section-divider" />

          <p>

            Discover memorable experiences shared
            by guests of DNC Shevaroys Resorts & Spa.

          </p>

        </div>

        {/* TESTIMONIAL CARDS */}

        <div
          className="testimonial-carousel"
          role="region"
          aria-roledescription="carousel"
          aria-label="Guest reviews"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {

            touchStart.current = null;

            touchStartY.current = null;

          }}
        >

          <div
            className="premium-testimonials-grid"
            aria-live={
              playing &&
              visible &&
              !hovered &&
              !focused &&
              !reducedMotion
                ? "off"
                : "polite"
            }
          >

            {displayedReviews.map(testimonial => (

              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
              />

            ))}

          </div>

        </div>

        {/* CAROUSEL NAVIGATION */}

        <div className="testimonial-controls">

          <button
            type="button"
            className="testimonial-arrow"
            aria-label="Previous review"
            onClick={previousReview}
          >

            ‹

          </button>

          <div className="testimonial-dots">

            {testimonials.map((item, index) => (

              <button
                key={item.id}
                type="button"
                className={`testimonial-dot ${
                  activeIndex === index
                    ? "active"
                    : ""
                }`}
                aria-label={`Start from review ${index + 1}`}
                aria-pressed={
                  activeIndex === index
                }
                onClick={() =>
                  setActiveIndex(index)
                }
              />

            ))}

          </div>

          <button
            type="button"
            className="testimonial-arrow"
            aria-label="Next review"
            onClick={nextReview}
          >

            ›

          </button>

          <button
            type="button"
            className="testimonial-play-pause"
            disabled={reducedMotion}
            aria-label={
              playing
                ? "Pause automatic reviews"
                : "Play automatic reviews"
            }
            onClick={() =>

              setPlaying(previous => !previous)

            }
          >

            {playing ? "Ⅱ" : "▶"}

          </button>

        </div>

        {/* REVIEW COUNTER */}

        <p className="testimonial-counter">

          {activeIndex + 1} / {totalReviews}

        </p>

        {/* ORIGINAL REVIEW PLATFORM LINK */}

        <div className="testimonial-bottom-actions">

          <a
            href="https://www.tripadvisor.in/Hotel_Review-g1009352-d1193075-Reviews-DNC_Shevaroys_Resorts_Spa-Yercaud_Salem_District_Tamil_Nadu.html"
            target="_blank"
            rel="noopener noreferrer"
            className="premium-offer-details-button"
          >

            Explore More Reviews on Tripadvisor ↗

          </a>

        </div>

      </div>

    </section>

  );

}

export default Testimonials;
