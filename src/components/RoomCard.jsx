
import React, {
  useState,
  useEffect,
  useRef
} from "react";

/* PREMIUM ROOM GALLERY CARD */

function RoomCard({ room, onBook }) {

  const images =
    room.gallery && room.gallery.length > 0
      ? room.gallery
      : [room.image];

  const imageCount = images.length;

  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const cardRef = useRef(null);
  const dialogRef = useRef(null);
  const touchStart = useRef(0);
  const touchEnd = useRef(0);
  const galleryButtonRef = useRef(null);

  /* REDUCED MOTION SUPPORT */

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const handleChange = () => {
      setReduceMotion(media.matches);
    };

    handleChange();

    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };

  }, []);

  /* VISIBILITY OPTIMIZATION */

  useEffect(() => {

    const card = cardRef.current;

    if (!card) return;

    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25
      }
    );

    observer.observe(card);

    return () => observer.disconnect();

  }, []);

  /* AUTOMATIC IMAGE SLIDER */

  useEffect(() => {

    if (
      imageCount <= 1 ||
      !isVisible ||
      !isPlaying ||
      isHovered ||
      isFocused ||
      galleryOpen ||
      reduceMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {

      if (!document.hidden) {
        setCurrentImage(
          previous => (previous + 1) % imageCount
        );
      }

    }, 4000);

    return () => window.clearInterval(timer);

  }, [
    imageCount,
    isVisible,
    isPlaying,
    isHovered,
    isFocused,
    galleryOpen,
    reduceMotion
  ]);

  /* PREVIOUS IMAGE */

  function previousImage() {

    setCurrentImage(
      previous =>
        (previous - 1 + imageCount) % imageCount
    );

  }

  /* NEXT IMAGE */

  function nextImage() {

    setCurrentImage(
      previous => (previous + 1) % imageCount
    );

  }

  /* SELECT SPECIFIC IMAGE */

  function selectImage(index) {
    setCurrentImage(index);
  }

  /* MOBILE TOUCH SWIPE */

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].screenX;

    touchEnd.current = touchStart.current;

  }

  function handleTouchMove(event) {

    touchEnd.current =
      event.changedTouches[0].screenX;

  }

  function handleTouchEnd() {

    const swipeDistance =
      touchStart.current - touchEnd.current;

    if (swipeDistance > 50) {
      nextImage();
    }

    if (swipeDistance < -50) {
      previousImage();
    }

  }

  /* FULLSCREEN GALLERY */

  function openGallery() {

    setGalleryOpen(true);

  }

  function closeGallery() {

    setGalleryOpen(false);

  }

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (galleryOpen && !dialog.open) {
      dialog.showModal();
    }

    if (!galleryOpen && dialog.open) {
      dialog.close();
    }

  }, [galleryOpen]);

  /* GALLERY KEYBOARD CONTROLS */

  useEffect(() => {

    if (!galleryOpen) return;

    function handleKeyDown(event) {

      if (event.key === "ArrowRight") {

        setCurrentImage(
          previous => (previous + 1) % imageCount
        );

      }

      if (event.key === "ArrowLeft") {

        setCurrentImage(
          previous =>
            (previous - 1 + imageCount) % imageCount
        );

      }

      if (event.key === "Escape") {
        setGalleryOpen(false);
      }

    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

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

  }, [galleryOpen, imageCount]);

  /* HANDLE BOOKING */

  function handleBook() {

    if (typeof onBook === "function") {

      onBook(room);
      return;

    }

    /*
      Send selected room information to
      the internal booking section.
    */

    window.dispatchEvent(
      new CustomEvent("dnc:select-room", {
        detail: {
          roomId: room.id
        }
      })
    );

    window.location.hash = "booking";

    document
      .getElementById("booking")
      ?.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth"
      });

  }

  return (

    <>

      <article
        ref={cardRef}
        className="luxury-room-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsFocused(true)}
        onBlurCapture={(event) => {

          if (
            !event.currentTarget.contains(
              event.relatedTarget
            )
          ) {
            setIsFocused(false);
          }

        }}
      >

        {/* ROOM IMAGE SLIDER */}

        <div
          className="luxury-room-slider"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          aria-label={`${room.name} photo gallery`}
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
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable="false"
                />

              </div>

            ))}

          </div>

          {/* IMAGE GRADIENT OVERLAY */}

          <div className="luxury-image-overlay"></div>

          {/* COLLECTION LABEL */}

          <span className="luxury-room-badge">

            {room.id.includes("villa")
              ? "PREMIUM VILLA"
              : "SIGNATURE ROOM"}

          </span>

          {/* IMAGE COUNTER */}

          <span className="luxury-image-counter">

            {currentImage + 1} / {imageCount}

          </span>

          {/* PREVIOUS BUTTON */}

          {imageCount > 1 && (

            <button
              type="button"
              className="luxury-slider-arrow luxury-prev"
              onClick={previousImage}
              aria-label="Previous image"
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
                <path d="m15 18-6-6 6-6" />
              </svg>

            </button>

          )}

          {/* NEXT BUTTON */}

          {imageCount > 1 && (

            <button
              type="button"
              className="luxury-slider-arrow luxury-next"
              onClick={nextImage}
              aria-label="Next image"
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
                <path d="m9 18 6-6-6-6" />
              </svg>

            </button>

          )}

          {/* FULLSCREEN BUTTON */}

          <button
            ref={galleryButtonRef}
            type="button"
            className="luxury-fullscreen-button"
            onClick={openGallery}
            aria-label={`Open ${room.name} fullscreen gallery`}
          >

            <svg
              width="19"
              height="19"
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

        <div className="luxury-gallery-controls">

          <button
            type="button"
            className="luxury-autoplay-button"
            onClick={() => setIsPlaying(previous => !previous)}
            disabled={imageCount <= 1 || reduceMotion}
            aria-label={
              isPlaying
                ? "Pause automatic slideshow"
                : "Play automatic slideshow"
            }
          >

            <span aria-hidden="true">
              {isPlaying && !reduceMotion ? "Ⅱ" : "▶"}
            </span>

            {reduceMotion
              ? "Manual Gallery"
              : isPlaying
                ? "Auto Gallery"
                : "Paused"}

          </button>

          <div className="luxury-slider-dots">

            {images.map((image, index) => (

              <button
                key={image}
                type="button"
                className={`luxury-slider-dot ${
                  index === currentImage
                    ? "active"
                    : ""
                }`}
                onClick={() => selectImage(index)}
                aria-label={`Show image ${index + 1}`}
                aria-pressed={index === currentImage}
              />

            ))}

          </div>

          <span className="luxury-gallery-count">

            {imageCount} Photos

          </span>

        </div>

        {/* ROOM INFORMATION */}

        <div className="luxury-room-content">

          <span className="luxury-room-subtitle">

            DNC SHEVAROYS COLLECTION

          </span>

          <h3 className="luxury-room-name">

            {room.name}

          </h3>

          {room.feature && (

            <p className="luxury-room-feature">

              {room.feature}

            </p>

          )}

          <div className="luxury-room-divider"></div>

          {/* ROOM SPECIFICATIONS */}

          <div className="luxury-room-specifications">

            {/* ROOM SIZE */}

            <div className="luxury-spec-card">

              <svg
                width="25"
                height="25"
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

              <span>Sq. Ft.</span>

            </div>

            {/* GUEST CAPACITY */}

            <div className="luxury-spec-card">

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="9" cy="7" r="4" />
                <path d="M2 21v-3a7 7 0 0 1 14 0v3" />
                <path d="M17 3a4 4 0 0 1 0 8M19 14a6 6 0 0 1 3 5v2" />
              </svg>

              <strong>{room.guests}</strong>

              <span>Guests</span>

            </div>

            {/* BED DETAILS */}

            <div className="luxury-spec-card">

              <svg
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M3 18V6M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 15h18M3 18v3M21 18v3" />
                <path d="M7 9V6h10v3" />
              </svg>

              <strong>

                {room.bed
                  ? room.bed
                  : "Premium Bed"}

              </strong>

              <span>Comfort</span>

            </div>

          </div>

          {/* ACTION BUTTONS */}

          <div className="luxury-room-actions">

           <a
        href={`/rooms/${room.id}`}
          className="luxury-explore-button"
            aria-label={`Explore ${room.name} room details`}
        >
            Explore Room
            </a>

            <button
              type="button"
              className="luxury-book-button"
              onClick={handleBook}
            >

              Book This Room

              <span aria-hidden="true">→</span>

            </button>

          </div>

        </div>

      </article>

      {/* FULLSCREEN ROOM GALLERY */}

      <dialog
        ref={dialogRef}
        className="luxury-gallery-modal"
        aria-label={`${room.name} fullscreen gallery`}
        onCancel={closeGallery}
        onClose={() => {

          setGalleryOpen(false);

          galleryButtonRef.current?.focus();

        }}
        onClick={(event) => {

          if (event.target === event.currentTarget) {
            closeGallery();
          }

        }}
      >

        <div className="luxury-gallery-window">

          {/* GALLERY HEADER */}

          <div className="luxury-modal-header">

            <div>

              <span>DNC SHEVAROYS</span>

              <h2>{room.name}</h2>

              <p>
                Explore every corner of your stay
              </p>

            </div>

            <button
              type="button"
              className="luxury-modal-close"
              onClick={closeGallery}
              aria-label="Close gallery"
            >

              ✕

            </button>

          </div>

          {/* FULLSCREEN MAIN PHOTO */}

          <div
            className="luxury-modal-image-container"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >

            {galleryOpen && (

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

            <div className="luxury-modal-counter">

              {currentImage + 1} / {imageCount}

            </div>

          </div>

          {/* PHOTO THUMBNAILS */}

          {galleryOpen && (

            <div className="luxury-modal-thumbnails">

              {images.map((image, index) => (

                <button
                  key={image}
                  type="button"
                  className={`luxury-thumbnail ${
                    index === currentImage
                      ? "active"
                      : ""
                  }`}
                  onClick={() => selectImage(index)}
                  aria-label={`View photo ${index + 1}`}
                  aria-pressed={index === currentImage}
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

          {/* GALLERY FOOTER */}

          <div className="luxury-modal-footer">

            <div>

              <h3>{room.name}</h3>

              <p>
                {room.size} sq. ft. · {room.guests} Guests
              </p>

            </div>

            <button
              type="button"
              className="luxury-book-button"
              onClick={() => {

                closeGallery();
                handleBook();

              }}
            >

              Book This Room →

            </button>

          </div>

        </div>

      </dialog>

    </>

  );

}

export default RoomCard;
