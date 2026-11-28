import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM PHOTO GALLERY
================================================== */

const root = "/images";

const room = (slug, number) =>
  `${root}/rooms/${slug}/${slug}-${String(number).padStart(2, "0")}.jpg`;

const dining = (slug, number) =>
  `${root}/dining/${slug}/${slug}-${String(number).padStart(2, "0")}.jpg`;

const event = (slug, number) =>
  `${root}/events/${slug}/${slug}-${String(number).padStart(2, "0")}.jpg`;

const gallery = (path) =>
  `${root}/gallery/${path}.jpg`;

/* ==================================================
   ORIGINAL GALLERY IMAGE MAPPING
================================================== */

const galleryGroups = [

  {
    category: "Exterior",

    images: [

      ["Resort Facade", gallery("exterior/facade")],

      ["Aerial Resort View",
        `${root}/activities/hero/hero-03.jpg`],

      ["Resort Gardens and Buildings",
        `${root}/activities/hero/hero-02.jpg`],

      ["Villa Facade", room("luxury-villa", 5)],

      ["Villa Exterior", room("deluxe-villa", 5)],

      ["Garden Area",
        `${root}/activities/hero/hero-01.jpg`]

    ]
  },

  {
    category: "Rooms",

    images: [

      ["Family Villa Sit-out", room("family-villa", 9)],

      ["Deluxe Villa Bedroom", room("deluxe-villa", 1)],

      ["Luxury Villa Bedroom", room("luxury-villa", 2)],

      ["Family Villa", room("family-villa", 2)],

      ["Deluxe Villa Bedroom", room("deluxe-villa", 3)],

      ["Tulip Bedroom", room("tulip", 1)],

      ["Tulip Bedroom View", room("tulip", 3)],

      ["Bougainvillea Living Room",
        gallery("rooms/bougainvillea-living-room")],

      ["Bougainvillea Bedroom",
        room("bougainvillea", 1)],

      ["Bougainvillea Bedroom View",
        room("bougainvillea", 4)],

      ["Bougainvillea Interior",
        room("bougainvillea", 2)],

      ["Orchid Bedroom", room("orchid", 2)],

      ["Orchid Bedroom View", room("orchid", 1)],

      ["Rose Bedroom", room("rose", 1)],

      ["Rose Bedroom View", room("rose", 2)],

      ["Lily Bedroom", room("lily", 2)],

      ["Lily Bedroom View", room("lily", 1)],

      ["Family Villa Living Room",
        room("family-villa", 7)],

      ["Family Villa Bedroom",
        room("family-villa", 6)],

      ["Luxury Villa Interior",
        room("luxury-villa", 1)],

      ["Villa Sit-out", room("deluxe-villa", 6)],

      ["Villa Living Room", room("deluxe-villa", 2)],

      ["Villa Outdoor View", room("deluxe-villa", 4)],

      ["Villa Outdoor Sit-out",
        gallery("rooms/villa-sitout-2")],

      ["Dahlia Bedroom", room("dahlia", 1)],

      ["Dahlia Balcony", room("dahlia", 4)],

      ["Dahlia Bedroom Interior", room("dahlia", 2)],

      ["Dahlia Bedroom View", room("dahlia", 3)],

      ["Tulip Room", room("tulip", 2)],

      ["Villa Exterior View", room("deluxe-villa", 7)],

      ["Bougainvillea Living Area",
        room("bougainvillea", 3)],

      ["Family Villa Bedroom View",
        room("family-villa", 3)],

      ["Villa Outdoor Area",
        room("family-villa", 1)],

      ["Villa Bedroom", room("family-villa", 4)],

      ["Tulip Bathroom", room("tulip", 5)],

      ["Tulip Bathroom Interior", room("tulip", 4)],

      ["Bougainvillea Bathroom",
        room("bougainvillea", 5)],

      ["Orchid Bathroom", room("orchid", 3)],

      ["Rose Bathroom", room("rose", 4)],

      ["Rose Bathroom Interior", room("rose", 3)],

      ["Lily Bathroom", room("lily", 4)],

      ["Lily Bathroom Interior", room("lily", 3)],

      ["Family Villa Bathroom",
        room("family-villa", 10)],

      ["Luxury Villa Bathroom",
        room("luxury-villa", 3)],

      ["Luxury Villa Washbasin",
        room("luxury-villa", 4)],

      ["Luxury Villa Outdoor Shower",
        gallery("rooms/luxury-villa-outdoor-shower")],

      ["Dahlia Bathroom", room("dahlia", 5)],

      ["Luxury Villa Pool", room("luxury-villa", 6)]

    ]
  },

  {
    category: "Dining",

    images: [

      ["Above Clouds Bar", dining("above-clouds", 6)],

      ["Above Clouds Seating",
        dining("above-clouds", 7)],

      ["Above Clouds Interior",
        dining("above-clouds", 8)],

      ["Above Clouds Bar View",
        dining("above-clouds", 9)],

      ["Bar Counter", dining("above-clouds", 3)],

      ["Above Clouds Bar Counter",
        dining("above-clouds", 1)],

      ["Bar Booth Seating",
        dining("above-clouds", 10)],

      ["Bar Showcase", dining("above-clouds", 2)],

      ["Restaurant Interior",
        dining("shevaroys-signature", 1)],

      ["Restaurant Seating",
        dining("shevaroys-signature", 2)],

      ["Restaurant View",
        dining("shevaroys-signature", 3)],

      ["Restaurant Dining Area",
        dining("shevaroys-signature", 4)],

      ["Outdoor Restaurant",
        dining("shevaroys-signature", 5)],

      ["Restaurant Experience",
        dining("shevaroys-signature", 6)],

      ["Outdoor Dining",
        dining("shevaroys-signature", 7)],

      ["Above Clouds Bar Area",
        dining("above-clouds", 4)],

      ["Above Clouds Bar Interior",
        dining("above-clouds", 5)]

    ]
  },

  {
    category: "Meetings & Events",

    images: [

      ["Carnation Hall", event("carnation", 1)],

      ["Boulevard Lawn", event("boulevard", 2)],

      ["Event Lawn", event("boulevard", 1)],

      ["Outdoor Event Venue", gallery("events/lawn-3")],

      ["Lantana Hall", gallery("events/lantana")],

      ["Lantana Event Space", event("lantana", 1)],

      ["Lantana Banquet Hall", event("lantana", 2)],

      ["Lantana Interior", gallery("events/lantana-3")]

    ]
  },

  {
    category: "Facilities",

    images: [

      ["Recreation Area",
        gallery("facilities/play-area-main")],

      ["Outdoor Play Area",
        `${root}/facilities/outdoor-play-area.jpg`],

      ["Children's Play Area",
        gallery("facilities/play-area")],

      ["Play Area View",
        gallery("facilities/play-area-1")],

      ["Recreation Facilities",
        gallery("facilities/play-area-2")],

      ["Indoor Recreation",
        `${root}/facilities/indoor-play-area.jpg`],

      ["Table Tennis", gallery("facilities/table-tennis")],

      ["Foosball Table",
        gallery("facilities/foos-ball-table")],

      ["Infinity Swimming Pool",
        `${root}/facilities/hero.jpg`],

      ["Swimming Pool View",
        `${root}/facilities/swimming-pool.jpg`]

    ]
  },

  {
    category: "Spa",

    images: [

      ["Prana Spa", `${root}/spa/spa-01.jpg`],

      ["Spa Amenities", `${root}/spa/spa-02.jpg`],

      ["Spa Treatment Room", `${root}/spa/spa-03.jpg`]

    ]
  },

  {
    category: "Activities",

    images: [

      ["Jeep Safari",
        `${root}/activities/jeep-safari.jpg`]

    ]
  }

];

/* ==================================================
   FLATTEN GALLERY DATA
================================================== */

const photos = galleryGroups.flatMap(group =>

  group.images.map(([title, src], index) => ({

    id: `${group.category}-${index}`,

    title,

    src,

    category: group.category

  }))

);

const categories = [
  "All Photos",
  ...galleryGroups.map(group => group.category)
];

const PAGE_SIZE = 18;

/* ==================================================
   REUSABLE ICONS
================================================== */

function GalleryIcon({ type, size = 24 }) {

  const paths = {

    expand: (
      <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
    ),

    zoomIn: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 6 6M7 10h6M10 7v6" />
      </>
    ),

    zoomOut: (
      <>
        <circle cx="10" cy="10" r="6" />
        <path d="m15 15 6 6M7 10h6" />
      </>
    ),

    reset: (
      <>
        <path d="M3 12a9 9 0 119 9M3 4v8h8" />
      </>
    ),

    play: (
      <path d="m7 4 14 8-14 8Z" />
    ),

    pause: (
      <path d="M8 4v16M16 4v16" />
    ),

    images: (
      <>
        <rect x="5" y="3" width="16" height="16" rx="2" />
        <path d="m5 15 5-5 4 4 3-3 4 4M2 7v14h15" />
        <circle cx="16" cy="7" r="1" />
      </>
    )

  };

  return (

    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {paths[type] || paths.images}

    </svg>

  );

}

/* ==================================================
   GALLERY HERO
================================================== */

function GalleryHero() {

  const [loaded, setLoaded] = useState(false);

  return (

    <section className="offers-hero premium-gallery-hero">

      <img
        src={`${root}/activities/hero/hero-03.jpg`}
        alt="DNC Shevaroys Resorts and Spa aerial view"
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

          <span aria-current="page">Gallery</span>

        </nav>

        <span className="offers-hero-eyebrow">

          EXPLORE • DISCOVER • EXPERIENCE

        </span>

        <h1>Resort Gallery</h1>

        <div className="offers-hero-divider" />

        <p>A Glimpse Into Your Next Getaway</p>

        <div className="gallery-hero-statistics">

          <span>{photos.length} Photos</span>

          <span>•</span>

          <span>{galleryGroups.length} Categories</span>

        </div>

        <div className="offers-hero-actions">

          <a
            href="#gallery-collection"
            className="offers-hero-primary"
          >

            Explore Gallery ↓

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
   PREMIUM GALLERY PHOTO CARD
================================================== */

function GalleryCard({ photo, onOpen }) {

  const [loaded, setLoaded] = useState(false);

  const [error, setError] = useState(false);

  return (

    <button
      type="button"
      className="premium-gallery-card"
      onClick={event =>
        onOpen(photo, event.currentTarget)
      }
      aria-label={`View ${photo.title}`}
      disabled={error}
    >

      <div className="gallery-card-image">

        {!error ? (

          <img
            src={photo.src}
            alt={photo.title}
            loading="lazy"
            decoding="async"
            className={loaded ? "photo-loaded" : ""}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
          />

        ) : (

          <div className="gallery-image-fallback">

            <GalleryIcon type="images" size={36} />

            <span>Photo unavailable</span>

          </div>

        )}

      </div>

      <div className="gallery-card-overlay" />

      <span className="gallery-card-category">

        {photo.category}

      </span>

      <div className="gallery-card-caption">

        <div>

          <span>DNC SHEVAROYS</span>

          <h3>{photo.title}</h3>

        </div>

        <div className="gallery-expand-icon">

          <GalleryIcon type="expand" />

        </div>

      </div>

    </button>

  );

}

/* ==================================================
   FULLSCREEN PHOTO VIEWER
================================================== */

function GalleryViewer({
  images,
  selectedIndex,
  setSelectedIndex,
  onClose
}) {

  const dialogRef = useRef(null);

  const touchStart = useRef(null);

  const thumbnailRef = useRef(null);

  const [zoom, setZoom] = useState(1);

  const [playing, setPlaying] = useState(false);

  const [reduceMotion, setReduceMotion] =
    useState(false);

  const isOpen = selectedIndex !== null;

  const currentPhoto = isOpen
    ? images[selectedIndex]
    : null;

  /* OPEN AND CLOSE NATIVE DIALOG */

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

  /* LOCK BACKGROUND SCROLL */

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

  /* REDUCED MOTION SUPPORT */

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function update() {

      setReduceMotion(media.matches);

      if (media.matches) setPlaying(false);

    }

    update();

    media.addEventListener("change", update);

    return () =>
      media.removeEventListener("change", update);

  }, []);

  /* RESET ZOOM WHEN CHANGING PHOTO */

  useEffect(() => {

    setZoom(1);

  }, [selectedIndex]);

  useEffect(() => {

    if (!isOpen) {

      setPlaying(false);

      setZoom(1);

    }

  }, [isOpen]);

  /* ACTIVE THUMBNAIL SCROLL */

  useEffect(() => {

    if (!isOpen) return;

    const container = thumbnailRef.current;

    const active = container?.querySelector(".active");

    if (!container || !active) return;

    container.scrollTo({

      left:
        active.offsetLeft -
        container.offsetLeft -
        container.clientWidth / 2 +
        active.clientWidth / 2,

      behavior: reduceMotion ? "auto" : "smooth"

    });

  }, [selectedIndex, isOpen, reduceMotion]);

  /* AUTOMATIC SLIDESHOW */

  useEffect(() => {

    if (
      !isOpen ||
      !playing ||
      reduceMotion ||
      zoom > 1 ||
      images.length < 2
    ) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setSelectedIndex(previous =>

          previous === null
            ? null
            : (previous + 1) % images.length

        );

      }

    }, 4000);

    return () => window.clearInterval(timer);

  }, [
    isOpen,
    playing,
    reduceMotion,
    zoom,
    images.length,
    setSelectedIndex
  ]);

  function previousPhoto() {

    setSelectedIndex(previous =>

      previous === null
        ? null
        : (previous - 1 + images.length) %
          images.length

    );

  }

  function nextPhoto() {

    setSelectedIndex(previous =>

      previous === null
        ? null
        : (previous + 1) % images.length

    );

  }

  /* ZOOM CONTROLS */

  function zoomIn() {

    setPlaying(false);

    setZoom(previous =>
      Math.min(3, previous + 0.5)
    );

  }

  function zoomOut() {

    setZoom(previous =>
      Math.max(1, previous - 0.5)
    );

  }

  function resetZoom() {

    setZoom(1);

  }

  /* KEYBOARD CONTROLS */

  function handleKeyDown(event) {

    switch (event.key) {

      case "ArrowLeft":

        event.preventDefault();

        previousPhoto();

        break;

      case "ArrowRight":

        event.preventDefault();

        nextPhoto();

        break;

      case "+":
      case "=":

        event.preventDefault();

        zoomIn();

        break;

      case "-":

        event.preventDefault();

        zoomOut();

        break;

      case "0":

        resetZoom();

        break;

      default:

        break;

    }

  }

  /* MOBILE TOUCH SWIPE */

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].clientX;

  }

  function handleTouchEnd(event) {

    if (
      touchStart.current === null ||
      zoom > 1
    ) {

      touchStart.current = null;

      return;

    }

    const distance =
      touchStart.current -
      event.changedTouches[0].clientX;

    if (distance > 50) nextPhoto();

    if (distance < -50) previousPhoto();

    touchStart.current = null;

  }

  return (

    <dialog
      ref={dialogRef}
      className="dining-gallery-modal premium-gallery-modal"
      aria-label="Fullscreen resort photo gallery"
      onKeyDown={handleKeyDown}
      onCancel={onClose}
      onClose={onClose}
      onClick={event => {

        if (event.target === event.currentTarget) {

          onClose();

        }

      }}
    >

      {currentPhoto && (

        <div className="premium-gallery-viewer">

          {/* VIEWER HEADER */}

          <div className="gallery-viewer-header">

            <div className="gallery-viewer-title">

              <span>

                {currentPhoto.category}

              </span>

              <h2>{currentPhoto.title}</h2>

            </div>

            <div className="gallery-viewer-toolbar">

              <button
                type="button"
                onClick={zoomOut}
                disabled={zoom <= 1}
                aria-label="Zoom out"
              >

                <GalleryIcon type="zoomOut" />

              </button>

              <button
                type="button"
                onClick={zoomIn}
                disabled={zoom >= 3}
                aria-label="Zoom in"
              >

                <GalleryIcon type="zoomIn" />

              </button>

              <button
                type="button"
                onClick={resetZoom}
                aria-label="Reset zoom"
              >

                <GalleryIcon type="reset" />

              </button>

              <button
                type="button"
                disabled={
                  reduceMotion ||
                  images.length < 2
                }
                onClick={() => {

                  setZoom(1);

                  setPlaying(previous => !previous);

                }}
                aria-label={
                  playing
                    ? "Pause slideshow"
                    : "Play slideshow"
                }
              >

                <GalleryIcon
                  type={playing ? "pause" : "play"}
                />

              </button>

              <button
                type="button"
                className="gallery-viewer-close"
                onClick={onClose}
                aria-label="Close gallery"
                autoFocus
              >

                ×

              </button>

            </div>

          </div>

          {/* MAIN IMAGE */}

          <div className="gallery-viewer-stage">

            <div
              className={`gallery-zoom-container ${
                zoom > 1 ? "zoomed" : ""
              }`}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >

              <div
                className="gallery-zoom-canvas"
                style={{

                  width: `${zoom * 100}%`,

                  height: `${zoom * 100}%`

                }}
              >

                <img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={currentPhoto.title}
                  draggable="false"
                />

              </div>

            </div>

            <button
              type="button"
              className="dining-slider-arrow dining-prev"
              onClick={previousPhoto}
              aria-label="Previous photo"
              disabled={images.length < 2}
            >

              ‹

            </button>

            <button
              type="button"
              className="dining-slider-arrow dining-next"
              onClick={nextPhoto}
              aria-label="Next photo"
              disabled={images.length < 2}
            >

              ›

            </button>

            <div className="gallery-viewer-counter">

              {selectedIndex + 1} / {images.length}

            </div>

            <div className="gallery-zoom-level">

              {Math.round(zoom * 100)}%

            </div>

          </div>

          {/* THUMBNAIL GALLERY */}

          <div
            className="gallery-viewer-thumbnails"
            ref={thumbnailRef}
          >

            {images.map((photo, index) => (

              <button
                key={photo.id}
                type="button"
                className={`gallery-viewer-thumbnail ${
                  index === selectedIndex
                    ? "active"
                    : ""
                }`}
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${photo.title}`}
                aria-pressed={index === selectedIndex}
              >

                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                />

              </button>

            ))}

          </div>

          <div className="gallery-viewer-footer">

            <span>

              {playing
                ? "Automatic slideshow"
                : "Manual photo browsing"}

            </span>

            <span>

              Arrow keys to navigate • Esc to close

            </span>

          </div>

        </div>

      )}

    </dialog>

  );

}

/* ==================================================
   GALLERY CATEGORY FILTERS
================================================== */

function GalleryFilters({
  selected,
  onSelect
}) {

  return (

    <div className="gallery-filter-panel">

      {categories.map(category => {

        const count = category === "All Photos"

          ? photos.length

          : photos.filter(
              photo => photo.category === category
            ).length;

        return (

          <button
            key={category}
            type="button"
            className={`gallery-filter-button ${
              selected === category
                ? "active"
                : ""
            }`}
            aria-pressed={selected === category}
            onClick={() => onSelect(category)}
          >

            <span>{category}</span>

            <span className="gallery-filter-count">

              {count}

            </span>

          </button>

        );

      })}

    </div>

  );

}

/* ==================================================
   MAIN GALLERY PAGE
================================================== */

function Gallery() {

  const [category, setCategory] =
    useState("All Photos");

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  const [selectedIndex, setSelectedIndex] =
    useState(null);

  const triggerRef = useRef(null);

  useEffect(() => {

    document.title =
      "Photo Gallery | DNC Shevaroys Resorts & Spa";

  }, []);

  const filteredPhotos = photos.filter(photo =>

    category === "All Photos" ||
    photo.category === category

  );

  const visiblePhotos =
    filteredPhotos.slice(0, visibleCount);

  function handleCategoryChange(value) {

    setCategory(value);

    setVisibleCount(PAGE_SIZE);

  }

  function openPhoto(photo, trigger) {

    triggerRef.current = trigger;

    const index = filteredPhotos.findIndex(
      item => item.id === photo.id
    );

    if (index >= 0) {

      setSelectedIndex(index);

    }

  }

  function closePhoto() {

    setSelectedIndex(null);

    requestAnimationFrame(() => {

      triggerRef.current?.focus();

    });

  }

  function loadMore() {

    setVisibleCount(previous =>

      Math.min(
        previous + PAGE_SIZE,
        filteredPhotos.length
      )

    );

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-gallery-page">

        {/* HERO SECTION */}

        <GalleryHero />

        {/* PHOTO COLLECTION */}

        <section
          id="gallery-collection"
          className="gallery-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                MOMENTS WORTH DISCOVERING

              </span>

              <h2>Explore Our Photo Gallery</h2>

              <div className="offers-section-divider" />

              <p>

                Discover our resort surroundings,
                accommodation, dining experiences,
                event venues, wellness and facilities.

              </p>

            </div>

            {/* CATEGORY FILTERS */}

            <GalleryFilters
              selected={category}
              onSelect={handleCategoryChange}
            />

            {/* PHOTO COUNT */}

            <div className="gallery-results-bar">

              <p aria-live="polite">

                Showing {visiblePhotos.length} of
                {" "}{filteredPhotos.length} photos

              </p>

              {category !== "All Photos" && (

                <button
                  type="button"
                  className="activity-reset-button"
                  onClick={() =>
                    handleCategoryChange("All Photos")
                  }
                >

                  View All Photos

                </button>

              )}

            </div>

            {/* PHOTO GRID */}

            <div className="premium-gallery-grid">

              {visiblePhotos.map(photo => (

                <GalleryCard
                  key={photo.id}
                  photo={photo}
                  onOpen={openPhoto}
                />

              ))}

            </div>

            {/* LOAD MORE */}

            <div className="gallery-load-more">

              <p>

                {visiblePhotos.length} of
                {" "}{filteredPhotos.length} photos displayed

              </p>

              <div className="gallery-progress-track">

                <div
                  className="gallery-progress-fill"
                  style={{

                    width:
                      `${
                        filteredPhotos.length
                          ? visiblePhotos.length /
                            filteredPhotos.length * 100
                          : 0
                      }%`

                  }}
                />

              </div>

              {visibleCount < filteredPhotos.length ? (

                <button
                  type="button"
                  className="premium-offer-action-button gallery-load-button"
                  onClick={loadMore}
                >

                  Load More Photos ↓

                </button>

              ) : (

                <span className="gallery-completed-message">

                  All photos in this category displayed.

                </span>

              )}

            </div>

          </div>

        </section>

        {/* EXPLORE MORE */}

        <section className="activity-offers-section gallery-explore-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                MORE THAN JUST PHOTOGRAPHS

              </span>

              <h2>Experience It for Yourself</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="activity-offers-grid">

              <article className="activity-offer-card">

                <img
                  src={room("luxury-villa", 1)}
                  alt="Luxury Villa accommodation"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>DISCOVER YOUR PERFECT STAY</span>

                  <h3>Rooms & Villas</h3>

                  <a
                    href="/rooms"
                    className="offers-hero-primary"
                  >

                    Explore Rooms →

                  </a>

                </div>

              </article>

              <article className="activity-offer-card">

                <img
                  src={`${root}/activities/jeep-safari.jpg`}
                  alt="Resort adventure experiences"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>CREATE MEMORABLE EXPERIENCES</span>

                  <h3>Activities & Adventures</h3>

                  <a
                    href="/activities"
                    className="offers-hero-primary"
                  >

                    Explore Activities →

                  </a>

                </div>

              </article>

            </div>

          </div>

        </section>

        {/* FINAL BOOKING CALL TO ACTION */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={`${root}/facilities/hero.jpg`}
              alt="DNC Shevaroys infinity swimming pool"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR NEXT GETAWAY AWAITS

              </span>

              <h2>Create Your Own Memories</h2>

              <p>

                Experience DNC Shevaroys Resorts & Spa
                in the beautiful hills of Yercaud.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="/#booking"
                  className="offers-hero-primary"
                >

                  Book Your Stay →

                </a>

                <a
                  href="/contact-us"
                  className="offers-hero-secondary"
                >

                  Contact Us →

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FULLSCREEN GALLERY */}

      <GalleryViewer
        images={filteredPhotos}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
        onClose={closePhoto}
      />

    </>

  );

}

export default Gallery;
