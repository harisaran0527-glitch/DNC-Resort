
import React, {
  useState,
  useEffect,
  useRef
} from "react";

/* =========================================
   ORIGINAL RESORT HERO IMAGES
========================================= */

const slides = [

  {
    id: 1,
    image: "/images/activities/hero/hero-03.jpg",
    alt: "Aerial view of DNC Shevaroys Resorts and Spa"
  },

  {
    id: 2,
    image: "/images/gallery/exterior/facade.jpg",
    alt: "Beautiful exterior of DNC Shevaroys Resort"
  },

  {
    id: 3,
    image: "/images/rooms/luxury-villa/luxury-villa-01.jpg",
    alt: "Premium luxury villa accommodation"
  },

  {
    id: 4,
    image: "/images/facilities/swimming-pool.jpg",
    alt: "Infinity swimming pool at DNC Shevaroys"
  },

  {
    id: 5,
    image: "/images/dining/shevaroys-signature/shevaroys-signature-01.jpg",
    alt: "Shevaroys Signature restaurant"
  },

  {
    id: 6,
    image: "/images/activities/hero/hero-01.jpg",
    alt: "Beautiful garden at DNC Shevaroys Resort"
  }

];

/* =========================================
   PREMIUM HERO COMPONENT
========================================= */

function Hero() {

  const [currentSlide, setCurrentSlide] =
    useState(0);

  const [playing, setPlaying] =
    useState(true);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const [visible, setVisible] =
    useState(true);

  const [pageVisible, setPageVisible] =
    useState(!document.hidden);

  const [reducedMotion, setReducedMotion] =
    useState(() =>

      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches

    );

  const heroRef = useRef(null);

  const touchStartX = useRef(null);

  const touchStartY = useRef(null);

  const totalSlides = slides.length;

  /* =====================================
     NEXT AND PREVIOUS SLIDES
  ===================================== */

  function nextSlide() {

    setCurrentSlide(previous =>

      (previous + 1) % totalSlides

    );

  }

  function previousSlide() {

    setCurrentSlide(previous =>

      (
        previous - 1 + totalSlides
      ) % totalSlides

    );

  }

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
     BROWSER TAB VISIBILITY
  ===================================== */

  useEffect(() => {

    function handleVisibility() {

      setPageVisible(!document.hidden);

    }

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () => {

      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

    };

  }, []);

  /* =====================================
     VIEWPORT PERFORMANCE OPTIMIZATION
  ===================================== */

  useEffect(() => {

    if (!heroRef.current) return;

    if (!("IntersectionObserver" in window)) {

      setVisible(true);

      return;

    }

    const observer = new IntersectionObserver(

      entries => {

        setVisible(
          entries[0].isIntersecting
        );

      },

      {
        threshold: 0.15
      }

    );

    observer.observe(heroRef.current);

    return () => observer.disconnect();

  }, []);

  /* =====================================
     AUTOMATIC 3 SECOND SLIDESHOW
  ===================================== */

  useEffect(() => {

    if (!playing || !pageVisible || reducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentSlide(previous =>
        (previous + 1) % slides.length
      );
    }, 5000);

    return () => window.clearInterval(timer);

  }, [playing, pageVisible, reducedMotion]);

  /* =====================================
     MOBILE SWIPE NAVIGATION
  ===================================== */

  function handleTouchStart(event) {

    touchStartX.current =
      event.changedTouches[0].clientX;

    touchStartY.current =
      event.changedTouches[0].clientY;

  }

  function handleTouchEnd(event) {

    if (touchStartX.current === null) {

      return;

    }

    const distanceX =
      touchStartX.current -
      event.changedTouches[0].clientX;

    const distanceY =
      touchStartY.current -
      event.changedTouches[0].clientY;

    if (
      Math.abs(distanceX) >
      Math.abs(distanceY)
    ) {

      if (distanceX > 50) {

        nextSlide();

      }

      if (distanceX < -50) {

        previousSlide();

      }

    }

    touchStartX.current = null;

    touchStartY.current = null;

  }

  /* =====================================
     KEYBOARD NAVIGATION
  ===================================== */

  function handleKeyDown(event) {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      previousSlide();

    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      nextSlide();

    }

  }

  /* =====================================
     HERO USER INTERFACE
  ===================================== */

  return (

    <section
      ref={heroRef}
      className="hero-section"
      aria-label="Resort image slideshow"
      aria-roledescription="carousel"
      tabIndex={0}

      onMouseEnter={() =>
        setHovered(true)
      }

      onMouseLeave={() =>
        setHovered(false)
      }

      onFocusCapture={() =>
        setFocused(true)
      }

      onBlurCapture={event => {

        if (
          !event.currentTarget.contains(
            event.relatedTarget
          )
        ) {

          setFocused(false);

        }

      }}

      onTouchStart={handleTouchStart}

      onTouchEnd={handleTouchEnd}

      onTouchCancel={() => {

        touchStartX.current = null;

        touchStartY.current = null;

      }}

      onKeyDown={handleKeyDown}
    >

      {/* HERO IMAGES */}

      {slides.map((slide, index) => (

        <div

          key={slide.id}

          className={`hero-slide ${
            index === currentSlide
              ? "slide-active"
              : ""
          }`}

          aria-hidden={
            index !== currentSlide
          }

        >

          <img

            src={slide.image}

            alt={slide.alt}

            loading="eager"

            decoding="async"

            fetchPriority={
              index === 0
                ? "high"
                : "auto"
            }

          />

        </div>

      ))}

      {/* DARK HERO OVERLAY */}

      <div
        className="hero-overlay"
        aria-hidden="true"
      />

      {/* EXISTING HERO CONTENT */}

      <div className="hero-content">

        <span className="hero-eyebrow">

          YERCAUD

        </span>

        <h1>

          DNC Shevaroys

          <br />

          Resorts &amp; Spa

        </h1>

        <p>

          Lounge, Leap, and Live the Hills

        </p>

        <a
          href="#booking"
          className="hero-book-button"
        >

          Book Now

        </a>

      </div>

      {/* PREVIOUS IMAGE BUTTON */}

      <button
        type="button"
        className="slider-arrow slider-previous"
        onClick={previousSlide}
        aria-label="Previous image"
      >

        &#10094;

      </button>

      {/* NEXT IMAGE BUTTON */}

      <button
        type="button"
        className="slider-arrow slider-next"
        onClick={nextSlide}
        aria-label="Next image"
      >

        &#10095;

      </button>

      {/* SLIDE DOTS AND PLAY PAUSE */}

      <div className="slider-dots">

        {slides.map((slide, index) => (

          <button

            key={slide.id}

            type="button"

            className={`slider-dot ${
              index === currentSlide
                ? "dot-active"
                : ""
            }`}

            onClick={() =>
              setCurrentSlide(index)
            }

            aria-label={`Show image ${index + 1}`}

            aria-pressed={
              index === currentSlide
            }

          />

        ))}

        <button
          type="button"
          className="slider-pause"

          onClick={() =>

            setPlaying(previous => !previous)

          }

          disabled={reducedMotion}

          aria-label={
            playing
              ? "Pause slideshow"
              : "Play slideshow"
          }

          title={
            reducedMotion
              ? "Automatic slideshow disabled by motion preference"
              : playing
                ? "Pause slideshow"
                : "Play slideshow"
          }

        >

          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >

            {playing && !reducedMotion ? (

              <>

                <path d="M8 4v16" />

                <path d="M16 4v16" />

              </>

            ) : (

              <path d="m7 4 14 8-14 8Z" />

            )}

          </svg>

        </button>

      </div>

      {/* ACCESSIBLE SLIDE COUNTER */}

      <span

        className="hero-accessible-counter"

        aria-live={
          playing &&
          !focused &&
          visible &&
          pageVisible &&
          !reducedMotion
            ? "off"
            : "polite"
        }

      >

        Image {currentSlide + 1} of {totalSlides}

      </span>

      {/* SCROLL TO BOOKING SECTION */}

      <a
        href="#booking"
        className="hero-scroll"
        aria-label="Scroll to booking section"
      >

        &#8595;

      </a>

    </section>

  );

}

export default Hero;
