import React, { useState } from "react";

/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   PREMIUM GLOBAL FOOTER
================================================== */

const resort = {
  name: "DNC Shevaroys Resorts & Spa",

  address:
    "No. 1, Government Hospital Road, Yercaud, Salem, Tamil Nadu - 636601",

  phone: "+919944999599",

  phone2: "+917449040100",

  email: "reservations@hotelshevaroys.com",

  latitude: 11.782064723184726,

  longitude: 78.21261543527613,

  logo: "/logos/footer-logo.png",

  background:
    "/images/footer/footer-background.jpg"
};

/* ==================================================
   ORIGINAL NEWSLETTER CONFIGURATION
================================================== */

const newsletterConfig = {

  endpoint:
    "https://bookings.simplotel.com/property/11487/page/931772/webform/5024",

  method: "POST",

  widgetId: "iwbjmi",

  fieldName: "form-iwbjmi-item-1"

};

/* ==================================================
   FOOTER NAVIGATION LINKS
================================================== */

const quickLinks = [

  { label: "Home", href: "/" },

  { label: "Rooms", href: "/rooms" },

  { label: "Offers", href: "/offers" },

  { label: "Dining", href: "/dining" },

  {
    label: "Meetings & Events",
    href: "/meetings-events"
  },

  { label: "Spa", href: "/spa" },

  { label: "Activities", href: "/activities" },

  { label: "Facilities", href: "/facilities" }

];

const exploreLinks = [

  { label: "Gallery", href: "/gallery" },

  { label: "Attractions", href: "/attractions" },

  { label: "Location", href: "/location" },

  { label: "Contact Us", href: "/contact-us" },

  {
    label: "360° Virtual Tour",

    href:
      "/360-vr",

    external: true
  },

  { label: "FAQs", href: "/faqs" },

  {
    label: "Terms & Conditions",
    href: "/terms-conditions"
  }

];

/* ==================================================
   ORIGINAL SOCIAL MEDIA LINKS
================================================== */

const socialLinks = [

  {
    name: "Facebook",

    icon: "facebook",

    href:
      "https://www.facebook.com/people/DNC-Shevaroys-resorts-spa/61563368680357/#"
  },

  {
    name: "Instagram",

    icon: "instagram",

    href:
      "https://www.instagram.com/dncshevaroysresorts/"
  },

  {
    name: "Tripadvisor",

    icon: "tripadvisor",

    href:
      "https://www.tripadvisor.in/Hotel_Review-g1009352-d1193075-Reviews-DNC_Shevaroys_Resorts_Spa-Yercaud_Salem_District_Tamil_Nadu.html"
  },

  {
    name: "360° Virtual Tour",

    icon: "virtualTour",

    href:
      "/360-vr"
  }

];

/* ==================================================
   FOOTER ICON COMPONENT
================================================== */

function FooterIcon({
  type,
  size = 22
}) {

  const paths = {

    facebook: (

      <path
        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"
      />

    ),

    instagram: (

      <>

        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
        />

        <circle
          cx="12"
          cy="12"
          r="4"
        />

        <circle
          cx="17.5"
          cy="6.5"
          r="0.8"
          fill="currentColor"
        />

      </>

    ),

    tripadvisor: (

      <>

        <path d="M2 7h20M7 6l5-3 5 3" />

        <circle
          cx="7"
          cy="12"
          r="5"
        />

        <circle
          cx="17"
          cy="12"
          r="5"
        />

        <circle
          cx="7"
          cy="12"
          r="1.5"
          fill="currentColor"
        />

        <circle
          cx="17"
          cy="12"
          r="1.5"
          fill="currentColor"
        />

        <path d="m10 16 2 3 2-3" />

      </>

    ),

    virtualTour: (

      <>

        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" />

        <circle
          cx="12"
          cy="12"
          r="3"
        />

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

    arrow: (

      <path d="M4 12h16m-6-6 6 6-6 6" />

    ),

    chevron: (

      <path d="m9 5 7 7-7 7" />

    ),

    external: (

      <>

        <path d="M14 3h7v7M21 3 10 14" />

        <path d="M21 14v7H3V3h7" />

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

    shield: (

      <>

        <path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6Z" />

        <path d="m8 12 3 3 5-6" />

      </>

    ),

    up: (

      <path d="m5 12 7-7 7 7M12 5v16" />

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

      {paths[type] || paths.arrow}

    </svg>

  );

}

/* ==================================================
   GOOGLE MAPS LINK
================================================== */

function getDirectionsLink() {

  const destination = encodeURIComponent(

    `${resort.latitude},${resort.longitude}`

  );

  return (

    "https://www.google.com/maps/dir/?api=1" +

    `&destination=${destination}`

  );

}

/* ==================================================
   NEWSLETTER FORM
================================================== */

function FooterNewsletter() {

  const [email, setEmail] =
    useState("");

  const [error, setError] =
    useState("");

  const [status, setStatus] =
    useState("");

  function handleSubmit(event) {

    event.preventDefault();

    setError("");

    setStatus("");

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {

      setError(
        "Please enter a valid email address."
      );

      return;

    }

    /*
      Live newsletter integration pending.

      Do not submit directly to the original
      endpoint until authorized CAPTCHA and
      API integration are configured.
    */

    setStatus(

      "Online subscription is currently unavailable. " +

      "Please contact our resort team to subscribe."

    );

  }

  const subscriptionEmail =

    `mailto:${resort.email}` +

    `?subject=${encodeURIComponent(
      "Newsletter Subscription Request"
    )}` +

    `&body=${encodeURIComponent(

      "Hello DNC Shevaroys Team,\n\n" +

      "I would like to subscribe to your newsletter.\n\n" +

      `Email: ${email.trim()}`

    )}`;

  return (

    <section

      className="premium-footer-newsletter"

      aria-label="Newsletter subscription"

    >

      <div className="premium-footer-container">

        <div className="footer-newsletter-layout">

          <div className="footer-newsletter-content">

            <div className="footer-newsletter-icon">

              <FooterIcon
                type="mail"
                size={30}
              />

            </div>

            <div>

              <span className="footer-eyebrow">

                STAY CONNECTED

              </span>

              <h2>Newsletter Sign-in</h2>

              <p>

                Discover our latest news,
                special offers and resort experiences.

              </p>

            </div>

          </div>

          <div className="footer-newsletter-form-area">

            <form

              className="footer-newsletter-form"

              onSubmit={handleSubmit}

              noValidate

            >

              <div className="footer-newsletter-input">

                <label

                  htmlFor="footer-newsletter-email"

                  className="footer-visually-hidden"

                >

                  Email address

                </label>

                <FooterIcon

                  type="mail"

                  size={20}

                />

                <input

                  id="footer-newsletter-email"

                  name={newsletterConfig.fieldName}

                  type="email"

                  value={email}

                  placeholder="Enter your email address"

                  autoComplete="email"

                  required

                  maxLength={200}

                  aria-invalid={Boolean(error)}

                  aria-describedby={

                    error

                      ? "footer-newsletter-error"

                      : undefined

                  }

                  onChange={event => {

                    setEmail(event.target.value);

                    setError("");

                    setStatus("");

                  }}

                />

              </div>

              <button

                type="submit"

                className="footer-subscribe-button"

              >

                SUBSCRIBE

                <FooterIcon

                  type="arrow"

                  size={18}

                />

              </button>

            </form>

            {error && (

              <p

                id="footer-newsletter-error"

                className="footer-newsletter-error"

                role="alert"

              >

                {error}

              </p>

            )}

            {status && (

              <div

                className="footer-newsletter-status"

                role="status"

              >

                <p>{status}</p>

                <a href={subscriptionEmail}>

                  Request subscription via email →

                </a>

              </div>

            )}

            <p className="footer-newsletter-notice">

              <FooterIcon

                type="shield"

                size={15}

              />

              Online subscription integration pending.

            </p>

          </div>

        </div>

      </div>

    </section>

  );

}

/* ==================================================
   FOOTER BRAND AND SOCIAL LINKS
================================================== */

function FooterBrand() {

  const [logoError, setLogoError] =
    useState(false);

  return (

    <div className="footer-brand-column">

      <a

        href="/"

        className="footer-brand-logo"

        aria-label="DNC Shevaroys home"

      >

        {!logoError ? (

          <img

            src={resort.logo}

            alt={resort.name}

            loading="lazy"

            decoding="async"

            onError={() => setLogoError(true)}

          />

        ) : (

          <span className="footer-logo-fallback">

            DNC SHEVAROYS

            <small>RESORTS & SPA</small>

          </span>

        )}

      </a>

      <div className="footer-brand-divider" />

      <p className="footer-brand-description">

        Discover comfort, relaxation and
        unforgettable experiences in the
        beautiful hills of Yercaud.

      </p>

      <span className="footer-social-label">

        FOLLOW US

      </span>

      <div className="footer-social-links">

        {socialLinks.map(item => (

          <a

            key={item.name}

            href={item.href}

            target="_blank"

            rel="noopener noreferrer"

            className="footer-social-button"

            aria-label={item.name}

            title={item.name}

          >

            <FooterIcon

              type={item.icon}

              size={20}

            />

          </a>

        ))}

      </div>

    </div>

  );

}

/* ==================================================
   FOOTER NAVIGATION COLUMN
================================================== */

function FooterLinkColumn({
  title,
  links
}) {

  return (

    <nav

      className="footer-link-column"

      aria-label={title}

    >

      <h3>{title}</h3>

      <div className="footer-column-divider" />

      <ul className="footer-navigation-list">

        {links.map(item => (

          <li key={item.href}>

            <a

              href={item.href}

              target={

                item.external

                  ? "_blank"

                  : undefined

              }

              rel={

                item.external

                  ? "noopener noreferrer"

                  : undefined

              }

            >

              <FooterIcon

                type="chevron"

                size={14}

              />

              <span>{item.label}</span>

              {item.external && (

                <FooterIcon

                  type="external"

                  size={12}

                />

              )}

            </a>

          </li>

        ))}

      </ul>

    </nav>

  );

}

/* ==================================================
   FOOTER CONTACT INFORMATION
================================================== */

function FooterContact() {

  const [copyStatus, setCopyStatus] =
    useState("");

  async function handleCopyAddress() {

    try {

      if (

        !navigator.clipboard ||

        !window.isSecureContext

      ) {

        throw new Error(

          "Clipboard unavailable"

        );

      }

      await navigator.clipboard.writeText(

        resort.address

      );

      setCopyStatus("Address copied!");

    } catch {

      setCopyStatus(

        "Please copy the address manually."

      );

    }

  }

  return (

    <div className="footer-contact-column">

      <h3>Contact Us</h3>

      <div className="footer-column-divider" />

      {/* RESORT ADDRESS */}

      <div className="footer-contact-item">

        <div className="footer-contact-icon">

          <FooterIcon type="location" />

        </div>

        <div className="footer-contact-text">

          <span>RESORT ADDRESS</span>

          <p>{resort.address}</p>

          <button

            type="button"

            className="footer-copy-address"

            onClick={handleCopyAddress}

          >

            <FooterIcon

              type="copy"

              size={14}

            />

            Copy Address

          </button>

          {copyStatus && (

            <p

              className="footer-copy-status"

              role="status"

            >

              {copyStatus}

            </p>

          )}

        </div>

      </div>

      {/* RESORT PHONE NUMBERS */}

      <div className="footer-contact-item">

        <div className="footer-contact-icon">

          <FooterIcon type="phone" />

        </div>

        <div className="footer-contact-text">

          <span>CONTACT NUMBERS</span>

          <a href={`tel:${resort.phone}`}>

            +91 99449 99599

          </a>

          <a href={`tel:${resort.phone2}`}>

            +91 74490 40100

          </a>

        </div>

      </div>

      {/* RESORT EMAIL */}

      <div className="footer-contact-item">

        <div className="footer-contact-icon">

          <FooterIcon type="mail" />

        </div>

        <div className="footer-contact-text">

          <span>EMAIL ADDRESS</span>

          <a

            href={`mailto:${resort.email}?Subject=Enquiry`}

          >

            {resort.email}

          </a>

        </div>

      </div>

      {/* CONTACT ACTIONS */}

      <div className="footer-contact-actions">

        <a

          href={getDirectionsLink()}

          target="_blank"

          rel="noopener noreferrer"

          className="footer-direction-link"

        >

          <FooterIcon

            type="location"

            size={17}

          />

          Get Directions

          <FooterIcon

            type="external"

            size={12}

          />

        </a>

        <a

          href="/#booking"

          className="footer-book-button"

        >

          Book Your Stay

          <FooterIcon

            type="arrow"

            size={18}

          />

        </a>

      </div>

    </div>

  );

}

/* ==================================================
   FOOTER BOTTOM BAR
================================================== */

function FooterBottom() {

  function scrollToTop() {

    const reducedMotion = window.matchMedia(

      "(prefers-reduced-motion: reduce)"

    ).matches;

    window.scrollTo({

      top: 0,

      behavior:

        reducedMotion

          ? "auto"

          : "smooth"

    });

  }

  return (

    <div className="premium-footer-bottom">

      <div className="premium-footer-container">

        <div className="footer-bottom-layout">

          <div className="footer-bottom-brand">

            <p>

              DNC Shevaroys Resorts & Spa, Yercaud

            </p>

            <span>

              Original website platform:

              {" "}

              <a

                href="https://www.simplotel.com"

                target="_blank"

                rel="noopener noreferrer"

              >

                Simplotel

              </a>

            </span>

          </div>

          <nav

            className="footer-legal-links"

            aria-label="Legal and information links"

          >

            <a href="/terms-conditions">

              Terms & Conditions

            </a>

            <a href="/faqs">

              FAQs

            </a>

            <a href="/sitemap.html">

              Sitemap

            </a>

          </nav>

          <button

            type="button"

            className="footer-back-to-top"

            onClick={scrollToTop}

            aria-label="Back to top"

            title="Back to top"

          >

            <FooterIcon

              type="up"

              size={20}

            />

          </button>

        </div>

      </div>

    </div>

  );

}

/* ==================================================
   MAIN REUSABLE FOOTER COMPONENT
================================================== */

function Footer() {

  return (

    <footer className="premium-global-footer">

      {/* NEWSLETTER SECTION */}

      <FooterNewsletter />

      {/* MAIN FOOTER */}

      <div className="premium-footer-main">

        <div

          className="footer-background"

          style={{

            backgroundImage:

              `url("${resort.background}")`

          }}

          aria-hidden="true"

        />

        <div

          className="footer-background-overlay"

          aria-hidden="true"

        />

        <div className="premium-footer-container">

          <div className="premium-footer-grid">

            {/* BRAND AND SOCIAL MEDIA */}

            <FooterBrand />

            {/* QUICK LINKS */}

            <FooterLinkColumn

              title="Quick Links"

              links={quickLinks}

            />

            {/* EXPLORE LINKS */}

            <FooterLinkColumn

              title="Explore More"

              links={exploreLinks}

            />

            {/* CONTACT INFORMATION */}

            <FooterContact />

          </div>

        </div>

      </div>

      {/* LEGAL LINKS AND BOTTOM BAR */}

      <FooterBottom />

    </footer>

  );

}

export default Footer;
