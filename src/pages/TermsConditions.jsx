import React, {
  useState,
  useEffect,
  useRef
} from "react";

import Navbar from "../components/Navbar.jsx";

/* =============================================
   ORIGINAL RESORT POLICY CONTENT
============================================= */

const bookingPolicies = [

  "You are making a booking with the hotel directly.",

  "Please review the booking and cancellation policies for the bookings. In case you make a change or cancel the booking, the cancellation penalties specified may apply.",

  "You may be asked to furnish the form of payment and identification proofs during check-in.",

  "Other inclusions not listed as a part of this booking may be chargeable."

];

const cancellationPolicies = [

  {
    id: 1,
    title: "7 or more days prior to arrival",
    status: "Full Refund",
    type: "refund",
    amount: "100%",
    description:
      "If cancellation is done 7 or more days prior to arrival, then the full amount will be refunded."
  },

  {
    id: 2,
    title: "Between 5 - 7 days of arrival",
    status: "Cancellation Charge",
    type: "partial",
    amount: "50%",
    description:
      "If cancellation is done between 5 - 7 days of arrival, then 50% of the booking amount will be charged."
  },

  {
    id: 3,
    title: "Within 5 days of arrival",
    status: "Cancellation Charge",
    type: "charge",
    amount: "100%",
    description:
      "If cancellation is done within 5 days of arrival, then the full amount will be charged."
  },

  {
    id: 4,
    title: "No Show",
    status: "Booking Charge",
    type: "charge",
    amount: "100%",
    description:
      "If no show, then the full amount will be charged."
  }

];

const privacyPolicies = [

  "We are committed to ensuring that the guest's privacy is protected. Should we ask the visitor/guest to provide certain information by which they can be identified when using this website, then the visitor/guest can be assured that it will only be used in accordance with this privacy strategy.",

  "We at DNC Shevaroys Resorts & Spa are committed to the privacy of everyone who accesses our website www.dncshevaroys.com only collects personal data about the visitor/guest as needed to provide them with outstanding service, and to help process their request or provide them with information."

];

const policySections = [

  {
    id: "booking-terms",
    number: "01",
    title: "Terms and Conditions",
    icon: "document"
  },

  {
    id: "cancellation-rules",
    number: "02",
    title: "Cancellation Rules",
    icon: "calendar"
  },

  {
    id: "privacy-policy",
    number: "03",
    title: "Privacy Policy",
    icon: "shield"
  }

];

const heroImages = [

  {
    src: "/images/terms/villa-exterior.jpg",
    alt: "DNC Shevaroys villa exterior"
  },

  {
    src: "/images/terms/villa-bedroom.jpg",
    alt: "DNC Shevaroys villa bedroom"
  },

  {
    src: "/images/terms/villa-living-room.jpg",
    alt: "DNC Shevaroys villa living room"
  }

];

/* =============================================
   SVG ICON COMPONENT
============================================= */

function PolicyIcon({
  name,
  size = 24
}) {

  const icons = {

    document: (

      <>

        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />

        <path d="M14 2v6h6M8 13h8M8 17h8" />

      </>

    ),

    calendar: (

      <>

        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
        />

        <path d="M16 3v4M8 3v4M3 10h18M9 15h6M12 12v6" />

      </>

    ),

    shield: (

      <>

        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />

        <path d="m9 12 2 2 4-4" />

      </>

    ),

    print: (

      <>

        <path d="M6 9V3h12v6" />

        <rect
          x="3"
          y="9"
          width="18"
          height="9"
          rx="2"
        />

        <path d="M6 14h12v8H6zM17 12h1" />

      </>

    ),

    check: (

      <path d="m5 12 4 4L19 6" />

    ),

    phone: (

      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-.57 2.11L7.8 10.1a16 16 0 0 0 6.1 6.1l1.27-1.24a2 2 0 0 1 2.11-.57l3 .5a2 2 0 0 1 1.72 2.03Z" />

    ),

    mail: (

      <>

        <rect
          x="2"
          y="4"
          width="20"
          height="16"
          rx="2"
        />

        <path d="m2 6 10 7L22 6" />

      </>

    ),

    arrow: (

      <path d="M5 12h14m-7-7 7 7-7 7" />

    ),

    up: (

      <path d="m6 14 6-6 6 6" />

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

      {icons[name] || icons.document}

    </svg>

  );

}

/* =============================================
   TERMS PAGE HERO SLIDESHOW
============================================= */

function TermsHero() {

  const [active, setActive] = useState(0);

  const [playing, setPlaying] = useState(true);

  const [hovered, setHovered] = useState(false);

  const [focused, setFocused] = useState(false);

  const [visible, setVisible] = useState(true);

  const [reducedMotion, setReducedMotion] =
    useState(() =>

      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches

    );

  const heroRef = useRef(null);

  useEffect(() => {

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updateMotion() {

      setReducedMotion(media.matches);

    }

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

  useEffect(() => {

    if (
      !heroRef.current ||
      !("IntersectionObserver" in window)
    ) return;

    const observer = new IntersectionObserver(

      entries => {

        setVisible(
          entries[0].isIntersecting
        );

      }

    );

    observer.observe(heroRef.current);

    return () => observer.disconnect();

  }, []);

  useEffect(() => {

    if (
      !playing ||
      reducedMotion ||
      hovered ||
      focused ||
      !visible
    ) return;

    const timer = window.setInterval(() => {

      if (!document.hidden) {

        setActive(previous =>

          (previous + 1) % heroImages.length

        );

      }

    }, 5000);

    return () => window.clearInterval(timer);

  }, [
    playing,
    reducedMotion,
    hovered,
    focused,
    visible
  ]);

  return (

    <section
      className="terms-page-hero"
      ref={heroRef}
      aria-label="Resort policy banner"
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

      {heroImages.map((image, index) => (

        <div
          key={image.src}
          className={`terms-hero-slide ${
            active === index ? "active" : ""
          }`}
          aria-hidden={active !== index}
        >

          <img
            src={image.src}
            alt={image.alt}
            loading="eager"
            decoding="async"
            fetchPriority={
              index === 0 ? "high" : "auto"
            }
          />

        </div>

      ))}

      <div className="terms-hero-overlay" />

      <div className="terms-hero-content">

        <div className="terms-hero-icon">

          <PolicyIcon
            name="shield"
            size={38}
          />

        </div>

        <span className="terms-eyebrow">

          DNC SHEVAROYS RESORTS & SPA

        </span>

        <h1>Terms and Conditions</h1>

        <div className="terms-gold-divider" />

        <p>Resort Booking & Privacy Policies</p>

        <nav
          className="terms-breadcrumb"
          aria-label="Breadcrumb"
        >

          <a href="/">Home</a>

          <span aria-hidden="true">›</span>

          <span aria-current="page">

            Terms & Conditions

          </span>

        </nav>

      </div>

      <div className="terms-hero-controls">

        {heroImages.map((image, index) => (

          <button
            key={image.src}
            type="button"
            className={`terms-hero-dot ${
              active === index ? "active" : ""
            }`}
            aria-label={`Show image ${index + 1}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          />

        ))}

        <button
          type="button"
          className="terms-hero-pause"
          aria-label={
            playing
              ? "Pause slideshow"
              : "Play slideshow"
          }
          disabled={reducedMotion}
          onClick={() =>
            setPlaying(previous => !previous)
          }
        >

          {playing && !reducedMotion ? (

            <span aria-hidden="true">

              &#8545;

            </span>

          ) : (

            <span aria-hidden="true">

              &#9654;

            </span>

          )}

        </button>

      </div>

    </section>

  );

}

/* =============================================
   POLICY SECTION HEADING
============================================= */

function PolicyHeading({
  number,
  title,
  icon
}) {

  return (

    <div className="terms-policy-heading">

      <div className="terms-policy-icon">

        <PolicyIcon
          name={icon}
          size={27}
        />

      </div>

      <div>

        <span className="terms-policy-number">

          POLICY {number}

        </span>

        <h2>{title}</h2>

      </div>

    </div>

  );

}

/* =============================================
   CANCELLATION POLICY CARD
============================================= */

function CancellationCard({ policy }) {

  return (

    <article
      className={`terms-cancellation-card ${policy.type}`}
    >

      <span className="terms-cancellation-status">

        {policy.status}

      </span>

      <strong className="terms-cancellation-amount">

        {policy.amount}

      </strong>

      <h3>{policy.title}</h3>

      <p>{policy.description}</p>

    </article>

  );

}

/* =============================================
   MAIN TERMS AND CONDITIONS PAGE
============================================= */

function TermsConditions() {

  const [activeSection, setActiveSection] =
    useState("booking-terms");

  useEffect(() => {

    document.title =
      "Terms & Conditions | DNC Shevaroys Resorts & Spa";

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(

      entries => {

        const current = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio -
              a.intersectionRatio
          )[0];

        if (current) {

          setActiveSection(current.target.id);

        }

      },

      {
        rootMargin: "-15% 0px -45% 0px",
        threshold: 0
      }

    );

    policySections.forEach(section => {

      const element =
        document.getElementById(section.id);

      if (element) observer.observe(element);

    });

    return () => observer.disconnect();

  }, []);

  function printPolicy() {

    window.print();

  }

  function scrollToTop() {

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({

      top: 0,

      behavior: reduceMotion
        ? "auto"
        : "smooth"

    });

  }

  return (

    <>

      <Navbar />

      <main className="premium-terms-page">

        <TermsHero />

        <section className="terms-main-section">

          <div className="terms-container">

            {/* PAGE INTRODUCTION */}

            <div className="terms-page-introduction">

              <span className="terms-eyebrow">

                IMPORTANT GUEST INFORMATION

              </span>

              <h2>Our Resort Policies</h2>

              <div className="terms-gold-divider" />

              <p>

                Please review the following terms,
                cancellation rules and privacy
                policies before making your booking.

              </p>

            </div>

            <div className="terms-page-layout">

              {/* TABLE OF CONTENTS */}

              <aside className="terms-sidebar">

                <div className="terms-sidebar-card">

                  <h2>Contents</h2>

                  <nav aria-label="Policy sections">

                    {policySections.map(section => (

                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className={`terms-nav-link ${
                          activeSection === section.id
                            ? "active"
                            : ""
                        }`}
                        aria-current={
                          activeSection === section.id
                            ? "location"
                            : undefined
                        }
                        onClick={() =>
                          setActiveSection(section.id)
                        }
                      >

                        <PolicyIcon
                          name={section.icon}
                          size={19}
                        />

                        <span>{section.title}</span>

                      </a>

                    ))}

                  </nav>

                  <button
                    type="button"
                    className="terms-print-button"
                    onClick={printPolicy}
                  >

                    <PolicyIcon
                      name="print"
                      size={19}
                    />

                    Print Policies

                  </button>

                </div>

                {/* SIDEBAR CONTACT */}

                <div className="terms-sidebar-help">

                  <PolicyIcon
                    name="phone"
                    size={30}
                  />

                  <h3>Need Assistance?</h3>

                  <p>

                    Contact our reservation team
                    for clarification regarding
                    your booking.

                  </p>

                  <a href="tel:+919944999599">

                    +91 99449 99599

                  </a>

                  <a href="tel:+917449040100">

                    +91 74490 40100

                  </a>

                </div>

              </aside>

              {/* ORIGINAL POLICY CONTENT */}

              <div className="terms-policy-content">

                {/* TERMS AND CONDITIONS */}

                <section
                  id="booking-terms"
                  className="terms-policy-card"
                >

                  <PolicyHeading
                    number="01"
                    title="Terms and Conditions"
                    icon="document"
                  />

                  <div className="terms-card-divider" />

                  <ul className="terms-policy-list">

                    {bookingPolicies.map(
                      (policy, index) => (

                        <li key={index}>

                          <span className="terms-list-icon">

                            <PolicyIcon
                              name="check"
                              size={17}
                            />

                          </span>

                          <p>{policy}</p>

                        </li>

                      )
                    )}

                  </ul>

                </section>

                {/* ORIGINAL CANCELLATION RULES */}

                <section
                  id="cancellation-rules"
                  className="terms-policy-card"
                >

                  <PolicyHeading
                    number="02"
                    title="Cancellation Rules"
                    icon="calendar"
                  />

                  <div className="terms-card-divider" />

                  <div className="terms-cancellation-grid">

                    {cancellationPolicies.map(policy => (

                      <CancellationCard
                        key={policy.id}
                        policy={policy}
                      />

                    ))}

                  </div>

                  <div className="terms-policy-note">

                    <PolicyIcon
                      name="document"
                      size={21}
                    />

                    <p>

                      Please contact the resort
                      directly to clarify how these
                      cancellation rules apply
                      to your reservation.

                    </p>

                  </div>

                </section>

                {/* ORIGINAL PRIVACY POLICY */}

                <section
                  id="privacy-policy"
                  className="terms-policy-card"
                >

                  <PolicyHeading
                    number="03"
                    title="Privacy Policy"
                    icon="shield"
                  />

                  <div className="terms-card-divider" />

                  <p className="terms-privacy-intro">

                    This privacy policy sets out how
                    we use and protect any information
                    that the guest gives us when he
                    uses this website.

                  </p>

                  <ul className="terms-policy-list">

                    {privacyPolicies.map(
                      (policy, index) => (

                        <li key={index}>

                          <span className="terms-list-icon">

                            <PolicyIcon
                              name="check"
                              size={17}
                            />

                          </span>

                          <p>{policy}</p>

                        </li>

                      )
                    )}

                  </ul>

                </section>

                {/* CONTACT AND BOOKING CTA */}

                <section className="terms-contact-section">

                  <span className="terms-eyebrow">

                    WE ARE HERE TO HELP

                  </span>

                  <h2>Have Questions?</h2>

                  <p>

                    Reach out to our resort team
                    for booking and policy assistance.

                  </p>

                  <div className="terms-contact-details">

                    <a href="tel:+919944999599">

                      <PolicyIcon
                        name="phone"
                        size={20}
                      />

                      +91 99449 99599

                    </a>

                    <a href="mailto:reservations@hotelshevaroys.com">

                      <PolicyIcon
                        name="mail"
                        size={20}
                      />

                      reservations@hotelshevaroys.com

                    </a>

                  </div>

                  <div className="terms-contact-actions">

                    <a
                      href="/contact-us"
                      className="terms-primary-button"
                    >

                      Contact Us

                      <PolicyIcon
                        name="arrow"
                        size={19}
                      />

                    </a>

                    <a
                      href="/#booking"
                      className="terms-outline-button"
                    >

                      Book Your Stay

                    </a>

                  </div>

                </section>

                <div className="terms-bottom-actions">

                  <a href="/">

                    Return to Home

                  </a>

                  <button
                    type="button"
                    onClick={scrollToTop}
                  >

                    Back to Top

                    <PolicyIcon
                      name="up"
                      size={20}
                    />

                  </button>

                </div>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* GLOBAL FOOTER IS PROVIDED BY APP.JSX */}

    </>

  );

}

export default TermsConditions;
