import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";
import BookingBar from "../components/BookingBar.jsx";
import RoomCard from "../components/RoomCard.jsx";

import { rooms } from "../data/rooms.js";

/* =========================================
   PREMIUM ROOM DETAILS PAGE
========================================= */

function RoomDetails({ roomId }) {

  /* IDENTIFY ROOM FROM URL */

  const currentRoomId =
    roomId ||
    window.location.pathname
      .split("/")
      .filter(Boolean)
      .pop();

  const room = rooms.find(
    (item) => item.id === currentRoomId
  );

  const images = room
    ? room.gallery?.length
      ? room.gallery
      : [room.image]
    : [];

  const imageCount = images.length;

  /* GALLERY STATE */

  const [currentImage, setCurrentImage] =
    useState(0);

  const [isPlaying, setIsPlaying] =
    useState(true);

  const [isHovered, setIsHovered] =
    useState(false);

  const [isFocused, setIsFocused] =
    useState(false);

  const [fullscreen, setFullscreen] =
    useState(false);

  const [reduceMotion, setReduceMotion] =
    useState(false);

  const touchStart = useRef(null);

  const dialogRef = useRef(null);

  const thumbnailRef = useRef(null);

  const galleryTriggerRef = useRef(null);

  /* =========================================
     RELATED ROOMS
  ========================================= */

  const relatedRooms = rooms
    .filter((item) => item.id !== currentRoomId)
    .slice(0, 3);

  /* =========================================
     PAGE TITLE
  ========================================= */

  useEffect(() => {

    const previousTitle = document.title;

    if (room) {

      document.title =
        `${room.name} | DNC Shevaroys Resorts & Spa`;

    }

    return () => {
      document.title = previousTitle;
    };

  }, [room]);

  /* =========================================
     RESET PAGE ON ROOM CHANGE
  ========================================= */

  useEffect(() => {

    setCurrentImage(0);

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

  }, [currentRoomId]);

  /* =========================================
     ACCESSIBILITY SETTINGS
  ========================================= */

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setReduceMotion(media.matches);
    }

    updatePreference();

    media.addEventListener(
      "change",
      updatePreference
    );

    return () => {

      media.removeEventListener(
        "change",
        updatePreference
      );

    };

  }, []);

  /* =========================================
     AUTOMATIC ROOM GALLERY
  ========================================= */

  useEffect(() => {

    if (
      !isPlaying ||
      isHovered ||
      isFocused ||
      fullscreen ||
      reduceMotion ||
      imageCount <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setCurrentImage(
          (previous) =>
            (previous + 1) % imageCount
        );

      }

    }, 4000);

    return () => window.clearInterval(timer);

  }, [
    imageCount,
    isPlaying,
    isHovered,
    isFocused,
    fullscreen,
    reduceMotion
  ]);

  /* =========================================
     IMAGE NAVIGATION
  ========================================= */

  function previousImage() {

    if (imageCount <= 1) return;

    setCurrentImage(
      (previous) =>
        (previous - 1 + imageCount) % imageCount
    );

  }

  function nextImage() {

    if (imageCount <= 1) return;

    setCurrentImage(
      (previous) =>
        (previous + 1) % imageCount
    );

  }

  function selectImage(index) {

    if (index >= 0 && index < imageCount) {
      setCurrentImage(index);
    }

  }

  /* =========================================
     MOBILE TOUCH SWIPE
  ========================================= */

  function handleTouchStart(event) {

    touchStart.current = {
      x: event.changedTouches[0].clientX,
      y: event.changedTouches[0].clientY
    };

  }

  function handleTouchEnd(event) {

    if (!touchStart.current) return;

    const differenceX =
      touchStart.current.x -
      event.changedTouches[0].clientX;

    const differenceY =
      touchStart.current.y -
      event.changedTouches[0].clientY;

    touchStart.current = null;

    if (
      Math.abs(differenceX) <
      Math.abs(differenceY)
    ) {
      return;
    }

    if (differenceX > 50) {
      nextImage();
    }

    if (differenceX < -50) {
      previousImage();
    }

  }

  /* =========================================
     ACTIVE THUMBNAIL SCROLL
  ========================================= */

  useEffect(() => {

    const container = thumbnailRef.current;

    if (!container) return;

    const activeThumbnail =
      container.children[currentImage];

    if (!activeThumbnail) return;

    const containerRect =
      container.getBoundingClientRect();

    const thumbnailRect =
      activeThumbnail.getBoundingClientRect();

    const target =
      container.scrollLeft +
      thumbnailRect.left -
      containerRect.left -
      container.clientWidth / 2 +
      activeThumbnail.clientWidth / 2;

    container.scrollTo({
      left: target,

      behavior: reduceMotion
        ? "auto"
        : "smooth"
    });

  }, [currentImage, reduceMotion]);

  /* =========================================
     FULLSCREEN GALLERY
  ========================================= */

  function openFullscreen(event) {

    galleryTriggerRef.current =
      event.currentTarget;

    setFullscreen(true);

  }

  function closeFullscreen() {
    setFullscreen(false);
  }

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

  /* =========================================
     KEYBOARD GALLERY NAVIGATION
  ========================================= */

  useEffect(() => {

    if (!fullscreen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {

      if (imageCount > 1) {

        if (event.key === "ArrowRight") {

          event.preventDefault();

          setCurrentImage(
            (previous) =>
              (previous + 1) % imageCount
          );

        }

        if (event.key === "ArrowLeft") {

          event.preventDefault();

          setCurrentImage(
            (previous) =>
              (previous - 1 + imageCount) %
              imageCount
          );

        }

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

      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [fullscreen, imageCount]);

  /* =========================================
     INTERNAL BOOKING CONNECTION
  ========================================= */

  function bookThisRoom(selectedRoom = room) {

    if (!selectedRoom) return;

    setFullscreen(false);

    window.dispatchEvent(
      new CustomEvent("dnc:select-room", {
        detail: {
          roomId: selectedRoom.id
        }
      })
    );

    window.location.hash = "booking";

    requestAnimationFrame(() => {

      document
        .getElementById("booking")
        ?.scrollIntoView({
          behavior: reduceMotion
            ? "auto"
            : "smooth"
        });

    });

  }

  /* =========================================
     ROOM NOT FOUND
  ========================================= */

  if (!room) {

    return (

      <>

        <Navbar />

        <main className="room-not-found">

          <span className="section-eyebrow">
            DNC SHEVAROYS
          </span>

          <h1>Room Not Found</h1>

          <p>
            The room you are looking for
            could not be found.
          </p>

          <a
            href="/#rooms"
            className="luxury-book-button"
          >
            Explore All Rooms
          </a>

        </main>

      </>

    );

  }

  /* =========================================
     ROOM DETAILS USER INTERFACE
  ========================================= */

  return (

    <>

      <Navbar />

      <main className="room-details-page">

        {/* =================================
            ROOM PAGE HERO
        ================================= */}

        <section className="room-detail-hero">

          <img
            src={images[0]}
            alt={`${room.name} at DNC Shevaroys`}
            className="room-detail-hero-image"
            fetchPriority="high"
          />

          <div className="room-detail-hero-overlay">
          </div>

          <div className="room-detail-hero-content">

            <div className="room-breadcrumb">

              <a href="/">Home</a>

              <span> / </span>

              <a href="/#rooms">Rooms</a>

              <span> / </span>

              <span aria-current="page">
                {room.name}
              </span>

            </div>

            <span className="room-detail-eyebrow">

              DNC SHEVAROYS COLLECTION

            </span>

            <h1>{room.name}</h1>

            {room.feature && (

              <p>{room.feature}</p>

            )}

            <div className="room-hero-actions">

              <button
                type="button"
                className="room-hero-book-button"
                onClick={() => bookThisRoom()}
              >
                Book Your Stay →
              </button>

              <a
                href="#room-photo-gallery"
                className="room-hero-gallery-button"
              >
                Explore Gallery
              </a>

            </div>

          </div>

        </section>

        {/* =================================
            ROOM INTRODUCTION
        ================================= */}

        <section className="room-intro-section">

          <div className="room-details-container">

            <div className="room-intro-grid">

              <div className="room-intro-content">

                <span className="section-eyebrow">
                  YOUR YERCAUD RETREAT
                </span>

                <h2>Discover {room.name}</h2>

                <div className="section-divider">
                </div>

                {room.description && (

                  <p>{room.description}</p>

                )}

                <p>
                  Explore the {room.name} photo
                  collection and plan your stay
                  at DNC Shevaroys Resorts & Spa,
                  Yercaud.
                </p>

                {room.feature && (

                  <div className="room-highlight-card">

                    <span>
                      ROOM HIGHLIGHT
                    </span>

                    <h3>{room.feature}</h3>

                  </div>

                )}

              </div>

              {/* ROOM SPECIFICATIONS */}

              <div className="room-detail-spec-grid">

                <div className="room-detail-spec-card">

                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="2"
                    />

                    <path d="m8 16 8-8M11 8h5v5M8 11v5h5" />

                  </svg>

                  <strong>{room.size}</strong>

                  <span>Square Feet</span>

                </div>

                <div className="room-detail-spec-card">

                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="7" r="4" />

                    <path d="M2 21v-3a7 7 0 0 1 14 0v3M17 3a4 4 0 0 1 0 8M19 14a6 6 0 0 1 3 5v2" />

                  </svg>

                  <strong>{room.guests}</strong>

                  <span>Maximum Guests</span>

                </div>

                <div className="room-detail-spec-card">

                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <path d="M3 18V6M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 15h18M3 18v3M21 18v3M7 9V6h10v3" />

                  </svg>

                  <strong>
                    {room.bed || "Not specified"}
                  </strong>

                  <span>Bed Type</span>

                </div>

                <div className="room-detail-spec-card">

                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="3"
                    />

                    <circle cx="8.5" cy="8.5" r="1.5" />

                    <path d="m21 15-5-5L5 21" />

                  </svg>

                  <strong>{imageCount}</strong>

                  <span>Room Photos</span>

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* =================================
            CINEMATIC ROOM PHOTO GALLERY
        ================================= */}

        <section
          id="room-photo-gallery"
          className="room-photo-gallery-section"
        >

          <div className="room-details-container">

            <div className="room-details-heading">

              <span className="section-eyebrow">
                A CLOSER LOOK
              </span>

              <h2>Explore Every Corner</h2>

              <p>
                Discover {room.name} through
                our room photo gallery.
              </p>

            </div>

            <div className="room-detail-gallery">

              {/* MAIN IMAGE CAROUSEL */}

              <div
                className="room-detail-gallery-main"
                onMouseEnter={() =>
                  setIsHovered(true)
                }
                onMouseLeave={() =>
                  setIsHovered(false)
                }
                onFocusCapture={() =>
                  setIsFocused(true)
                }
                onBlurCapture={(event) => {

                  if (
                    !event.currentTarget.contains(
                      event.relatedTarget
                    )
                  ) {
                    setIsFocused(false);
                  }

                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={() => {
                  touchStart.current = null;
                }}
              >

                <div
                  className="luxury-slide-track"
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
                      className="luxury-slide"
                      key={image}
                    >

                      <img
                        src={image}
                        alt={`${room.name} - View ${index + 1}`}
                        loading={
                          index === 0
                            ? "eager"
                            : "lazy"
                        }
                        decoding="async"
                        draggable="false"
                      />

                    </div>

                  ))}

                </div>

                <div className="luxury-image-overlay">
                </div>

                <span className="luxury-room-badge">
                  ROOM PHOTO GALLERY
                </span>

                <span className="luxury-image-counter">

                  {currentImage + 1} / {imageCount}

                </span>

                {imageCount > 1 && (

                  <>

                    <button
                      type="button"
                      className="luxury-slider-arrow luxury-prev"
                      onClick={previousImage}
                      aria-label="Previous room photo"
                    >
                      ❮
                    </button>

                    <button
                      type="button"
                      className="luxury-slider-arrow luxury-next"
                      onClick={nextImage}
                      aria-label="Next room photo"
                    >
                      ❯
                    </button>

                  </>

                )}

                <button
                  type="button"
                  className="room-gallery-fullscreen"
                  onClick={openFullscreen}
                >

                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >

                    <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />

                  </svg>

                  Fullscreen

                </button>

              </div>

              {/* GALLERY CONTROL BAR */}

              <div className="luxury-gallery-controls">

                <button
                  type="button"
                  className="luxury-autoplay-button"
                  disabled={
                    reduceMotion ||
                    imageCount <= 1
                  }
                  onClick={() => {

                    setIsPlaying(
                      (previous) => !previous
                    );

                  }}
                >

                  {reduceMotion
                    ? "Manual Gallery"
                    : isPlaying
                      ? "Ⅱ Auto Gallery"
                      : "▶ Play Gallery"}

                </button>

                <div className="luxury-slider-dots">

                  {images.map((image, index) => (

                    <button
                      type="button"
                      key={image}
                      className={`luxury-slider-dot ${
                        index === currentImage
                          ? "active"
                          : ""
                      }`}
                      aria-label={`Show photo ${index + 1}`}
                      aria-pressed={
                        index === currentImage
                      }
                      onClick={() =>
                        selectImage(index)
                      }
                    />

                  ))}

                </div>

                <span className="luxury-gallery-count">

                  {imageCount} Photos

                </span>

              </div>

              {/* PHOTO THUMBNAILS */}

              <div
                ref={thumbnailRef}
                className="room-detail-thumbnails"
              >

                {images.map((image, index) => (

                  <button
                    type="button"
                    key={image}
                    className={`room-detail-thumbnail ${
                      index === currentImage
                        ? "active"
                        : ""
                    }`}
                    aria-label={`View room photo ${index + 1}`}
                    aria-pressed={
                      index === currentImage
                    }
                    onClick={() =>
                      selectImage(index)
                    }
                  >

                    <img
                      src={image}
                      alt={`${room.name} thumbnail ${index + 1}`}
                      loading="lazy"
                      decoding="async"
                    />

                  </button>

                ))}

              </div>

            </div>

          </div>

        </section>

        {/* =================================
            ROOM AMENITIES
        ================================= */}

        {Array.isArray(room.amenities) &&
          room.amenities.length > 0 && (

          <section className="room-amenities-section">

            <div className="room-details-container">

              <div className="room-details-heading">

                <span className="section-eyebrow">
                  DESIGNED FOR COMFORT
                </span>

                <h2>Room Amenities</h2>

              </div>

              <div className="room-amenities-grid">

                {room.amenities.map(
                  (amenity, index) => (

                    <div
                      className="room-amenity-card"
                      key={`${amenity}-${index}`}
                    >

                      <span aria-hidden="true">
                        ✓
                      </span>

                      <h3>{amenity}</h3>

                    </div>

                  )
                )}

              </div>

            </div>

          </section>

        )}

        {/* =================================
            ROOM BOOKING CALL TO ACTION
        ================================= */}

        <section className="room-booking-cta">

          <div className="room-details-container">

            <div className="room-booking-cta-content">

              <span className="room-detail-eyebrow">
                YOUR NEXT GETAWAY
              </span>

              <h2>Make Your Escape to Yercaud</h2>

              <p>
                Plan your stay in {room.name}
                at DNC Shevaroys Resorts & Spa.
              </p>

              <button
                type="button"
                className="room-hero-book-button"
                onClick={() => bookThisRoom()}
              >

                Book {room.name} →

              </button>

            </div>

          </div>

        </section>

        {/* =================================
            INTERNAL BOOKING SECTION
        ================================= */}

        <BookingBar />

        {/* =================================
            RELATED ROOM COLLECTION
        ================================= */}

        <section className="room-related-section">

          <div className="room-details-container">

            <div className="room-details-heading">

              <span className="section-eyebrow">
                DISCOVER MORE
              </span>

              <h2>Explore Other Rooms</h2>

              <p>
                Find another retreat that
                suits your stay.
              </p>

            </div>

            <div className="rooms-grid">

              {relatedRooms.map((item) => (

                <div
                  className="room-related-item"
                  key={item.id}
                >

                  <RoomCard
                    room={item}
                    onBook={bookThisRoom}
                  />

                  <a
                    href={`/rooms/${item.id}`}
                    className="room-related-details-link"
                  >

                    View Room Details →

                  </a>

                </div>

              ))}

            </div>

            <div className="room-view-all">

              <a
                href="/#rooms"
                className="luxury-explore-button"
              >

                View All Rooms →

              </a>

            </div>

          </div>

        </section>

      </main>

      {/* =====================================
          FULLSCREEN PHOTO GALLERY
      ===================================== */}

      <dialog
        ref={dialogRef}
        className="luxury-gallery-modal"
        aria-label={`${room.name} fullscreen gallery`}
        onCancel={closeFullscreen}
        onClose={() => {

          setFullscreen(false);

          galleryTriggerRef.current?.focus();

        }}
        onClick={(event) => {

          if (event.target === event.currentTarget) {

            closeFullscreen();

          }

        }}
      >

        <div className="luxury-gallery-window">

          <div className="luxury-modal-header">

            <div>

              <span>DNC SHEVAROYS</span>

              <h2>{room.name}</h2>

              <p>Explore the room photo gallery</p>

            </div>

            <button
              type="button"
              className="luxury-modal-close"
              onClick={closeFullscreen}
              aria-label="Close fullscreen gallery"
            >

              ✕

            </button>

          </div>

          <div
            className="luxury-modal-image-container"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            {fullscreen && (

              <img
                key={images[currentImage]}
                src={images[currentImage]}
                alt={`${room.name} - View ${currentImage + 1}`}
                className="luxury-modal-image"
              />

            )}

            {imageCount > 1 && (

              <>

                <button
                  type="button"
                  className="luxury-modal-arrow luxury-modal-prev"
                  onClick={previousImage}
                  aria-label="Previous photo"
                >
                  ❮
                </button>

                <button
                  type="button"
                  className="luxury-modal-arrow luxury-modal-next"
                  onClick={nextImage}
                  aria-label="Next photo"
                >
                  ❯
                </button>

              </>

            )}

            <span className="luxury-modal-counter">

              {currentImage + 1} / {imageCount}

            </span>

          </div>

          {fullscreen && (

            <div className="luxury-modal-thumbnails">

              {images.map((image, index) => (

                <button
                  type="button"
                  key={image}
                  className={`luxury-thumbnail ${
                    index === currentImage
                      ? "active"
                      : ""
                  }`}
                  aria-label={`Open photo ${index + 1}`}
                  aria-pressed={
                    index === currentImage
                  }
                  onClick={() => selectImage(index)}
                >

                  <img
                    src={image}
                    alt={`${room.name} thumbnail ${index + 1}`}
                    loading="lazy"
                  />

                </button>

              ))}

            </div>

          )}

          <div className="luxury-modal-footer">

            <div>

              <h3>{room.name}</h3>

              <p>
                {room.size} sq. ft.
                {" · "}
                {room.guests} Guests
              </p>

            </div>

            <button
              type="button"
              className="luxury-book-button"
              onClick={() => bookThisRoom()}
            >

              Book This Room →

            </button>

          </div>

        </div>

      </dialog>

    </>

  );

}

export default RoomDetails;
