import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM ACTIVITIES PAGE
================================================== */

const imageRoot = "/images/activities";

const heroImages = [
  `${imageRoot}/hero/hero-01.jpg`,
  `${imageRoot}/hero/hero-02.jpg`,
  `${imageRoot}/hero/hero-03.jpg`
];

/* ==================================================
   ORIGINAL ACTIVITY DATA
================================================== */

const activities = [

  {
    id: "plantation-walk",
    name: "Plantation Walk",
    category: "Nature",
    timing: "Daily at 7:30 AM",
    charge: "Enquire",
    description:
      "A morning walk through coffee and pepper plantations surrounded by greenery.",
    image: `${imageRoot}/plantation-walk.jpg`
  },

  {
    id: "lake-hike",
    name: "Lake Hike",
    category: "Nature",
    timing: "Daily at 4:00 PM",
    charge: "Free",
    description:
      "Enjoy a scenic walk to the lake, located approximately 100 metres from the resort.",
    image: `${imageRoot}/lake-hike.jpg`
  },

  {
    id: "jeep-safari",
    name: "Jeep Safari",
    category: "Adventure",
    timing: "Daily, 5:30 AM – 10:00 PM",
    charge: "Paid",
    description:
      "Explore 100 acres of plantation by jeep, with viewpoints, streams and opportunities to observe wildlife.",
    image: `${imageRoot}/jeep-safari.jpg`,
    offer:
      "/offers/10-discount-on-jeep-safari"
  },

  {
    id: "waterfall-trek",
    name: "Waterfall Trek",
    category: "Adventure",
    timing: "Daily, 6:00 AM – 4:00 PM",
    charge: "Paid",
    description:
      "Discover a secluded private waterfall on a memorable nature trek.",
    image: `${imageRoot}/waterfall-trek.jpg`,
    offer:
      "/offers/waterfall-trek-package"
  },

  {
    id: "paintball",
    name: "Paintball",
    category: "Adventure",
    timing: "Daily, 9:00 AM – 5:00 PM",
    charge: "Paid",
    description:
      "Challenge friends, family or colleagues to an exciting outdoor team game.",
    image: `${imageRoot}/paintball.jpg`
  },

  {
    id: "fire-show",
    name: "Fire Show",
    category: "Entertainment",
    timing: "Friday & Saturday, 8:00 PM",
    charge: "Free",
    description:
      "Enjoy a live fire performance accompanied by music.",
    image: `${imageRoot}/fire-show.jpg`
  },

  {
    id: "magic-show",
    name: "Magic Show",
    category: "Entertainment",
    timing: "Weekends at 7:00 PM",
    charge: "Free",
    condition: "Subject to resort occupancy.",
    description:
      "Experience an evening of entertaining illusions and magic tricks.",
    image: `${imageRoot}/magic-show.jpg`
  },

  {
    id: "bonfire-night",
    name: "Bonfire Night",
    category: "Entertainment",
    timing: "Subject to availability",
    charge: "Enquire",
    description:
      "Spend a cosy evening around a bonfire with your friends and family.",
    image: `${imageRoot}/bonfire-night.jpg`
  },

  {
    id: "cycle-rides",
    name: "Cycle Rides",
    category: "Nature",
    timing: "Contact the resort for timings",
    charge: "Free",
    description:
      "Explore the resort surroundings at your own pace with complimentary bicycles.",
    image: `${imageRoot}/cycle-rides.jpg`
  },

  {
    id: "birds-swan-feeding",
    name: "Birds and Swan Feeding",
    category: "Nature",
    timing: "Daily",
    charge: "Free",
    description:
      "Meet and feed the resort's resident birds, ducks and swans.",
    image: `${imageRoot}/birds-swan-feeding.jpg`
  },

  {
    id: "elephant-rock-trek",
    name: "Elephant Rock Trek",
    category: "Adventure",
    timing: "Contact the resort for timings",
    charge: "Free",
    condition:
      "Transportation to the starting point is not included. Confirm trekking conditions with the resort.",
    description:
      "Trek towards the Elephant Rock formation, whose peak rises approximately 120 feet.",
    image: `${imageRoot}/elephant-rock-trek.jpg`
  }

];

const categories = [
  "All Activities",
  "Nature",
  "Adventure",
  "Entertainment"
];

const chargeFilters = [
  "All Charges",
  "Free",
  "Paid",
  "Enquire"
];

/* ==================================================
   REUSABLE ACTIVITY ICONS
================================================== */

function ActivityIcon({ type }) {

  const paths = {

    Nature: (
      <>
        <path d="M20 4C9 3 4 8 5 15c7 4 15-1 15-11Z" />
        <path d="M4 21 15 10" />
      </>
    ),

    Adventure: (
      <>
        <path d="m2 20 7-12 4 6 3-4 6 10Z" />
        <path d="m7 11 2 2 2-2" />
      </>
    ),

    Entertainment: (
      <>
        <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z" />
      </>
    ),

    Clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    Expand: (
      <path d="M8 3H3v5M16 3h5v5M21 16v5h-5M3 16v5h5" />
    )

  };

  return (

    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >

      {paths[type] || paths.Nature}

    </svg>

  );

}

/* ==================================================
   AUTOMATIC HERO BACKGROUND SLIDESHOW
================================================== */

function ActivitiesHero() {

  const [currentImage, setCurrentImage] =
    useState(0);

  const [playing, setPlaying] =
    useState(true);

  const [reduceMotion, setReduceMotion] =
    useState(false);

  const [hovered, setHovered] =
    useState(false);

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

  useEffect(() => {

    if (!playing || reduceMotion || hovered) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setCurrentImage(previous =>
          (previous + 1) % heroImages.length
        );

      }

    }, 5000);

    return () => window.clearInterval(timer);

  }, [playing, reduceMotion, hovered]);

  function previousImage() {

    setCurrentImage(previous =>
      (previous - 1 + heroImages.length) %
      heroImages.length
    );

  }

  function nextImage() {

    setCurrentImage(previous =>
      (previous + 1) % heroImages.length
    );

  }

  return (

    <section
      className="offers-hero activities-hero"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >

      <div className="activities-hero-slides">

        {heroImages.map((image, index) => (

          <img
            key={image}
            src={image}
            alt={`DNC Shevaroys resort scenery ${index + 1}`}
            className={`activities-hero-slide ${
              currentImage === index
                ? "active"
                : ""
            }`}
            fetchPriority={
              index === 0 ? "high" : "auto"
            }
            decoding="async"
            aria-hidden={index !== currentImage}
          />

        ))}

      </div>

      <div className="offers-hero-overlay" />

      <div className="offers-hero-content">

        <nav
          className="offers-breadcrumb"
          aria-label="Breadcrumb"
        >

          <a href="/">Home</a>

          <span aria-hidden="true">/</span>

          <span aria-current="page">

            Activities

          </span>

        </nav>

        <span className="offers-hero-eyebrow">

          DISCOVER • EXPLORE • EXPERIENCE

        </span>

        <h1>Activities & Experiences</h1>

        <div className="offers-hero-divider" />

        <p>

          Hop, Hike, Ride & Unwind in Yercaud Style!

        </p>

        <div className="offers-hero-actions">

          <a
            href="#activity-collection"
            className="offers-hero-primary"
          >

            Explore Activities ↓

          </a>

          <a
            href="#activity-enquiry"
            className="offers-hero-secondary"
          >

            Enquire Now →

          </a>

        </div>

      </div>

      <button
        type="button"
        className="dining-slider-arrow dining-prev activities-hero-arrow"
        onClick={previousImage}
        aria-label="Previous hero image"
      >

        ‹

      </button>

      <button
        type="button"
        className="dining-slider-arrow dining-next activities-hero-arrow"
        onClick={nextImage}
        aria-label="Next hero image"
      >

        ›

      </button>

      <div className="activities-hero-controls">

        {heroImages.map((image, index) => (

          <button
            key={image}
            type="button"
            className={`activities-hero-dot ${
              currentImage === index
                ? "active"
                : ""
            }`}
            onClick={() =>
              setCurrentImage(index)
            }
            aria-label={`Show banner ${index + 1}`}
            aria-pressed={currentImage === index}
          />

        ))}

        <button
          type="button"
          className="activities-hero-pause"
          disabled={reduceMotion}
          onClick={() =>
            setPlaying(previous => !previous)
          }
          aria-label={
            playing
              ? "Pause hero slideshow"
              : "Play hero slideshow"
          }
        >

          {reduceMotion
            ? "Manual"
            : playing
              ? "Ⅱ"
              : "▶"}

        </button>

      </div>

    </section>

  );

}

/* ==================================================
   ACTIVITY CATEGORY SUMMARY
================================================== */

function ActivityCategories({ onSelect }) {

  const groups = [
    {
      name: "Nature",
      title: "Nature Experiences",
      description:
        "Discover plantations, lakes and the resort's natural surroundings."
    },
    {
      name: "Adventure",
      title: "Adventure Activities",
      description:
        "Explore scenic trails and exciting outdoor experiences."
    },
    {
      name: "Entertainment",
      title: "Entertainment",
      description:
        "Enjoy memorable evenings and family entertainment."
    }
  ];

  return (

    <section className="activity-intro-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            EXPERIENCES FOR EVERYONE

          </span>

          <h2>Discover Yercaud Your Way</h2>

          <div className="offers-section-divider" />

          <p>

            Explore nature, enjoy outdoor adventures
            and spend memorable moments together.

          </p>

        </div>

        <div className="activity-category-grid">

          {groups.map(group => (

            <button
              key={group.name}
              type="button"
              className="activity-category-card"
              onClick={() => onSelect(group.name)}
            >

              <div className="activity-category-icon">

                <ActivityIcon type={group.name} />

              </div>

              <span className="section-eyebrow">

                {
                  activities.filter(
                    item => item.category === group.name
                  ).length
                } Experiences

              </span>

              <h3>{group.title}</h3>

              <p>{group.description}</p>

              <span className="activity-category-link">

                Explore Activities →

              </span>

            </button>

          ))}

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   ACTIVITY CARD
================================================== */

function ActivityCard({
  activity,
  onEnquire,
  onPreview
}) {

  return (

    <article className="premium-activity-card">

      <div className="activity-card-image">

        <img
          src={activity.image}
          alt={activity.name}
          loading="lazy"
          decoding="async"
        />

        <div className="activity-image-overlay" />

        <span className="activity-card-category">

          {activity.category}

        </span>

        <span
          className={`activity-charge-badge ${
            activity.charge.toLowerCase()
          }`}
        >

          {activity.charge === "Free"
            ? "Complimentary"
            : activity.charge === "Paid"
              ? "Paid Activity"
              : "Enquire for Details"}

        </span>

        <button
          type="button"
          className="dining-fullscreen-button"
          onClick={() => onPreview(activity)}
          aria-label={`View ${activity.name} photo`}
        >

          <ActivityIcon type="Expand" />

        </button>

      </div>

      <div className="activity-card-content">

        <span className="section-eyebrow">

          {activity.category} Experience

        </span>

        <h3>{activity.name}</h3>

        <div className="dining-divider" />

        <p className="activity-description">

          {activity.description}

        </p>

        <div className="activity-timing">

          <ActivityIcon type="Clock" />

          <div>

            <span>ACTIVITY TIMING</span>

            <strong>{activity.timing}</strong>

          </div>

        </div>

        {activity.condition && (

          <p className="activity-condition">

            {activity.condition}

          </p>

        )}

        <div className="activity-card-actions">

          <button
            type="button"
            className="premium-offer-action-button"
            onClick={() =>
              onEnquire(activity.name)
            }
          >

            Enquire Now →

          </button>

          {activity.offer && (

            <a
              href={activity.offer}
              className="premium-offer-details-button"
            >

              View Offer

            </a>

          )}

        </div>

      </div>

    </article>

  );

}

/* ==================================================
   FULLSCREEN ACTIVITY PHOTO GALLERY
================================================== */

function ActivityPhotoModal({
  selected,
  onSelect,
  onClose
}) {

  const dialogRef = useRef(null);

  const touchStart = useRef(null);

  const index = activities.findIndex(
    item => item.id === selected?.id
  );

  useEffect(() => {

    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selected && !dialog.open) {

      dialog.showModal();

    }

    if (!selected && dialog.open) {

      dialog.close();

    }

  }, [selected]);

  useEffect(() => {

    if (!selected) return;

    const oldOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {

      if (event.key === "ArrowRight") {

        onSelect(
          activities[(index + 1) % activities.length]
        );

      }

      if (event.key === "ArrowLeft") {

        onSelect(
          activities[
            (index - 1 + activities.length) %
            activities.length
          ]
        );

      }

      if (event.key === "Escape") {

        onClose();

      }

    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {

      document.body.style.overflow = oldOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

    };

  }, [selected, index, onSelect, onClose]);

  function previousImage() {

    onSelect(
      activities[
        (index - 1 + activities.length) %
        activities.length
      ]
    );

  }

  function nextImage() {

    onSelect(
      activities[(index + 1) % activities.length]
    );

  }

  return (

    <dialog
      ref={dialogRef}
      className="dining-gallery-modal activity-photo-modal"
      aria-label="Activity photo gallery"
      onCancel={onClose}
      onClose={onClose}
      onClick={event => {

        if (event.target === event.currentTarget) {

          onClose();

        }

      }}
    >

      {selected && (

        <div className="dining-modal-window">

          <div className="dining-modal-header">

            <div>

              <span>DNC SHEVAROYS ACTIVITIES</span>

              <h2>{selected.name}</h2>

            </div>

            <button
              type="button"
              className="dining-modal-close"
              onClick={onClose}
              aria-label="Close photo gallery"
            >

              ×

            </button>

          </div>

          <div
            className="dining-modal-image"
            onTouchStart={event => {

              touchStart.current =
                event.changedTouches[0].clientX;

            }}
            onTouchEnd={event => {

              if (touchStart.current === null) return;

              const distance =
                touchStart.current -
                event.changedTouches[0].clientX;

              if (distance > 50) nextImage();

              if (distance < -50) previousImage();

              touchStart.current = null;

            }}
          >

            <img
              src={selected.image}
              alt={selected.name}
            />

            <button
              type="button"
              className="dining-slider-arrow dining-prev"
              onClick={previousImage}
              aria-label="Previous activity photo"
            >

              ‹

            </button>

            <button
              type="button"
              className="dining-slider-arrow dining-next"
              onClick={nextImage}
              aria-label="Next activity photo"
            >

              ›

            </button>

            <span className="dining-image-counter">

              {index + 1} / {activities.length}

            </span>

          </div>

          <div className="dining-modal-thumbnails">

            {activities.map(activity => (

              <button
                key={activity.id}
                type="button"
                className={`dining-thumbnail ${
                  activity.id === selected.id
                    ? "active"
                    : ""
                }`}
                onClick={() => onSelect(activity)}
                aria-label={`View ${activity.name}`}
                aria-pressed={
                  activity.id === selected.id
                }
              >

                <img
                  src={activity.image}
                  alt={activity.name}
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
   ACTIVITY ENQUIRY FORM
================================================== */

const initialForm = {
  name: "",
  email: "",
  phone: "",
  activity: "",
  query: ""
};

function ActivityEnquiry({
  form,
  setForm,
  enquiryRef
}) {

  const [review, setReview] =
    useState(null);

  const [error, setError] =
    useState("");

  const [notice, setNotice] =
    useState("");

  useEffect(() => {

    setReview(null);

    setError("");

    setNotice("");

  }, [form]);

  function handleChange(event) {

    const { name, value } = event.target;

    setForm(previous => ({

      ...previous,

      [name]: value

    }));

  }

  function handleSubmit(event) {

    event.preventDefault();

    setError("");

    setNotice("");

    const phone =
      form.phone.replace(/[\s()-]/g, "");

    if (!form.name.trim()) {

      setError("Please enter your name.");

      return;

    }

    if (!/^\+?\d{10,15}$/.test(phone)) {

      setError(
        "Please enter a valid phone number."
      );

      return;

    }

    if (!activities.some(
      item => item.name === form.activity
    )) {

      setError(
        "Please select an activity."
      );

      return;

    }

    setReview({

      ...form,

      name: form.name.trim(),

      phone

    });

  }

  function createEmailBody(data) {

    return [

      "Dear DNC Shevaroys Reservations Team,",

      "",

      "I would like to enquire about a resort activity.",

      "",

      `Name: ${data.name}`,

      `Email: ${data.email}`,

      `Phone: ${data.phone}`,

      `Activity: ${data.activity}`,

      `Query: ${data.query || "Not provided"}`,

      "",

      "Please confirm availability and applicable charges.",

      "",

      "Thank you."

    ].join("\n");

  }

  function openEmail() {

    if (!review) return;

    const subject = encodeURIComponent(
      `Activity Enquiry - ${review.activity}`
    );

    const body = encodeURIComponent(
      createEmailBody(review)
    );

    window.location.href =
      `mailto:reservations@hotelshevaroys.com?subject=${subject}&body=${body}`;

    setNotice(
      "Email draft requested. Please send it using your email application."
    );

  }

  async function copyEnquiry() {

    if (!review) return;

    try {

      await navigator.clipboard.writeText(
        createEmailBody(review)
      );

      setNotice("Enquiry details copied.");

    } catch {

      setNotice(
        "Unable to copy automatically. Please copy the displayed details manually."
      );

    }

  }

  return (

    <section
      ref={enquiryRef}
      id="activity-enquiry"
      className="event-enquiry-section activity-enquiry-section"
    >

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            PLAN YOUR NEXT ADVENTURE

          </span>

          <h2>Plan Your Thrills</h2>

          <div className="offers-section-divider" />

          <p>

            Activities & Experiences at Yercaud

          </p>

        </div>

        <div className="event-enquiry-layout">

          <form
            className="event-enquiry-form"
            onSubmit={handleSubmit}
          >

            <h3>Activity Enquiry</h3>

            <p className="event-form-intro">

              Choose your preferred activity
              and prepare your enquiry.

            </p>

            <div className="event-form-grid">

              <div className="event-form-field">

                <label htmlFor="activity-name">

                  Name *

                </label>

                <input
                  id="activity-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  maxLength={100}
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="activity-email">

                  Email *

                </label>

                <input
                  id="activity-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  autoComplete="email"
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="activity-phone">

                  Phone *

                </label>

                <input
                  id="activity-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  autoComplete="tel"
                  required
                />

              </div>

              <div className="event-form-field">

                <label htmlFor="activity-selection">

                  Activity *

                </label>

                <select
                  id="activity-selection"
                  name="activity"
                  value={form.activity}
                  onChange={handleChange}
                  required
                >

                  <option value="">

                    Select an activity

                  </option>

                  {activities.map(activity => (

                    <option
                      key={activity.id}
                      value={activity.name}
                    >

                      {activity.name}

                    </option>

                  ))}

                </select>

              </div>

              <div className="event-form-field event-form-full">

                <label htmlFor="activity-query">

                  Query

                </label>

                <textarea
                  id="activity-query"
                  name="query"
                  value={form.query}
                  onChange={handleChange}
                  placeholder="Enter your query here..."
                  rows="5"
                  maxLength={2000}
                />

              </div>

            </div>

            {error && (

              <p
                className="event-form-error"
                role="alert"
              >

                {error}

              </p>

            )}

            <button
              type="submit"
              className="offers-hero-primary event-submit-button"
            >

              Review Enquiry →

            </button>

            <p className="event-form-notice">

              Online submission is not connected.
              Review your enquiry and send it
              using your email application.

            </p>

            {review && (

              <div className="event-review-panel">

                <h3>Review Your Enquiry</h3>

                <dl>

                  <dt>Name</dt>
                  <dd>{review.name}</dd>

                  <dt>Email</dt>
                  <dd>{review.email}</dd>

                  <dt>Phone</dt>
                  <dd>{review.phone}</dd>

                  <dt>Activity</dt>
                  <dd>{review.activity}</dd>

                  <dt>Query</dt>
                  <dd>{review.query || "Not provided"}</dd>

                </dl>

                <div className="event-review-actions">

                  <button
                    type="button"
                    className="premium-offer-action-button"
                    onClick={openEmail}
                  >

                    Open Email Draft →

                  </button>

                  <button
                    type="button"
                    className="premium-offer-details-button"
                    onClick={copyEnquiry}
                  >

                    Copy Enquiry

                  </button>

                </div>

                {notice && (

                  <p role="status">

                    {notice}

                  </p>

                )}

              </div>

            )}

          </form>

          <aside className="event-enquiry-sidebar">

            <div className="offer-details-summary">

              <span className="section-eyebrow">

                PERSONALIZED ASSISTANCE

              </span>

              <h2>Explore More with Us</h2>

              <p>

                Contact the resort team for
                activity schedules, availability,
                applicable charges and arrangements.

              </p>

              <div className="event-contact-image">

                <img
                  src={`${imageRoot}/jeep-safari.jpg`}
                  alt="Jeep safari experience"
                  loading="lazy"
                />

              </div>

              <div className="offer-summary-row">

                <span>Total Activities</span>

                <strong>{activities.length}</strong>

              </div>

              <div className="offer-summary-row">

                <span>Complimentary Activities</span>

                <strong>

                  {
                    activities.filter(
                      item => item.charge === "Free"
                    ).length
                  }

                </strong>

              </div>

              <a
                href="tel:+919944999599"
                className="premium-offer-action-button offer-summary-book"
              >

                Call Us →

              </a>

              <a
                href="mailto:reservations@hotelshevaroys.com"
                className="premium-offer-details-button offer-summary-book"
              >

                Email Us

              </a>

              <a
                href="/contact-us"
                className="offer-summary-email"
              >

                Contact Us

              </a>

            </div>

          </aside>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   MAIN ACTIVITIES PAGE
================================================== */

function Activities() {

  const [category, setCategory] =
    useState("All Activities");

  const [charge, setCharge] =
    useState("All Charges");

  const [selectedPhoto, setSelectedPhoto] =
    useState(null);

  const [form, setForm] =
    useState(initialForm);

  const collectionRef = useRef(null);

  const enquiryRef = useRef(null);

  useEffect(() => {

    document.title =
      "Activities & Experiences | DNC Shevaroys Resorts & Spa";

  }, []);

  const filteredActivities = activities.filter(
    activity => {

      const categoryMatch =
        category === "All Activities" ||
        activity.category === category;

      const chargeMatch =
        charge === "All Charges" ||
        activity.charge === charge;

      return categoryMatch && chargeMatch;

    }
  );

  function scrollToSection(ref) {

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    ref.current?.scrollIntoView({

      behavior: reduceMotion
        ? "auto"
        : "smooth",

      block: "start"

    });

  }

  function handleCategorySelect(value) {

    setCategory(value);

    setCharge("All Charges");

    scrollToSection(collectionRef);

  }

  function handleEnquire(activityName) {

    setForm(previous => ({

      ...previous,

      activity: activityName

    }));

    scrollToSection(enquiryRef);

  }

  function resetFilters() {

    setCategory("All Activities");

    setCharge("All Charges");

  }

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-activities-page">

        {/* HERO SECTION */}

        <ActivitiesHero />

        {/* CATEGORY SUMMARY */}

        <ActivityCategories
          onSelect={handleCategorySelect}
        />

        {/* ALL ACTIVITY CARDS */}

        <section
          id="activity-collection"
          ref={collectionRef}
          className="activity-collection-section"
        >

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                FIND YOUR NEXT EXPERIENCE

              </span>

              <h2>Explore Our Activities</h2>

              <div className="offers-section-divider" />

              <p>

                Choose from nature experiences,
                outdoor adventures and entertainment.

              </p>

            </div>

            {/* ACTIVITY FILTERS */}

            <div className="activity-filter-panel">

              <div className="activity-filter-group">

                <span className="activity-filter-label">

                  Category

                </span>

                <div className="activity-filter-buttons">

                  {categories.map(item => (

                    <button
                      key={item}
                      type="button"
                      className={`activity-filter-button ${
                        category === item
                          ? "active"
                          : ""
                      }`}
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                    >

                      {item}

                    </button>

                  ))}

                </div>

              </div>

              <div className="activity-filter-group">

                <span className="activity-filter-label">

                  Charges

                </span>

                <div className="activity-filter-buttons">

                  {chargeFilters.map(item => (

                    <button
                      key={item}
                      type="button"
                      className={`activity-filter-button ${
                        charge === item
                          ? "active"
                          : ""
                      }`}
                      onClick={() => setCharge(item)}
                      aria-pressed={charge === item}
                    >

                      {item}

                    </button>

                  ))}

                </div>

              </div>

            </div>

            {/* FILTER RESULTS */}

            <div className="activity-results-bar">

              <p aria-live="polite">

                Showing {filteredActivities.length}
                {" "}of {activities.length} activities

              </p>

              {(
                category !== "All Activities" ||
                charge !== "All Charges"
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

            {/* ACTIVITIES GRID */}

            {filteredActivities.length > 0 ? (

              <div className="premium-activities-grid">

                {filteredActivities.map(activity => (

                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    onEnquire={handleEnquire}
                    onPreview={setSelectedPhoto}
                  />

                ))}

              </div>

            ) : (

              <div className="activity-empty-state">

                <h3>No matching activities</h3>

                <p>

                  Try a different category or charge filter.

                </p>

                <button
                  type="button"
                  className="premium-offer-action-button"
                  onClick={resetFilters}
                >

                  View All Activities

                </button>

              </div>

            )}

            <p className="activity-availability-notice">

              Activity schedules and availability
              may change due to weather, occupancy
              and operational requirements.
              Please confirm arrangements with
              the resort before participation.

            </p>

          </div>

        </section>

        {/* SPECIAL ADVENTURE OFFERS */}

        <section className="activity-offers-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                EXCLUSIVE EXPERIENCES

              </span>

              <h2>Adventure Offers</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="activity-offers-grid">

              {activities.filter(
                item => item.offer
              ).map(activity => (

                <article
                  key={activity.id}
                  className="activity-offer-card"
                >

                  <img
                    src={activity.image}
                    alt={activity.name}
                    loading="lazy"
                  />

                  <div className="activity-offer-overlay" />

                  <div className="activity-offer-content">

                    <span>

                      EXCLUSIVE RESORT OFFER

                    </span>

                    <h3>{activity.name}</h3>

                    <a
                      href={activity.offer}
                      className="offers-hero-primary"
                    >

                      View Offer Details →

                    </a>

                  </div>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* ACTIVITY ENQUIRY */}

        <ActivityEnquiry
          form={form}
          setForm={setForm}
          enquiryRef={enquiryRef}
        />

        {/* FINAL CALL TO ACTION */}

        <section className="offers-booking-cta">

          <div className="offers-cta-image">

            <img
              src={heroImages[2]}
              alt="DNC Shevaroys resort surroundings"
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR NEXT ADVENTURE AWAITS

              </span>

              <h2>Make Every Moment Count</h2>

              <p>

                Discover memorable experiences
                at DNC Shevaroys Resorts & Spa.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="#activity-enquiry"
                  className="offers-hero-primary"
                >

                  Plan Your Experience →

                </a>

                <a
                  href="/rooms"
                  className="offers-hero-secondary"
                >

                  Explore Accommodation

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* FULLSCREEN PHOTO PREVIEW */}

      <ActivityPhotoModal
        selected={selectedPhoto}
        onSelect={setSelectedPhoto}
        onClose={() => setSelectedPhoto(null)}
      />

    </>

  );

}

export default Activities;
