import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM CONTACT US PAGE
================================================== */

const resort = {

  name: "DNC Shevaroys Resorts & Spa",

  address:
    "No. 1, Government Hospital Road, Yercaud, Salem, Tamil Nadu - 636601",

  phone: "+919944999599",

  phone2: "+917449040100",

  email: "reservations@hotelshevaroys.com",

  latitude: 11.782064723184726,

  longitude: 78.21261543527613

};

/* ==================================================
   ORIGINAL FORM CONFIGURATION
================================================== */

const originalForm = {

  endpoint:
    "https://bookings.simplotel.com/property/11487/page/933321/webform/5023",

  method: "POST",

  widgetId: "irind",

  fields: {

    name: "form-irind-item-1",

    email: "form-irind-item-2",

    phone: "form-irind-item-3",

    query: "form-irind-item-4"

  }

};

/* ==================================================
   ORIGINAL CONTACT PAGE HERO IMAGES
================================================== */

const heroImages = [

  {
    src: "/images/gallery/exterior/facade.jpg",
    alt: "DNC Shevaroys resort facade"
  },

  {
    src: "/images/activities/hero/hero-03.jpg",
    alt: "Aerial view of DNC Shevaroys resort"
  },

  {
    src: "/images/activities/hero/hero-02.jpg",
    alt: "DNC Shevaroys resort gardens and buildings"
  }

];

const initialForm = {

  name: "",

  email: "",

  phone: "",

  query: ""

};

/* ==================================================
   MAP AND CONTACT UTILITIES
================================================== */

function getMapLink() {

  const coordinates = encodeURIComponent(
    `${resort.latitude},${resort.longitude}`
  );

  return (
    "https://www.google.com/maps/search/?api=1" +
    `&query=${coordinates}`
  );

}

function getDirectionsLink() {

  const destination = encodeURIComponent(
    `${resort.latitude},${resort.longitude}`
  );

  return (
    "https://www.google.com/maps/dir/?api=1" +
    `&destination=${destination}`
  );

}

function getMapEmbed() {

  const coordinates = encodeURIComponent(
    `${resort.latitude},${resort.longitude}`
  );

  return (
    "https://maps.google.com/maps" +
    `?q=${coordinates}&z=16&output=embed`
  );

}

async function copyText(value) {

  if (
    !navigator.clipboard ||
    !window.isSecureContext
  ) {

    throw new Error(
      "Clipboard access unavailable."
    );

  }

  await navigator.clipboard.writeText(value);

}

/* ==================================================
   REUSABLE CONTACT ICONS
================================================== */

function ContactIcon({
  type,
  size = 24
}) {

  const paths = {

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

    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />

        <circle
          cx="12"
          cy="10"
          r="3"
        />
      </>
    ),

    user: (
      <>
        <circle
          cx="12"
          cy="7"
          r="4"
        />

        <path d="M4 21v-3a8 8 0 0 1 16 0v3" />
      </>
    ),

    message: (
      <path d="M21 11a8 8 0 0 1-8 8H8l-5 3 1-7a8 8 0 0 1-1-4 8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" />
    ),

    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4 20-7Z" />

        <path d="M11 13 22 2" />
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

    check: (
      <path d="m4 12 5 5L20 6" />
    ),

    directions: (
      <path d="m3 11 18-8-8 18-2-8Z" />
    ),

    play: (
      <path d="m7 4 14 8-14 8Z" />
    ),

    pause: (
      <path d="M8 4v16M16 4v16" />
    ),

    edit: (
      <>
        <path d="m15 4 5 5M4 20l5-1L21 7l-4-4L5 15l-1 5Z" />
      </>
    ),

    shield: (
      <>
        <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6Z" />

        <path d="m8 12 3 3 5-6" />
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

      {paths[type] || paths.message}

    </svg>

  );

}

/* ==================================================
   CINEMATIC CONTACT HERO
================================================== */

function ContactHero() {

  const [activeIndex, setActiveIndex] =
    useState(0);

  const [playing, setPlaying] =
    useState(true);

  const [hovered, setHovered] =
    useState(false);

  const [focused, setFocused] =
    useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  const [visible, setVisible] =
    useState(true);

  const heroRef = useRef(null);

  const touchStart = useRef(null);

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function update() {

      setReducedMotion(media.matches);

    }

    update();

    media.addEventListener("change", update);

    return () => {

      media.removeEventListener(
        "change",
        update
      );

    };

  }, []);

  useEffect(() => {

    if (
      !heroRef.current ||
      !("IntersectionObserver" in window)
    ) return;

    const observer =
      new IntersectionObserver(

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

  useEffect(() => {

    if (
      !playing ||
      hovered ||
      focused ||
      reducedMotion ||
      !visible
    ) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setActiveIndex(previous =>

          (previous + 1) %
          heroImages.length

        );

      }

    }, 5000);

    return () =>
      window.clearInterval(timer);

  }, [
    playing,
    hovered,
    focused,
    reducedMotion,
    visible
  ]);

  function previousSlide() {

    setActiveIndex(previous =>

      (
        previous - 1 +
        heroImages.length
      ) % heroImages.length

    );

  }

  function nextSlide() {

    setActiveIndex(previous =>

      (previous + 1) %
      heroImages.length

    );

  }

  function handleTouchStart(event) {

    touchStart.current =
      event.changedTouches[0].clientX;

  }

  function handleTouchEnd(event) {

    if (
      touchStart.current === null
    ) return;

    const distance =
      touchStart.current -
      event.changedTouches[0].clientX;

    if (distance > 50) nextSlide();

    if (distance < -50) previousSlide();

    touchStart.current = null;

  }

  return (

    <section
      ref={heroRef}
      className="offers-hero contact-hero"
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
      aria-label="Resort photo slideshow"
    >

      <div className="contact-hero-slides">

        {heroImages.map((image, index) => (

          <div
            key={image.src}
            className={`contact-hero-slide ${
              index === activeIndex
                ? "active"
                : ""
            }`}
            aria-hidden={
              index !== activeIndex
            }
          >

            <img
              src={image.src}
              alt={image.alt}
              loading={
                index === 0
                  ? "eager"
                  : "lazy"
              }
              fetchPriority={
                index === 0
                  ? "high"
                  : "auto"
              }
            />

          </div>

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

            Contact Us

          </span>

        </nav>

        <span className="offers-hero-eyebrow">

          CONNECT • DISCOVER • EXPERIENCE

        </span>

        <h1>

          Ring or Ping: We’re Here for
          Your Yercaud Adventure!

        </h1>

        <div className="offers-hero-divider" />

        <p>

          Connect with our resort team
          and plan your perfect getaway.

        </p>

        <div className="offers-hero-actions">

          <a
            href="#contact-enquiry"
            className="offers-hero-primary"
          >

            Send an Enquiry ↓

          </a>

          <a
            href={`tel:${resort.phone}`}
            className="offers-hero-secondary"
          >

            Call Our Resort

          </a>

        </div>

      </div>

      {/* SLIDESHOW NAVIGATION */}

      <button
        type="button"
        className="contact-hero-arrow contact-hero-prev"
        onClick={previousSlide}
        aria-label="Previous hero photo"
      >

        ‹

      </button>

      <button
        type="button"
        className="contact-hero-arrow contact-hero-next"
        onClick={nextSlide}
        aria-label="Next hero photo"
      >

        ›

      </button>

      <div className="contact-hero-controls">

        {heroImages.map((image, index) => (

          <button
            key={image.src}
            type="button"
            className={`contact-hero-dot ${
              index === activeIndex
                ? "active"
                : ""
            }`}
            onClick={() =>
              setActiveIndex(index)
            }
            aria-label={`View hero photo ${index + 1}`}
            aria-pressed={
              index === activeIndex
            }
          />

        ))}

        <button
          type="button"
          className="contact-hero-pause"
          onClick={() =>
            setPlaying(previous => !previous)
          }
          disabled={reducedMotion}
          aria-label={
            playing
              ? "Pause slideshow"
              : "Play slideshow"
          }
        >

          <ContactIcon
            type={
              playing
                ? "pause"
                : "play"
            }
            size={18}
          />

        </button>

      </div>

    </section>

  );

}

/* ==================================================
   CONTACT QUICK ACTIONS
================================================== */

function ContactQuickActions() {

  const contactOptions = [

    {

      title: "Call Us",

      icon: "phone",

      description:
        "Speak directly with our resort team.",

      links: [

        {
          label: "+91 99449 99599",
          href: `tel:${resort.phone}`
        },

        {
          label: "+91 74490 40100",
          href: `tel:${resort.phone2}`
        }

      ]

    },

    {

      title: "Email Us",

      icon: "mail",

      description:
        "Send us your questions and enquiries.",

      links: [

        {
          label: resort.email,
          href: `mailto:${resort.email}`
        }

      ]

    },

    {

      title: "Find Us",

      icon: "location",

      description:
        "Discover our location in Yercaud.",

      links: [

        {
          label: "Get Directions ↗",
          href: getDirectionsLink(),
          external: true
        },

        {
          label: "Explore Location →",
          href: "/location"
        }

      ]

    }

  ];

  return (

    <section className="contact-quick-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            WE ARE HERE FOR YOU

          </span>

          <h2>Let’s Connect</h2>

          <div className="offers-section-divider" />

        </div>

        <div className="contact-quick-grid">

          {contactOptions.map(item => (

            <article
              key={item.title}
              className="contact-quick-card"
            >

              <div className="contact-quick-icon">

                <ContactIcon
                  type={item.icon}
                  size={30}
                />

              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="contact-quick-links">

                {item.links.map(link => (

                  <a
                    key={link.href}
                    href={link.href}
                    target={
                      link.external
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      link.external
                        ? "noopener noreferrer"
                        : undefined
                    }
                  >

                    {link.label}

                  </a>

                ))}

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   CONTACT FORM VALIDATION
================================================== */

function validateForm(values) {

  const errors = {};

  if (!values.name.trim()) {

    errors.name = "Name is required.";

  }

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    !emailPattern.test(
      values.email.trim()
    )
  ) {

    errors.email =
      "Enter a valid email ID.";

  }

  const cleanPhone = values.phone.replace(
    /[\s()-]/g,
    ""
  );

  if (
    !/^\+?\d{7,15}$/.test(cleanPhone)
  ) {

    errors.phone =
      "Please enter a valid phone number.";

  }

  if (values.query.length > 3000) {

    errors.query =
      "Please keep your query within 3000 characters.";

  }

  return errors;

}

function createEnquiryText(values) {

  return [

    "Contact Enquiry",

    "DNC Shevaroys Resorts & Spa",

    "",

    `Name: ${values.name}`,

    `Email: ${values.email}`,

    `Phone: ${values.phone}`,

    "",

    "Query:",

    values.query || "No message provided."

  ].join("\n");

}

/* ==================================================
   REUSABLE CONTACT FORM FIELD
================================================== */

function ContactField({

  name,

  label,

  icon,

  type = "text",

  value,

  onChange,

  error,

  placeholder,

  required = false,

  maxLength,

  autoComplete

}) {

  const fieldId =
    originalForm.fields[name];

  return (

    <div className={`contact-form-field ${
      error ? "has-error" : ""
    }`}>

      <label htmlFor={fieldId}>

        <ContactIcon
          type={icon}
          size={18}
        />

        {label}

        {required ? (

          <span className="contact-required">

            *

          </span>

        ) : (

          <span className="contact-optional">

            (Optional)

          </span>

        )}

      </label>

      {type === "textarea" ? (

        <textarea
          id={fieldId}
          name={fieldId}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={5}
          maxLength={maxLength}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${fieldId}-error`
              : undefined
          }
        />

      ) : (

        <input
          id={fieldId}
          name={fieldId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required={required}
          maxLength={maxLength}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error
              ? `${fieldId}-error`
              : undefined
          }
        />

      )}

      {error && (

        <span
          id={`${fieldId}-error`}
          className="contact-field-error"
          role="alert"
        >

          {error}

        </span>

      )}

      {type === "textarea" && (

        <span className="contact-character-count">

          {value.length} / {maxLength}

        </span>

      )}

    </div>

  );

}

/* ==================================================
   CONTACT ENQUIRY FORM
================================================== */

function ContactEnquiry() {

  const [form, setForm] =
    useState(initialForm);

  const [errors, setErrors] =
    useState({});

  const [review, setReview] =
    useState(false);

  const [copyStatus, setCopyStatus] =
    useState("");

  const reviewRef = useRef(null);

  function handleChange(name, value) {

    setForm(previous => ({

      ...previous,

      [name]: value

    }));

    setErrors(previous => ({

      ...previous,

      [name]: undefined

    }));

    setReview(false);

    setCopyStatus("");

  }

  function handleSubmit(event) {

    event.preventDefault();

    const validationErrors =
      validateForm(form);

    setErrors(validationErrors);

    if (
      Object.keys(validationErrors).length
    ) {

      const firstInvalidField =
        Object.keys(validationErrors)[0];

      document.getElementById(
        originalForm.fields[firstInvalidField]
      )?.focus();

      return;

    }

    setReview(true);

    setCopyStatus("");

  }

  useEffect(() => {

    if (review) {

      reviewRef.current?.focus();

    }

  }, [review]);

  function resetForm() {

    setForm(initialForm);

    setErrors({});

    setReview(false);

    setCopyStatus("");

  }

  async function handleCopyEnquiry() {

    try {

      await copyText(
        createEnquiryText(form)
      );

      setCopyStatus(
        "Enquiry copied successfully."
      );

    } catch {

      setCopyStatus(
        "Unable to copy. Please copy the details manually."
      );

    }

  }

  const emailLink =
    `mailto:${resort.email}` +
    `?subject=${encodeURIComponent(
      "Website Contact Enquiry"
    )}` +
    `&body=${encodeURIComponent(
      createEnquiryText(form)
    )}`;

  return (

    <div className="premium-contact-form-card">

      <div className="contact-form-heading">

        <span className="section-eyebrow">

          WE WOULD LOVE TO HEAR FROM YOU

        </span>

        <h2>Send a Note, Start a Stay</h2>

        <div className="dining-divider" />

        <p>

          Have a question about your stay,
          our rooms, facilities or experiences?
          Share your details with us.

        </p>

      </div>

      <form
        className="premium-contact-form"
        onSubmit={handleSubmit}
        noValidate
      >

        <div className="contact-form-grid">

          <ContactField
            name="name"
            label="Name"
            icon="user"
            value={form.name}
            onChange={event =>
              handleChange(
                "name",
                event.target.value
              )
            }
            error={errors.name}
            placeholder="Please enter your full name"
            autoComplete="name"
            maxLength={100}
            required
          />

          <ContactField
            name="email"
            label="Email"
            icon="mail"
            type="email"
            value={form.email}
            onChange={event =>
              handleChange(
                "email",
                event.target.value
              )
            }
            error={errors.email}
            placeholder="Please enter your email address"
            autoComplete="email"
            maxLength={200}
            required
          />

          <ContactField
            name="phone"
            label="Phone"
            icon="phone"
            type="tel"
            value={form.phone}
            onChange={event =>
              handleChange(
                "phone",
                event.target.value
              )
            }
            error={errors.phone}
            placeholder="Please enter your mobile number"
            autoComplete="tel"
            maxLength={25}
            required
          />

          <ContactField
            name="query"
            label="Query"
            icon="message"
            type="textarea"
            value={form.query}
            onChange={event =>
              handleChange(
                "query",
                event.target.value
              )
            }
            error={errors.query}
            placeholder="Write your message here"
            maxLength={3000}
          />

        </div>

        <div className="contact-form-privacy">

          <ContactIcon
            type="shield"
            size={22}
          />

          <p>

            Your details remain in this form
            until you choose to share your
            enquiry through email.

          </p>

        </div>

        <div className="contact-form-actions">

          <button
            type="submit"
            className="premium-offer-action-button contact-submit-button"
          >

            <ContactIcon
              type="send"
              size={19}
            />

            Review Enquiry

          </button>

          <button
            type="button"
            className="premium-offer-details-button contact-reset-button"
            onClick={resetForm}
          >

            Clear Form

          </button>

        </div>

        <p className="contact-form-notice">

          Fields marked * are required.
          Online form submission is not yet
          connected. You can review and send
          your enquiry using your email application.

        </p>

      </form>

      {/* ENQUIRY REVIEW */}

      {review && (

        <div
          ref={reviewRef}
          tabIndex={-1}
          className="contact-review-panel"
          aria-label="Enquiry review"
        >

          <div className="contact-review-heading">

            <div className="contact-review-icon">

              <ContactIcon
                type="check"
                size={24}
              />

            </div>

            <div>

              <h3>Review Your Enquiry</h3>

              <p>

                Your enquiry is ready to send.

              </p>

            </div>

          </div>

          <dl className="contact-review-details">

            <div>

              <dt>Name</dt>

              <dd>{form.name}</dd>

            </div>

            <div>

              <dt>Email</dt>

              <dd>{form.email}</dd>

            </div>

            <div>

              <dt>Phone</dt>

              <dd>{form.phone}</dd>

            </div>

            <div>

              <dt>Query</dt>

              <dd>

                {form.query || "Not provided"}

              </dd>

            </div>

          </dl>

          <div className="contact-review-actions">

            <a
              href={emailLink}
              className="premium-offer-action-button"
            >

              <ContactIcon
                type="mail"
                size={18}
              />

              Send via Email

            </a>

            <button
              type="button"
              className="premium-offer-details-button"
              onClick={handleCopyEnquiry}
            >

              <ContactIcon
                type="copy"
                size={18}
              />

              Copy Enquiry

            </button>

            <button
              type="button"
              className="premium-offer-details-button"
              onClick={() => {

                setReview(false);

                document.getElementById(
                  originalForm.fields.name
                )?.focus();

              }}
            >

              <ContactIcon
                type="edit"
                size={18}
              />

              Edit Details

            </button>

          </div>

          {copyStatus && (

            <p
              className="contact-copy-status"
              role="status"
            >

              {copyStatus}

            </p>

          )}

          <p className="contact-review-notice">

            Your enquiry has not been submitted.
            Select Send via Email and complete
            sending through your email application.

          </p>

        </div>

      )}

    </div>

  );

}

/* ==================================================
   RESORT CONTACT SIDEBAR
================================================== */

function ContactSidebar() {

  const [copyStatus, setCopyStatus] =
    useState("");

  async function copyAddress() {

    try {

      await copyText(resort.address);

      setCopyStatus(
        "Address copied successfully."
      );

    } catch {

      setCopyStatus(
        "Please copy the address manually."
      );

    }

  }

  return (

    <aside className="contact-information-sidebar">

      <div className="contact-sidebar-image">

        <img
          src={heroImages[0].src}
          alt={heroImages[0].alt}
          loading="lazy"
          decoding="async"
        />

      </div>

      <div className="contact-sidebar-content">

        <span className="section-eyebrow">

          YOUR HILL STATION GETAWAY

        </span>

        <h3>{resort.name}</h3>

        <div className="contact-sidebar-divider" />

        <div className="contact-sidebar-item">

          <ContactIcon type="location" />

          <div>

            <span>ADDRESS</span>

            <p>{resort.address}</p>

            <button
              type="button"
              className="contact-sidebar-copy"
              onClick={copyAddress}
            >

              <ContactIcon
                type="copy"
                size={15}
              />

              Copy Address

            </button>

            {copyStatus && (

              <p
                className="contact-copy-status"
                role="status"
              >

                {copyStatus}

              </p>

            )}

          </div>

        </div>

        <div className="contact-sidebar-item">

          <ContactIcon type="phone" />

          <div>

            <span>CONTACT NUMBERS</span>

            <a href={`tel:${resort.phone}`}>

              +91 99449 99599

            </a>

            <a href={`tel:${resort.phone2}`}>

              +91 74490 40100

            </a>

          </div>

        </div>

        <div className="contact-sidebar-item">

          <ContactIcon type="mail" />

          <div>

            <span>EMAIL ADDRESS</span>

            <a href={`mailto:${resort.email}`}>

              {resort.email}

            </a>

          </div>

        </div>

        <div className="contact-sidebar-actions">

          <a
            href={getDirectionsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="offers-hero-primary"
          >

            Get Directions ↗

          </a>

          <a
            href="/location"
            className="offers-hero-secondary"
          >

            Explore Location →

          </a>

        </div>

      </div>

    </aside>

  );

}

/* ==================================================
   CONTACT GOOGLE MAP SECTION
================================================== */

function ContactMap() {

  const [loaded, setLoaded] =
    useState(false);

  return (

    <section className="contact-map-section">

      <div className="offers-container">

        <div className="offers-section-heading">

          <span className="section-eyebrow">

            YOUR JOURNEY STARTS HERE

          </span>

          <h2>Find Us in Yercaud</h2>

          <div className="offers-section-divider" />

          <p>{resort.address}</p>

        </div>

        <div className="contact-map-wrapper">

          <div className="contact-map-frame">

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
              src={getMapEmbed()}
              title="DNC Shevaroys Resorts and Spa location"
              width="100%"
              height="450"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoaded(true)}
              style={{

                border: 0,

                display: "block"

              }}
            />

          </div>

          <div className="contact-map-footer">

            <div>

              <strong>{resort.name}</strong>

              <p>

                Yercaud, Salem, Tamil Nadu

              </p>

            </div>

            <div className="contact-map-buttons">

              <a
                href={getDirectionsLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-offer-action-button"
              >

                <ContactIcon
                  type="directions"
                  size={18}
                />

                Get Directions ↗

              </a>

              <a
                href={getMapLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-offer-details-button"
              >

                Open Google Maps

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   MAIN CONTACT PAGE
================================================== */

function Contact() {

  useEffect(() => {

    document.title =
      "Contact Us | DNC Shevaroys Resorts & Spa";

  }, []);

  return (

    <>

      <Navbar />

      <main className="premium-offers-page premium-contact-page">

        {/* HERO SLIDESHOW */}

        <ContactHero />

        {/* QUICK CONTACT OPTIONS */}

        <ContactQuickActions />

        {/* ENQUIRY FORM */}

        <section
          id="contact-enquiry"
          className="contact-enquiry-section"
        >

          <div className="offers-container">

            <div className="contact-enquiry-layout">

              <ContactEnquiry />

              <ContactSidebar />

            </div>

          </div>

        </section>

        {/* GOOGLE MAPS */}

        <ContactMap />

        {/* EXPLORE RESORT */}

        <section className="activity-offers-section contact-explore-section">

          <div className="offers-container">

            <div className="offers-section-heading">

              <span className="section-eyebrow">

                DISCOVER YOUR NEXT GETAWAY

              </span>

              <h2>Explore Our Resort</h2>

              <div className="offers-section-divider" />

            </div>

            <div className="activity-offers-grid">

              <article className="activity-offer-card">

                <img
                  src="/images/rooms/luxury-villa/luxury-villa-01.jpg"
                  alt="Luxury Villa accommodation"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>

                    YOUR PERFECT STAY

                  </span>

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
                  src="/images/facilities/hero.jpg"
                  alt="DNC Shevaroys resort swimming pool"
                  loading="lazy"
                />

                <div className="activity-offer-overlay" />

                <div className="activity-offer-content">

                  <span>

                    DISCOVER EXCLUSIVE EXPERIENCES

                  </span>

                  <h3>Special Offers</h3>

                  <a
                    href="/offers"
                    className="offers-hero-primary"
                  >

                    Explore Offers →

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
              src={heroImages[1].src}
              alt={heroImages[1].alt}
              loading="lazy"
            />

          </div>

          <div className="offers-cta-overlay" />

          <div className="offers-container">

            <div className="offers-cta-content">

              <span className="offers-hero-eyebrow">

                YOUR YERCAUD ADVENTURE AWAITS

              </span>

              <h2>

                We Look Forward to Welcoming You

              </h2>

              <p>

                Discover a memorable getaway
                at DNC Shevaroys Resorts & Spa.

              </p>

              <div className="offers-cta-actions">

                <a
                  href="/#booking"
                  className="offers-hero-primary"
                >

                  Book Your Stay →

                </a>

                <a
                  href={`tel:${resort.phone}`}
                  className="offers-hero-secondary"
                >

                  Call Our Resort

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

    </>

  );

}

export default Contact;
