import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM LOCATION PAGE
================================================== */

const imageRoot = "/images";

const resortAddress =
  "No. 1, Government Hospital Road, Yercaud, Salem, Tamil Nadu - 636601";

const resortEmail =
  "reservations@hotelshevaroys.com";

const resortPhone = "+919944999599";

const resortPhone2 = "+917449040100";

/* ==================================================
   ORIGINAL LOCATION DATA
================================================== */

const locations = [

  {
    id: "hotel",
    name: "DNC Shevaroys Resorts & Spa, Yercaud",
    category: "Hotel",
    latitude: 11.782064723184726,
    longitude: 78.21261543527613,
    image: `${imageRoot}/activities/hero/hero-03.jpg`,
    address: resortAddress
  },

  {
    id: "yercaud-bus-stand",
    name: "Yercaud Bus Stand",
    category: "Travel Hubs",
    latitude: 11.776564,
    longitude: 78.2089316,
    image: `${imageRoot}/location/yercaud-bus-stand.jpg`
  },

  {
    id: "salem-railway-station",
    name: "Salem Railway Station",
    category: "Travel Hubs",
    latitude: 11.670798,
    longitude: 78.113546,
    image: `${imageRoot}/location/salem-railway-station.jpg`
  },

  {
    id: "salem-airport",
    name: "Salem Airport",
    category: "Travel Hubs",
    latitude: 11.7826426,
    longitude: 78.0618676,
    image: `${imageRoot}/location/salem-airport.jpg`
  },

  {
    id: "yercaud-lake",
    name: "Yercaud Lake & Boat House",
    category: "Tourist Attractions",
    latitude: 11.7841942,
    longitude: 78.2082454,
    image: `${imageRoot}/attractions/emerald-lake.jpg`
  },

  {
    id: "anna-park",
    name: "Anna Park, Yercaud",
    category: "Tourist Attractions",
    latitude: 11.7849976,
    longitude: 78.2115294,
    image: `${imageRoot}/attractions/anna-park.jpg`
  },

  {
    id: "gents-seat",
    name: "Gents Seat View Point",
    category: "Tourist Attractions",
    latitude: 11.773569,
    longitude: 78.1993361,
    image: `${imageRoot}/location/gents-seat.jpg`
  },

  {
    id: "pagoda-park",
    name: "Pagoda Park",
    category: "Tourist Attractions",
    latitude: 11.7800413,
    longitude: 78.2173803,
    image: `${imageRoot}/attractions/pagoda-view-point.jpg`
  },

  {
    id: "ladies-seat",
    name: "Ladies Seat View Point",
    category: "Tourist Attractions",
    latitude: 11.7718842,
    longitude: 78.2006345,
    image: `${imageRoot}/attractions/ladies-seat.jpg`
  },

  {
    id: "sky-park",
    name: "Sky Park",
    category: "Tourist Attractions",
    latitude: 11.7769429,
    longitude: 78.2221654,
    image: `${imageRoot}/location/sky-park.jpg`
  },

  {
    id: "elephant-mountain",
    name: "Yercaud Elephant Mountain View",
    category: "Tourist Attractions",
    latitude: 11.7627055,
    longitude: 78.20462309999999,
    image: `${imageRoot}/activities/elephant-rock-trek.jpg`
  },

  {
    id: "kiliyur-falls",
    name: "Kiliyur Falls",
    category: "Tourist Attractions",
    latitude: 11.7960413,
    longitude: 78.2011563,
    image: `${imageRoot}/location/kiliyur-falls.jpg`
  },

  {
    id: "peeku-park",
    name: "Peeku Park",
    category: "Tourist Attractions",
    latitude: 11.7718618,
    longitude: 78.23428059999999,
    image: `${imageRoot}/location/peeku-park.jpg`
  },

  {
    id: "shevaroyan-temple",
    name: "Shevaroyan Temple",
    category: "Tourist Attractions",
    latitude: 11.815033,
    longitude: 78.217997,
    image: `${imageRoot}/attractions/shevaroyan-temple.jpg`
  },

  {
    id: "annamalaiar-temple",
    name: "Sri Annamalaiar Temple",
    category: "Tourist Attractions",
    latitude: 11.7889753,
    longitude: 78.2401921,
    image: `${imageRoot}/location/annamalaiar-temple.jpg`
  },

  {
    id: "manjakuttai",
    name: "Manjakuttai View Point",
    category: "Tourist Attractions",
    latitude: 11.8176554,
    longitude: 78.2407444,
    image: `${imageRoot}/location/manjakuttai-view-point.jpg`
  },

  {
    id: "karadiyur",
    name: "Karadiyur View Point",
    category: "Tourist Attractions",
    latitude: 11.8385915,
    longitude: 78.1896828,
    image: `${imageRoot}/location/karadiyur-view-point.jpg`
  }

];

const categories = [
  "Hotel",
  "Travel Hubs",
  "Tourist Attractions"
];

const hotel = locations[0];

/* ==================================================
   MAP UTILITIES
================================================== */

function getCoordinates(place) {

  return `${place.latitude},${place.longitude}`;

}

function getLocationById(id) {

  return locations.find(
    place => place.id === id
  );

}

function getMapEmbed(place, mapType) {

  const coordinates = encodeURIComponent(
    getCoordinates(place)
  );

  const zoom = place.id === "hotel"
    ? 16
    : 15;

  const type = mapType === "satellite"
    ? "k"
    : "m";

  return (
    "https://maps.google.com/maps" +
    `?q=${coordinates}` +
    `&z=${zoom}` +
    `&t=${type}` +
    "&output=embed"
  );

}

function getMapSearch(place) {

  return (
    "https://www.google.com/maps/search/?api=1" +
    `&query=${encodeURIComponent(
      getCoordinates(place)
    )}`
  );

}

function getDirections(
  from,
  to,
  mode = "driving"
) {

  return (
    "https://www.google.com/maps/dir/?api=1" +
    `&origin=${encodeURIComponent(
      getCoordinates(from)
    )}` +
    `&destination=${encodeURIComponent(
      getCoordinates(to)
    )}` +
    `&travelmode=${mode}`
  );

}

async function copyText(value) {

  if (
    !navigator.clipboard ||
    !window.isSecureContext
  ) {

    throw new Error(
      "Clipboard is unavailable."
    );

  }

  await navigator.clipboard.writeText(value);

}

/* ==================================================
   REUSABLE LOCATION ICONS
================================================== */

function LocationIcon({
  type,
  size = 24
}) {

  const paths = {

    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),

    hotel: (
      <>
        <path d="M3 21h18M5 21V3h14v18M9 21v-5h6v5M8 7h2M14 7h2M8 11h2M14 11h2" />
      </>
    ),

    bus: (
      <>
        <rect
          x="4"
          y="3"
          width="16"
          height="16"
          rx="3"
        />
        <path d="M4 11h16M7 19v2M17 19v2M8 15h1M15 15h1" />
      </>
    ),

    train: (
      <>
        <rect
          x="5"
          y="3"
          width="14"
          height="15"
          rx="4"
        />
        <path d="M5 10h14M8 15h1M15 15h1M9 18l-3 4M15 18l3 4" />
      </>
    ),

    plane: (
      <path d="m22 2-7 20-4-9-9-4 20-7Z" />
    ),

    mountain: (
      <path d="m2 20 7-12 4 6 3-4 6 10Z" />
    ),

    directions: (
      <path d="m3 11 18-8-8 18-2-8Z" />
    ),

    swap: (
      <>
        <path d="M7 3v18M3 7l4-4 4 4M17 21V3M13 17l4 4 4-4" />
      </>
    ),

    car: (
      <>
        <path d="m5 11 2-6h10l2 6M3 11h18v8H3ZM6 19v2M18 19v2M6 15h2M16 15h2" />
      </>
    ),

    walking: (
      <>
        <circle cx="13" cy="4" r="2" />
        <path d="m9 21 3-7-3-4 3-3 4 4h4M12 14l5 7M9 10l-5 4" />
      </>
    ),

    phone: (
      <path d="M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4c0 1-1 2-2 2C9 21 3 15 3 5c0-1 1-2 2-2Z" />
    ),

    mail: (
      <>
        <rect
          x="3"
          y="5"
          width="18"
          height="14"
          rx="2"
        />
        <path d="m3 7 9 6 9-6" />
      </>
    ),

    copy: (
      <>
        <rect
          x="8"
          y="8"
          width="13"
          height="13"
          rx="2"
        />
        <path d="M16 8V3H3v13h5" />
      </>
    ),

    map: (
      <path d="m3 5 6-3 6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17M15 5v17" />
    ),

    satellite: (
      <>
        <path d="m8 4 12 12M4 8l12 12M3 3l6 2-4 4-2-6ZM21 21l-6-2 4-4 2 6Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),

    check: (
      <path d="m4 12 5 5L20 6" />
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

function getPlaceIcon(place) {

  if (place.category === "Hotel") {
    return "hotel";
  }

  if (place.id === "salem-airport") {
    return "plane";
  }

  if (
    place.id === "salem-railway-station"
  ) {
    return "train";
  }

  if (place.category === "Travel Hubs") {
    return "bus";
  }

  return "mountain";

}

/* ==================================================
   LOCATION HERO
================================================== */

function LocationHero() {

  const [loaded, setLoaded] =
    useState(false);

  return (

    <section className="offers-hero location-hero">

      <img
        src={hotel.image}
        alt="Aerial view of DNC Shevaroys Resorts and Spa"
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
            Location
          </span>

        </nav>

        <span className="offers-hero-eyebrow">

          YOUR JOURNEY BEGINS HERE

        </span>

        <h1>Find Us in Yercaud</h1>

        <div className="offers-hero-divider" />

        <p>

          Discover your perfect hill station
          getaway at DNC Shevaroys Resorts & Spa.

        </p>

        <div className="offers-hero-actions">

          <a
            href="#location-map"
            className="offers-hero-primary"
          >

            Explore Location ↓

          </a>

          <a
            href={getMapSearch(hotel)}
            target="_blank"
            rel="noopener noreferrer"
            className="offers-hero-secondary"
          >

            Open Google Maps ↗

          </a>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   LOCATION CATEGORY SIDEBAR
================================================== */

function LocationSidebar({
  category,
  setCategory,
  selectedId,
  onSelect
}) {

  const filteredLocations = locations.filter(
    place => place.category === category
  );

  return (

    <aside className="location-map-sidebar">

      <div className="location-sidebar-heading">

        <span className="section-eyebrow">

          EXPLORE THE AREA

        </span>

        <h3>Nearby Locations</h3>

        <p>

          Select a place to view its location
          on the map.

        </p>

      </div>

      <div className="location-category-tabs">

        {categories.map(item => {

          const count = locations.filter(
            place => place.category === item
          ).length;

          return (

            <button
              key={item}
              type="button"
              className={`location-category-button ${
                category === item
                  ? "active"
                  : ""
              }`}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >

              <span>{item}</span>

              <span className="location-category-count">

                {count}

              </span>

            </button>

          );

        })}

      </div>

      <div className="location-place-list">

        {filteredLocations.map(place => (

          <button
            key={place.id}
            type="button"
            className={`location-place-button ${
              selectedId === place.id
                ? "active"
                : ""
            }`}
            aria-pressed={
              selectedId === place.id
            }
            onClick={() => onSelect(place.id)}
          >

            <span className="location-place-icon">

              <LocationIcon
                type={getPlaceIcon(place)}
                size={21}
              />

            </span>

            <span className="location-place-name">

              {place.name}

            </span>

            <span aria-hidden="true">

              ›

            </span>

          </button>

        ))}

      </div>

    </aside>

  );

}

/* ==================================================
   INTERACTIVE GOOGLE MAP
================================================== */

function LocationMap({
  selected,
  onDetails
}) {

  const [mapType, setMapType] =
    useState("roadmap");

  const [loaded, setLoaded] =
    useState(false);

  const embedUrl = getMapEmbed(
    selected,
    mapType
  );

  useEffect(() => {

    setLoaded(false);

  }, [embedUrl]);

  return (

    <div className="location-map-panel">

      <div className="location-map-toolbar">

        <div className="location-map-selected">

          <LocationIcon type="location" />

          <div>

            <span>SELECTED LOCATION</span>

            <strong>{selected.name}</strong>

          </div>

        </div>

        <div className="location-map-types">

          <button
            type="button"
            className={
              mapType === "roadmap"
                ? "active"
                : ""
            }
            aria-pressed={
              mapType === "roadmap"
            }
            onClick={() =>
              setMapType("roadmap")
            }
          >

            <LocationIcon
              type="map"
              size={17}
            />

            Map

          </button>

          <button
            type="button"
            className={
              mapType === "satellite"
                ? "active"
                : ""
            }
            aria-pressed={
              mapType === "satellite"
            }
            onClick={() =>
              setMapType("satellite")
            }
          >

            <LocationIcon
              type="satellite"
              size={17}
            />

            Satellite

          </button>

        </div>

      </div>

      <div className="location-map-frame">

        {!loaded && (

          <div
            className="location-map-loading"
            role="status"
          >

            <div className="location-map-spinner" />

            <span>Loading map...</span>

          </div>

        )}

        <iframe
          key={embedUrl}
          src={embedUrl}
          title={`Google Maps - ${selected.name}`}
          width="100%"
          height="520"
          allowFullScreen
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setLoaded(true)}
          style={{
            border: 0,
            display: "block"
          }}
        />

      </div>

      <div className="location-map-actions">

        <button
          type="button"
          className="premium-offer-action-button"
          onClick={onDetails}
        >

          Get Details ↓

        </button>

        <a
          href={getMapSearch(selected)}
          target="_blank"
          rel="noopener noreferrer"
          className="premium-offer-details-button"
        >

          Open Google Maps ↗

        </a>

      </div>

      <p className="location-map-notice">

        Map displays the selected location.
        An internet connection is required
        to load Google Maps.

      </p>

    </div>

  );

}

/* ==================================================
   SELECTED LOCATION DETAILS
================================================== */

function LocationDetails({
  place,
  detailsRef,
  onPlanRoute
}) {

  const [copyStatus, setCopyStatus] =
    useState("");

  useEffect(() => {

    setCopyStatus("");

  }, [place.id]);

  async function handleCopy() {

    try {

      await copyText(
        place.address ||
        getCoordinates(place)
      );

      setCopyStatus("Copied successfully");

    } catch {

      setCopyStatus(
        "Unable to copy. Please select the displayed text."
      );

    }

  }

  return (

    <section
      ref={detailsRef}
      id="location-details"
      className="location-selected-details"
    >

      <div className="location-details-image">

        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          decoding="async"
        />

      </div>

      <div className="location-details-content">

        <span className="section-eyebrow">

          {place.category}

        </span>

        <h2>{place.name}</h2>

        <div className="dining-divider" />

        {place.address && (

          <div className="location-address-line">

            <LocationIcon type="location" />

            <p>{place.address}</p>

          </div>

        )}

        <div className="location-coordinates">

          <div>

            <span>LATITUDE</span>

            <strong>

              {place.latitude.toFixed(6)}

            </strong>

          </div>

          <div>

            <span>LONGITUDE</span>

            <strong>

              {place.longitude.toFixed(6)}

            </strong>

          </div>

        </div>

        <div className="location-details-actions">

          <button
            type="button"
            className="premium-offer-action-button"
            onClick={() => onPlanRoute(place)}
          >

            <LocationIcon
              type="directions"
              size={18}
            />

            Plan Route

          </button>

          <button
            type="button"
            className="premium-offer-details-button"
            onClick={handleCopy}
          >

            <LocationIcon
              type="copy"
              size={18}
            />

            {place.address
              ? "Copy Address"
              : "Copy Coordinates"}

          </button>

        </div>

        {copyStatus && (

          <p
            className="location-copy-status"
            role="status"
          >

            {copyStatus}

          </p>

        )}

      </div>

    </section>

  );

}

/* ==================================================
   ROUTE PLANNER
================================================== */

function RoutePlanner({
  fromId,
  setFromId,
  toId,
  setToId,
  plannerRef
}) {

  const [mode, setMode] =
    useState("driving");

  const [error, setError] =
    useState("");

  const from = getLocationById(fromId);

  const to = getLocationById(toId);

  useEffect(() => {

    setError("");

  }, [fromId, toId]);

  const modes = [

    {
      id: "driving",
      name: "Driving",
      icon: "car"
    },

    {
      id: "walking",
      name: "Walking",
      icon: "walking"
    },

    {
      id: "transit",
      name: "Public Transport",
      icon: "bus"
    }

  ];

  function swapLocations() {

    setFromId(toId);

    setToId(fromId);

  }

  function handleDirections(event) {

    event.preventDefault();

    if (!from || !to) {

      setError(
        "Please select both locations."
      );

      return;

    }

    if (fromId === toId) {

      setError(
        "Starting point and destination must be different."
      );

      return;

    }

    window.open(
      getDirections(from, to, mode),
      "_blank",
      "noopener,noreferrer"
    );

  }

  return (

    <section
      ref={plannerRef}
      id="location-route-planner"
      className="location-route-section"
    >

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            PLAN YOUR JOURNEY

          </span>

          <h2>Get Directions</h2>

          <div className="offers-section-divider" />

          <p>

            Choose your starting point,
            destination and preferred mode
            of transport.

          </p>

        </div>

        <div className="location-route-layout">

          <form
            className="location-route-form"
            onSubmit={handleDirections}
          >

            <div className="location-route-field">

              <label htmlFor="route-from">

                From

              </label>

              <select
                id="route-from"
                value={fromId}
                onChange={event =>
                  setFromId(event.target.value)
                }
                required
              >

                {categories.map(category => (

                  <optgroup
                    key={category}
                    label={category}
                  >

                    {locations
                      .filter(
                        place =>
                          place.category === category
                      )
                      .map(place => (

                        <option
                          key={place.id}
                          value={place.id}
                        >

                          {place.name}

                        </option>

                      ))}

                  </optgroup>

                ))}

              </select>

            </div>

            <div className="location-swap-row">

              <button
                type="button"
                className="location-swap-button"
                aria-label="Swap starting point and destination"
                onClick={swapLocations}
              >

                <LocationIcon
                  type="swap"
                  size={21}
                />

                Swap Locations

              </button>

            </div>

            <div className="location-route-field">

              <label htmlFor="route-to">

                To

              </label>

              <select
                id="route-to"
                value={toId}
                onChange={event =>
                  setToId(event.target.value)
                }
                required
              >

                {categories.map(category => (

                  <optgroup
                    key={category}
                    label={category}
                  >

                    {locations
                      .filter(
                        place =>
                          place.category === category
                      )
                      .map(place => (

                        <option
                          key={place.id}
                          value={place.id}
                        >

                          {place.name}

                        </option>

                      ))}

                  </optgroup>

                ))}

              </select>

            </div>

            <div className="location-travel-modes">

              <span className="location-field-label">

                Travel Mode

              </span>

              <div className="location-mode-buttons">

                {modes.map(item => (

                  <button
                    key={item.id}
                    type="button"
                    className={`location-mode-button ${
                      mode === item.id
                        ? "active"
                        : ""
                    }`}
                    aria-pressed={
                      mode === item.id
                    }
                    onClick={() => setMode(item.id)}
                  >

                    <LocationIcon
                      type={item.icon}
                      size={25}
                    />

                    <span>{item.name}</span>

                  </button>

                ))}

              </div>

            </div>

            {error && (

              <p
                className="location-form-error"
                role="alert"
              >

                {error}

              </p>

            )}

            <button
              type="submit"
              className="premium-offer-action-button location-route-submit"
            >

              <LocationIcon
                type="directions"
                size={20}
              />

              Get Directions ↗

            </button>

            <p className="location-route-notice">

              Opens Google Maps in a new tab
              for route information, available
              transport options and current
              travel estimates.

            </p>

          </form>

          {/* ROUTE SUMMARY */}

          <aside className="location-route-preview">

            <span className="section-eyebrow">

              YOUR SELECTED JOURNEY

            </span>

            <h3>Route Overview</h3>

            {from && to && (

              <>

                <div className="location-route-point">

                  <img
                    src={from.image}
                    alt={from.name}
                    loading="lazy"
                  />

                  <div>

                    <span>STARTING POINT</span>

                    <h4>{from.name}</h4>

                  </div>

                </div>

                <div className="location-route-connector">

                  <LocationIcon
                    type={
                      mode === "walking"
                        ? "walking"
                        : mode === "transit"
                          ? "bus"
                          : "car"
                    }
                  />

                  <span>

                    {modes.find(
                      item => item.id === mode
                    )?.name}

                  </span>

                </div>

                <div className="location-route-point">

                  <img
                    src={to.image}
                    alt={to.name}
                    loading="lazy"
                  />

                  <div>

                    <span>DESTINATION</span>

                    <h4>{to.name}</h4>

                  </div>

                </div>

              </>

            )}

            <p className="location-preview-notice">

              Actual road distance and travel
              duration are available in
              Google Maps. Route availability
              depends on local conditions.

            </p>

          </aside>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   RESORT CONTACT INFORMATION
================================================== */

function ResortContact() {

  const [copyStatus, setCopyStatus] =
    useState("");

  async function copyAddress() {

    try {

      await copyText(resortAddress);

      setCopyStatus("Address copied!");

    } catch {

      setCopyStatus(
        "Please select and copy the address manually."
      );

    }

  }

  return (

    <section className="location-contact-section">

      <div className="offers-container">

        <div className="location-contact-layout">

          <div className="location-contact-image">

            <img
              src="/images/gallery/exterior/facade.jpg"
              alt="DNC Shevaroys Resorts and Spa facade"
              loading="lazy"
              decoding="async"
            />

          </div>

          <div className="location-contact-content">

            <span className="section-eyebrow">

              WE LOOK FORWARD TO WELCOMING YOU

            </span>

            <h2>Contact Our Resort</h2>

            <div className="dining-divider" />

            <div className="location-contact-item">

              <div className="location-contact-icon">

                <LocationIcon type="location" />

              </div>

              <div>

                <span>RESORT ADDRESS</span>

                <p>{resortAddress}</p>

                <button
                  type="button"
                  className="location-copy-button"
                  onClick={copyAddress}
                >

                  <LocationIcon
                    type="copy"
                    size={15}
                  />

                  Copy Address

                </button>

                {copyStatus && (

                  <p
                    className="location-copy-status"
                    role="status"
                  >

                    {copyStatus}

                  </p>

                )}

              </div>

            </div>

            <div className="location-contact-item">

              <div className="location-contact-icon">

                <LocationIcon type="phone" />

              </div>

              <div>

                <span>CONTACT NUMBERS</span>

                <a href={`tel:${resortPhone}`}>

                  +91 99449 99599

                </a>

                <a href={`tel:${resortPhone2}`}>

                  +91 74490 40100

                </a>

              </div>

            </div>

            <div className="location-contact-item">

              <div className="location-contact-icon">

                <LocationIcon type="mail" />

              </div>

              <div>

                <span>EMAIL ADDRESS</span>

                <a href={`mailto:${resortEmail}`}>

                  {resortEmail}

                </a>

              </div>

            </div>

            <div className="location-contact-buttons">

              <a
                href={getMapSearch(hotel)}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-offer-action-button"
              >

                Get Directions ↗

              </a>

              <a
                href="/contact-us"
                className="premium-offer-details-button"
              >

                Contact Us →

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   MAIN LOCATION PAGE
================================================== */

function Location() {

  const [category, setCategory] =
    useState("Hotel");

  const [selectedId, setSelectedId] =
    useState("hotel");

  const [fromId, setFromId] =
    useState("salem-railway-station");

  const [toId, setToId] =
    useState("hotel");

  const detailsRef = useRef(null);

  const plannerRef = useRef(null);

  const selected =
    getLocationById(selectedId) || hotel;

  useEffect(() => {

    document.title =
      "Location & Directions | DNC Shevaroys Resorts & Spa";

  }, []);

  function scrollToSection(ref) {

    const reducedMotion =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    ref.current?.scrollIntoView({

      behavior: reducedMotion
        ? "auto"
        : "smooth",

      block: "start"

    });

  }

  function handleCategoryChange(value) {

    setCategory(value);

    const firstPlace = locations.find(
      place => place.category === value
    );

    if (firstPlace) {

      setSelectedId(firstPlace.id);

    }

  }

  function handlePlanRoute(place) {

    if (place.id === "hotel") {

      setFromId("salem-railway-station");

      setToId("hotel");

    } else if (
      place.category === "Travel Hubs"
    ) {

      setFromId(place.id);

      setToId("hotel");

    } else {

      setFromId("hotel");

      setToId(place.id);

    }

    scrollToSection(plannerRef);

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-location-page">

        {/* HERO SECTION */}

        <LocationHero />

        {/* LOCATION EXPLORER */}

        <section
          id="location-map"
          className="location-explorer-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER OUR SURROUNDINGS

              </span>

              <h2>Explore Our Location</h2>

              <div className="offers-section-divider" />

              <p>

                Find our resort, nearby transport
                hubs and popular tourist
                destinations in Yercaud.

              </p>

            </div>

            {/* LOCATION STATISTICS */}

            <div className="location-statistics-grid">

              {categories.map(item => (

                <button
                  key={item}
                  type="button"
                  className={`location-stat-card ${
                    category === item
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    handleCategoryChange(item)
                  }
                  aria-pressed={
                    category === item
                  }
                >

                  <div className="location-stat-icon">

                    <LocationIcon
                      type={
                        item === "Hotel"
                          ? "hotel"
                          : item === "Travel Hubs"
                            ? "bus"
                            : "mountain"
                      }
                      size={30}
                    />

                  </div>

                  <strong>

                    {locations.filter(
                      place =>
                        place.category === item
                    ).length}

                  </strong>

                  <span>{item}</span>

                </button>

              ))}

            </div>

            {/* INTERACTIVE MAP AND SIDEBAR */}

            <div className="location-explorer-layout">

              <LocationSidebar
                category={category}
                setCategory={handleCategoryChange}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />

              <LocationMap
                selected={selected}
                onDetails={() =>
                  scrollToSection(detailsRef)
                }
              />

            </div>

            {/* SELECTED PLACE INFORMATION */}

            <LocationDetails
              place={selected}
              detailsRef={detailsRef}
              onPlanRoute={handlePlanRoute}
            />

          </div>

        </section>

        {/* ROUTE PLANNER */}

        <RoutePlanner
          fromId={fromId}
          setFromId={setFromId}
          toId={toId}
          setToId={setToId}
          plannerRef={plannerRef}
        />

        {/* RESORT CONTACT */}

        <ResortContact />

        {/* EXPLORE NEARBY ATTRACTIONS */}

        <section className="activity-offers-section location-explore-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER MORE

              </span>

              <h2>Explore Yercaud & Beyond</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="activity-offers-grid">

              <article className="activity-offer-card">

                <img
                  src="/images/attractions/emerald-lake.jpg"
                  alt="Yercaud Emerald Lake"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>EXPLORE THE HILLS</span>

                  <h3>Nearby Attractions</h3>

                  <a
                    href="/attractions"
                    className="offers-hero-primary"
                  >

                    Explore Attractions →

                  </a>

                </div>

              </article>

              <article className="activity-offer-card">

                <img
                  src="/images/activities/jeep-safari.jpg"
                  alt="Jeep safari experience"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>MAKE EVERY MOMENT COUNT</span>

                  <h3>Resort Activities</h3>

                  <a
                    href="/activities"
                    className="offers-hero-primary"
                  >

                    Discover Activities →

                  </a>

                </div>

              </article>

            </div>

          </div>

        </section>

        {/* FINAL BOOKING CTA */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={hotel.image}
              alt="DNC Shevaroys resort surroundings"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR NEXT GETAWAY AWAITS

              </span>

              <h2>We Will See You in Yercaud</h2>

              <p>

                Discover comfort, relaxation
                and memorable experiences at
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

    </>

  );

}

export default Location;
