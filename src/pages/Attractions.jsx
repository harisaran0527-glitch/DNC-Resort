import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM ATTRACTIONS PAGE
================================================== */

const root = "/images/attractions";

const heroImage = `${root}/vaaniyaru-dam.jpg`;

/* ==================================================
   ORIGINAL ATTRACTIONS DATA
================================================== */

const attractions = [

  {
    id: "emerald-lake",
    name: "Yercaud / Emerald Lake",
    category: "Nature",
    distance: 0,
    distanceLabel: "Walkable",
    image: `${root}/emerald-lake.jpg`,
    mapName: "Emerald Lake, Yercaud"
  },

  {
    id: "anna-park",
    name: "Anna Park",
    category: "Nature",
    distance: 0,
    distanceLabel: "Walkable",
    image: `${root}/anna-park.jpg`,
    mapName: "Anna Park, Yercaud"
  },

  {
    id: "silk-farm-rose-garden",
    name: "Silk Farm & Rose Garden",
    category: "Nature",
    distance: 2,
    distanceLabel: "Approx. 2 km",
    image: `${root}/silk-farm-rose-garden.jpg`,
    mapName: "Silk Farm and Rose Garden, Yercaud"
  },

  {
    id: "deer-park",
    name: "Deer Park",
    category: "Nature",
    distance: 2,
    distanceLabel: "Approx. 2 km",
    image: `${root}/deer-park.jpg`,
    mapName: "Deer Park, Yercaud"
  },

  {
    id: "retreat-church",
    name: "Retreat Church",
    category: "Heritage",
    distance: 2,
    distanceLabel: "Approx. 2 km",
    image: `${root}/retreat-church.jpg`,
    mapName: "Retreat Church, Yercaud"
  },

  {
    id: "tiperary-view-point",
    name: "Tiperary View Point",
    category: "Viewpoints",
    distance: 2,
    distanceLabel: "Approx. 2 km",
    image: `${root}/tiperary-view-point.jpg`,
    mapName: "Tipperary View Point, Yercaud"
  },

  {
    id: "ladies-seat",
    name: "Ladies Seat Viewpoint",
    category: "Viewpoints",
    distance: 3,
    distanceLabel: "Approx. 3 km",
    image: `${root}/ladies-seat.jpg`,
    mapName: "Lady's Seat, Yercaud"
  },

  {
    id: "kiliyur-falls",
    name: "Kiliyur Falls",
    category: "Nature",
    distance: 3,
    distanceLabel: "Approx. 3 km",
    image: `${root}/kiliyur-falls.jpg`,
    mapName: "Kiliyur Falls, Yercaud"
  },

  {
    id: "elephant-mountain",
    name: "Elephant Mountain View Point",
    category: "Viewpoints",
    distance: 3,
    distanceLabel: "Approx. 3 km",
    image: "/images/activities/elephant-rock-trek.jpg",
    mapName: "Elephant Rock View Point, Yercaud"
  },

  {
    id: "pagoda-view-point",
    name: "Pagoda View Point",
    category: "Viewpoints",
    distance: 4,
    distanceLabel: "Approx. 4 km",
    image: `${root}/pagoda-view-point.jpg`,
    mapName: "Pagoda Point, Yercaud"
  },

  {
    id: "shevaroyan-temple",
    name: "Shevaroyan Temple",
    category: "Heritage",
    distance: 6,
    distanceLabel: "Approx. 6 km",
    image: `${root}/shevaroyan-temple.jpg`,
    mapName: "Shevaroy Temple, Yercaud"
  },

  {
    id: "shri-chakra-temple",
    name: "Shri Chakra Maha Meru Temple",
    category: "Heritage",
    distance: 8,
    distanceLabel: "Approx. 8 km",
    image: `${root}/shri-chakra-temple.jpg`,
    mapName: "Shri Chakra Maha Meru Temple, Yercaud"
  },

  {
    id: "loop-road",
    name: "32 km Loop Road",
    category: "Scenic Routes",
    distance: null,
    distanceLabel: "32 km route length",
    image: `${root}/loop-road.jpg`,
    mapName: "32 km Loop Road, Yercaud"
  },

  {
    id: "vaaniyaru-dam",
    name: "Vaaniyaru Dam",
    category: "Nature",
    distance: 51,
    distanceLabel: "Approx. 51 km",
    image: `${root}/vaaniyaru-dam.jpg`,
    mapName: "Vaniyar Dam, Tamil Nadu"
  }

];

const distanceFilters = [
  "All Places",
  "Walkable",
  "Within 4 km",
  "Beyond 4 km",
  "Scenic Routes"
];

const categoryFilters = [
  "All Categories",
  "Nature",
  "Viewpoints",
  "Heritage",
  "Scenic Routes"
];

/* ==================================================
   GOOGLE MAPS LINKS
================================================== */

function getMapLink(attraction) {

  const origin = encodeURIComponent(
    "DNC Shevaroys Resorts & Spa, Yercaud, Tamil Nadu, India"
  );

  const destination = encodeURIComponent(
    attraction.mapName
  );

  if (attraction.id === "loop-road") {

    return `https://www.google.com/maps/search/?api=1&query=${destination}`;

  }

  const travelMode =
    attraction.distance === 0
      ? "walking"
      : "driving";

  return (
    "https://www.google.com/maps/dir/?api=1" +
    `&origin=${origin}` +
    `&destination=${destination}` +
    `&travelmode=${travelMode}`
  );

}

/* ==================================================
   REUSABLE ATTRACTION ICONS
================================================== */

function AttractionIcon({
  type,
  size = 24
}) {

  const paths = {

    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1116 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),

    Nature: (
      <>
        <path d="M20 4C9 3 4 8 5 15c7 4 15-1 15-11Z" />
        <path d="M4 21 15 10" />
      </>
    ),

    Viewpoints: (
      <>
        <path d="m2 20 7-12 4 6 3-4 6 10Z" />
        <path d="m7 11 2 2 2-2" />
      </>
    ),

    Heritage: (
      <>
        <path d="m3 9 9-6 9 6M4 10h16M6 10v10M12 10v10M18 10v10M3 21h18" />
      </>
    ),

    "Scenic Routes": (
      <>
        <path d="M8 3 3 21M16 3l5 18M12 3v3M12 10v4M12 18v3" />
      </>
    ),

    walking: (
      <>
        <circle cx="13" cy="4" r="2" />
        <path d="m9 21 3-7-3-4 3-3 4 4h4M12 14l5 7M9 10l-5 4" />
      </>
    ),

    expand: (
      <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
    ),

    direction: (
      <path d="m3 11 18-8-8 18-2-8Z" />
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

      {paths[type] || paths.location}

    </svg>

  );

}

/* ==================================================
   ATTRACTIONS HERO
================================================== */

function AttractionsHero() {

  const [loaded, setLoaded] =
    useState(false);

  return (

    <section className="offers-hero attractions-hero">

      <img
        src={heroImage}
        alt="Vaaniyaru Dam surrounded by forested hills"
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

            Attractions

          </span>

        </nav>

        <span className="offers-hero-eyebrow">

          DISCOVER • EXPLORE • YERCAUD

        </span>

        <h1>

          Explore Yercaud, Just Moments Away

        </h1>

        <div className="offers-hero-divider" />

        <p>

          Scenic landscapes, tranquil lakes
          and cultural landmarks.

        </p>

        <div className="offers-hero-actions">

          <a
            href="#attraction-collection"
            className="offers-hero-primary"
          >

            Explore Attractions ↓

          </a>

          <a
            href="/location"
            className="offers-hero-secondary"
          >

            Resort Location →

          </a>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   DISTANCE HIGHLIGHTS
================================================== */

function AttractionHighlights({
  onSelect
}) {

  const walkableCount = attractions.filter(
    item => item.distance === 0
  ).length;

  const nearbyCount = attractions.filter(
    item =>
      item.distance !== null &&
      item.distance <= 4
  ).length;

  const highlights = [

    {
      title: "Places to Explore",
      value: attractions.length,
      icon: "location",
      filter: "All Places",
      description:
        "Discover nearby tourist attractions."
    },

    {
      title: "Walkable Attractions",
      value: walkableCount,
      icon: "walking",
      filter: "Walkable",
      description:
        "Explore destinations close to the resort."
    },

    {
      title: "Within 4 km",
      value: nearbyCount,
      icon: "direction",
      filter: "Within 4 km",
      description:
        "Including attractions within walking distance."
    }

  ];

  return (

    <section className="activity-intro-section attraction-intro-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            DISCOVER THE SURROUNDINGS

          </span>

          <h2>Discover Yercaud</h2>

          <div className="offers-section-divider" />

          <p>

            DNC Shevaroys Resort & Spa offers
            convenient access to Yercaud's lakes,
            gardens, viewpoints and cultural landmarks.
            Discover nearby sights or enjoy scenic
            drives through the surrounding hills.

          </p>

        </div>

        <div className="activity-category-grid attraction-highlights-grid">

          {highlights.map(item => (

            <button
              key={item.title}
              type="button"
              className="activity-category-card attraction-highlight-card"
              onClick={() => onSelect(item.filter)}
            >

              <div className="activity-category-icon">

                <AttractionIcon
                  type={item.icon}
                  size={32}
                />

              </div>

              <strong className="attraction-stat-value">

                {item.value}

              </strong>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="activity-category-link">

                Explore Places →

              </span>

            </button>

          ))}

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   PREMIUM ATTRACTION CARD
================================================== */

function AttractionCard({
  attraction,
  onPreview
}) {

  return (

    <article className="premium-activity-card premium-attraction-card">

      <div className="activity-card-image attraction-card-image">

        <img
          src={attraction.image}
          alt={attraction.name}
          loading="lazy"
          decoding="async"
        />

        <div className="activity-image-overlay" />

        <span className="activity-card-category">

          {attraction.category}

        </span>

        <span
          className={`attraction-distance-badge ${
            attraction.distance === 0
              ? "walkable"
              : ""
          }`}
        >

          <AttractionIcon
            type={
              attraction.distance === 0
                ? "walking"
                : "location"
            }
            size={15}
          />

          {attraction.distanceLabel}

        </span>

        <button
          type="button"
          className="dining-fullscreen-button"
          aria-label={`View ${attraction.name} photo`}
          onClick={event =>
            onPreview(
              attraction,
              event.currentTarget
            )
          }
        >

          <AttractionIcon type="expand" />

        </button>

      </div>

      <div className="activity-card-content attraction-card-content">

        <div className="facility-card-heading">

          <div className="facility-card-icon">

            <AttractionIcon
              type={attraction.category}
            />

          </div>

          <span className="section-eyebrow">

            {attraction.category}

          </span>

        </div>

        <h3>{attraction.name}</h3>

        <div className="dining-divider" />

        <div className="activity-timing attraction-distance-info">

          <AttractionIcon
            type={
              attraction.distance === 0
                ? "walking"
                : "location"
            }
          />

          <div>

            <span>

              {
                attraction.distance === null
                  ? "SCENIC ROUTE"
                  : "DISTANCE FROM RESORT"
              }

            </span>

            <strong>

              {attraction.distanceLabel}

            </strong>

          </div>

        </div>

        <div className="activity-card-actions">

          <a
            href={getMapLink(attraction)}
            target="_blank"
            rel="noopener noreferrer"
            className="premium-offer-action-button attraction-directions-button"
          >

            <AttractionIcon
              type="direction"
              size={17}
            />

            {
              attraction.distance === null
                ? "Explore Route"
                : "Get Directions"
            }

            ↗

          </a>

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   FULLSCREEN ATTRACTION GALLERY
================================================== */

function AttractionGallery({
  images,
  index,
  setIndex,
  onClose
}) {

  const dialogRef = useRef(null);

  const touchStart = useRef(null);

  const isOpen = index !== null;

  const selected = isOpen
    ? images[index]
    : null;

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

  function previousPhoto() {

    setIndex(previous =>

      previous === null
        ? null
        : (
            previous - 1 + images.length
          ) % images.length

    );

  }

  function nextPhoto() {

    setIndex(previous =>

      previous === null
        ? null
        : (previous + 1) % images.length

    );

  }

  function handleKeyDown(event) {

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      previousPhoto();

    }

    if (event.key === "ArrowRight") {

      event.preventDefault();

      nextPhoto();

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

    if (distance > 50) nextPhoto();

    if (distance < -50) previousPhoto();

    touchStart.current = null;

  }

  return (

    <dialog
      ref={dialogRef}
      className="dining-gallery-modal attraction-gallery-modal"
      aria-label="Nearby attractions photo gallery"
      onKeyDown={handleKeyDown}
      onCancel={onClose}
      onClose={onClose}
      onClick={event => {

        if (
          event.target === event.currentTarget
        ) {

          onClose();

        }

      }}
    >

      {selected && (

        <div className="dining-modal-window">

          <div className="dining-modal-header">

            <div>

              <span>

                EXPLORE YERCAUD

              </span>

              <h2>{selected.name}</h2>

            </div>

            <button
              type="button"
              className="dining-modal-close"
              onClick={onClose}
              aria-label="Close gallery"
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

            {images.length > 1 && (

              <>

                <button
                  type="button"
                  className="dining-slider-arrow dining-prev"
                  aria-label="Previous attraction"
                  onClick={previousPhoto}
                >

                  ‹

                </button>

                <button
                  type="button"
                  className="dining-slider-arrow dining-next"
                  aria-label="Next attraction"
                  onClick={nextPhoto}
                >

                  ›

                </button>

              </>

            )}

            <span className="dining-image-counter">

              {index + 1} / {images.length}

            </span>

          </div>

          <div className="attraction-gallery-information">

            <span>

              {selected.distanceLabel}

            </span>

            <a
              href={getMapLink(selected)}
              target="_blank"
              rel="noopener noreferrer"
              className="premium-offer-action-button"
            >

              {
                selected.distance === null
                  ? "Explore Route"
                  : "Get Directions"
              }

              {" "}↗

            </a>

          </div>

          <div className="dining-modal-thumbnails">

            {images.map((item, itemIndex) => (

              <button
                key={item.id}
                type="button"
                className={`dining-thumbnail ${
                  itemIndex === index
                    ? "active"
                    : ""
                }`}
                aria-label={`View ${item.name}`}
                aria-pressed={itemIndex === index}
                onClick={() => setIndex(itemIndex)}
              >

                <img
                  src={item.image}
                  alt={item.name}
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
   DISTANCE FILTER LOGIC
================================================== */

function matchesDistance(
  attraction,
  filter
) {

  switch (filter) {

    case "Walkable":

      return attraction.distance === 0;

    case "Within 4 km":

      return (
        attraction.distance !== null &&
        attraction.distance <= 4
      );

    case "Beyond 4 km":

      return (
        attraction.distance !== null &&
        attraction.distance > 4
      );

    case "Scenic Routes":

      return attraction.distance === null;

    default:

      return true;

  }

}

/* ==================================================
   MAIN ATTRACTIONS PAGE
================================================== */

function Attractions() {

  const [distanceFilter, setDistanceFilter] =
    useState("All Places");

  const [category, setCategory] =
    useState("All Categories");

  const [sort, setSort] =
    useState("original");

  const [selectedIndex, setSelectedIndex] =
    useState(null);

  const collectionRef = useRef(null);

  const triggerRef = useRef(null);

  useEffect(() => {

    document.title =
      "Tourist Attractions in Yercaud | DNC Shevaroys Resorts & Spa";

  }, []);

  const filteredAttractions = attractions.filter(
    attraction => {

      const distanceMatch = matchesDistance(
        attraction,
        distanceFilter
      );

      const categoryMatch =
        category === "All Categories" ||
        attraction.category === category;

      return distanceMatch && categoryMatch;

    }
  );

  if (sort !== "original") {

    filteredAttractions.sort((a, b) => {

      if (
        a.distance === null &&
        b.distance === null
      ) {

        return 0;

      }

      if (a.distance === null) return 1;

      if (b.distance === null) return -1;

      return sort === "nearest"

        ? a.distance - b.distance

        : b.distance - a.distance;

    });

  }

  function selectDistance(value) {

    setDistanceFilter(value);

    setCategory("All Categories");

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    collectionRef.current?.scrollIntoView({

      behavior:
        reduceMotion ? "auto" : "smooth",

      block: "start"

    });

  }

  function resetFilters() {

    setDistanceFilter("All Places");

    setCategory("All Categories");

    setSort("original");

  }

  function openPhoto(
    attraction,
    trigger
  ) {

    triggerRef.current = trigger;

    const index = filteredAttractions.findIndex(
      item => item.id === attraction.id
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

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-attractions-page">

        {/* HERO */}

        <AttractionsHero />

        {/* ATTRACTION HIGHLIGHTS */}

        <AttractionHighlights
          onSelect={selectDistance}
        />

        {/* ATTRACTION COLLECTION */}

        <section
          id="attraction-collection"
          ref={collectionRef}
          className="activity-collection-section attraction-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                EXPLORE THE HILLS

              </span>

              <h2>Discover Nearby Attractions</h2>

              <div className="offers-section-divider" />

              <p>

                Explore Yercaud's scenic destinations
                and plan your next adventure.

              </p>

            </div>

            {/* FILTER PANEL */}

            <div className="activity-filter-panel attraction-filter-panel">

              <div className="activity-filter-group">

                <span className="activity-filter-label">

                  Distance

                </span>

                <div className="activity-filter-buttons">

                  {distanceFilters.map(item => (

                    <button
                      key={item}
                      type="button"
                      className={`activity-filter-button ${
                        distanceFilter === item
                          ? "active"
                          : ""
                      }`}
                      aria-pressed={
                        distanceFilter === item
                      }
                      onClick={() =>
                        setDistanceFilter(item)
                      }
                    >

                      {item}

                    </button>

                  ))}

                </div>

              </div>

              <div className="activity-filter-group">

                <span className="activity-filter-label">

                  Category

                </span>

                <div className="activity-filter-buttons">

                  {categoryFilters.map(item => (

                    <button
                      key={item}
                      type="button"
                      className={`activity-filter-button ${
                        category === item
                          ? "active"
                          : ""
                      }`}
                      aria-pressed={category === item}
                      onClick={() => setCategory(item)}
                    >

                      {item}

                    </button>

                  ))}

                </div>

              </div>

            </div>

            {/* RESULTS AND SORTING */}

            <div className="activity-results-bar attraction-results-bar">

              <p aria-live="polite">

                Showing {filteredAttractions.length}
                {" "}of {attractions.length}
                {" "}attractions

              </p>

              <div className="attraction-sort-controls">

                <label htmlFor="attraction-sort">

                  Sort by:

                </label>

                <select
                  id="attraction-sort"
                  value={sort}
                  onChange={event =>
                    setSort(event.target.value)
                  }
                >

                  <option value="original">

                    Original Order

                  </option>

                  <option value="nearest">

                    Nearest First

                  </option>

                  <option value="farthest">

                    Farthest First

                  </option>

                </select>

                {(
                  distanceFilter !== "All Places" ||
                  category !== "All Categories" ||
                  sort !== "original"
                ) && (

                  <button
                    type="button"
                    className="activity-reset-button"
                    onClick={resetFilters}
                  >

                    Clear Filters

                  </button>

                )}

              </div>

            </div>

            {/* ATTRACTION CARDS */}

            {filteredAttractions.length > 0 ? (

              <div className="premium-activities-grid premium-attractions-grid">

                {filteredAttractions.map(item => (

                  <AttractionCard
                    key={item.id}
                    attraction={item}
                    onPreview={openPhoto}
                  />

                ))}

              </div>

            ) : (

              <div className="activity-empty-state">

                <h3>No matching attractions</h3>

                <p>

                  Try changing your distance
                  or category filters.

                </p>

                <button
                  type="button"
                  className="premium-offer-action-button"
                  onClick={resetFilters}
                >

                  View All Attractions

                </button>

              </div>

            )}

            <p className="activity-availability-notice">

              Distances are approximate and based
              on the resort's published information.
              The 32 km Loop Road figure indicates
              route length rather than distance from
              the resort. Please confirm access,
              travel routes and opening hours
              before visiting.

            </p>

          </div>

        </section>

        {/* SCENIC DRIVE FEATURE */}

        <section className="facility-pool-section attraction-scenic-section">

          <div className="offers-container">

            <div className="spa-facilities-layout">

              <div className="spa-facilities-image">

                <img
                  src={`${root}/loop-road.jpg`}
                  alt="Scenic forest road through Yercaud"
                  loading="lazy"
                  decoding="async"
                />

              </div>

              <div className="spa-facilities-content">

                <span className="section-eyebrow">

                  EXPLORE BEYOND THE RESORT

                </span>

                <h2>32 km Loop Road</h2>

                <div className="dining-divider" />

                <p className="dining-description">

                  Discover winding roads, forested
                  landscapes and the natural beauty
                  of the Yercaud hills.

                </p>

                <div className="spa-hours-card">

                  <div className="spa-hours-icon">

                    <AttractionIcon
                      type="Scenic Routes"
                      size={30}
                    />

                  </div>

                  <div>

                    <span>SCENIC ROUTE LENGTH</span>

                    <strong>32 km</strong>

                  </div>

                </div>

                <div className="dining-card-actions">

                  <a
                    href={getMapLink(
                      attractions.find(
                        item => item.id === "loop-road"
                      )
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="premium-offer-action-button"
                  >

                    Explore Route ↗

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

        {/* MORE EXPERIENCES */}

        <section className="activity-offers-section attraction-explore-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                MORE TO EXPERIENCE

              </span>

              <h2>Make the Most of Your Stay</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="activity-offers-grid">

              <article className="activity-offer-card">

                <img
                  src="/images/activities/jeep-safari.jpg"
                  alt="Resort adventure activities"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>

                    DISCOVER NEW EXPERIENCES

                  </span>

                  <h3>Resort Activities</h3>

                  <a
                    href="/activities"
                    className="offers-hero-primary"
                  >

                    Explore Activities →

                  </a>

                </div>

              </article>

              <article className="activity-offer-card">

                <img
                  src="/images/activities/hero/hero-03.jpg"
                  alt="DNC Shevaroys resort aerial view"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>

                    PLAN YOUR JOURNEY

                  </span>

                  <h3>Resort Location</h3>

                  <a
                    href="/location"
                    className="offers-hero-primary"
                  >

                    Get Directions →

                  </a>

                </div>

              </article>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="offers-contact-section">

          <div className="offers-container">

            <div className="offers-contact-card">

              <div className="offers-contact-content">

                <span className="section-eyebrow">

                  WE ARE HERE TO HELP

                </span>

                <h2>Plan Your Yercaud Adventure</h2>

                <p>

                  Contact our resort team for
                  assistance with nearby attractions,
                  travel arrangements and local
                  sightseeing information.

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

        {/* FINAL BOOKING CTA */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={heroImage}
              alt="Scenic hills and reservoir near Yercaud"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR YERCAUD GETAWAY AWAITS

              </span>

              <h2>Stay Close to Nature</h2>

              <p>

                Discover the beautiful surroundings
                of Yercaud with a stay at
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

      {/* FULLSCREEN PHOTO VIEWER */}

      <AttractionGallery
        images={filteredAttractions}
        index={selectedIndex}
        setIndex={setSelectedIndex}
        onClose={closePhoto}
      />

    </>

  );

}

export default Attractions;
