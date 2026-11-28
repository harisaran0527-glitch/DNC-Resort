import React, { useState } from "react";

/* =========================================
   DNC SHEVAROYS PREMIUM OFFER CARD
========================================= */

function OfferCard({ offer }) {

  const [imageLoaded, setImageLoaded] =
    useState(false);

  const [imageError, setImageError] =
    useState(false);

  /* PREVENT INVALID OFFER DATA */

  if (!offer) return null;

  /* OFFER CATEGORY ICONS */

  function CategoryIcon() {

    switch (offer.category) {

      case "Stay Offers":

        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M3 18V6M21 18v-7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7M3 15h18M3 18v3M21 18v3M7 9V6h10v3" />
          </svg>
        );

      case "Wellness":

        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M12 22C5 18 2 12 3 6c5 0 9 4 9 10" />

            <path d="M12 22c7-4 10-10 9-16-5 0-9 4-9 10" />

            <path d="M12 16V2" />
          </svg>
        );

      case "Adventure":

        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="m2 20 7-12 5 8 3-5 5 9H2Z" />

            <circle cx="17" cy="5" r="2" />
          </svg>
        );

      case "Dining & Bar":

        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M20 3c-4 3-5 7-5 11h5M20 3v18" />
          </svg>
        );

      default:

        return (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M20 3H10L2 11l11 11 9-9V5a2 2 0 0 0-2-2Z" />

            <circle cx="16" cy="8" r="2" />
          </svg>
        );

    }

  }

  return (

    <article className="premium-offer-card">

      {/* =================================
          ORIGINAL OFFER IMAGE
      ================================= */}

      <div className="premium-offer-image-wrapper">

        {!imageLoaded && !imageError && (

          <div
            className="premium-offer-image-loading"
            aria-hidden="true"
          />

        )}

        {!imageError ? (

          <img
            src={offer.image}
            alt={offer.imageAlt || offer.title}
            className={`premium-offer-image ${
              imageLoaded ? "image-loaded" : ""
            }`}
            loading="lazy"
            decoding="async"
            draggable="false"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />

        ) : (

          <div
            className="premium-offer-image-fallback"
            role="img"
            aria-label="Offer photo unavailable"
          >

            <span>DNC SHEVAROYS</span>

            <p>{offer.title}</p>

          </div>

        )}

        {/* CINEMATIC OVERLAY */}

        <div className="premium-offer-image-overlay" />

        {/* DISCOUNT BADGE */}

        {offer.badge && (

          <div className="premium-offer-discount">

            <span>
              EXCLUSIVE OFFER
            </span>

            <strong>
              {offer.badge}
            </strong>

          </div>

        )}

        {/* OFFER CATEGORY */}

        <div className="premium-offer-category">

          <CategoryIcon />

          <span>{offer.category}</span>

        </div>

        {/* IMAGE DETAIL BUTTON */}

        <a
          href={offer.detailsLink}
          className="premium-offer-image-link"
          aria-label={`View ${offer.title} details`}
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

            <path d="M7 17 17 7M7 7h10v10" />

          </svg>

        </a>

      </div>

      {/* =================================
          OFFER CONTENT
      ================================= */}

      <div className="premium-offer-content">

        <span className="premium-offer-eyebrow">

          DNC SHEVAROYS EXPERIENCES

        </span>

        <h3 className="premium-offer-title">

          {offer.title}

        </h3>

        <div className="premium-offer-divider" />

        <p className="premium-offer-description">

          {offer.shortDescription}

        </p>

        {/* =================================
            OFFER BENEFITS
        ================================= */}

        {Array.isArray(offer.benefits) &&
          offer.benefits.length > 0 && (

          <ul className="premium-offer-benefits">

            {offer.benefits.map((benefit, index) => (

              <li key={`${benefit}-${index}`}>

                <span
                  className="premium-benefit-icon"
                  aria-hidden="true"
                >

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >

                    <path d="m5 12 4 4L19 6" />

                  </svg>

                </span>

                <span>{benefit}</span>

              </li>

            ))}

          </ul>

        )}

        {/* =================================
            OFFER PRICE
        ================================= */}

        {typeof offer.price === "number" && (

          <div className="premium-offer-price">

            <strong>

              ₹{offer.price.toLocaleString("en-IN")}

            </strong>

            {offer.priceUnit && (

              <span>

                / {offer.priceUnit}

              </span>

            )}

          </div>

        )}

        {/* MINIMUM STAY CONDITION */}

        {offer.minimumNights && (

          <div className="premium-offer-condition">

            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >

              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="3"
              />

              <path d="M8 3v4M16 3v4M3 10h18" />

            </svg>

            <span>

              Minimum {offer.minimumNights}-night stay

            </span>

          </div>

        )}

        {/* DIRECT BOOKING CONDITION */}

        {offer.bookingRequired && (

          <p className="premium-offer-eligibility">

            Eligible direct bookings only.
            Terms and availability apply.

          </p>

        )}

        {/* AGE RESTRICTED INFORMATION */}

        {offer.ageRestricted && (

          <p className="premium-offer-eligibility">

            Applicable legal drinking-age
            restrictions and resort terms apply.

          </p>

        )}

        {/* =================================
            OFFER ACTION BUTTONS
        ================================= */}

        <div className="premium-offer-actions">

          <a
            href={offer.detailsLink}
            className="premium-offer-details-button"
          >

            More Info

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >

              <path d="m9 18 6-6-6-6" />

            </svg>

          </a>

          <a
            href={offer.actionLink || "/contact-us"}
            className="premium-offer-action-button"
          >

            {offer.actionLabel || "Contact Us"}

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >

              <path d="M4 12h16M14 6l6 6-6 6" />

            </svg>

          </a>

        </div>

      </div>

    </article>

  );

}

export default OfferCard;
