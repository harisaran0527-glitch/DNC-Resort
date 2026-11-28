import React, {
  useState,
  useMemo
} from "react";

import Navbar from "../components/Navbar.jsx";

/* =============================================
   ORIGINAL WEBSITE SITEMAP DATA
============================================= */

const sitemapCategories = [

  {
    id: "main",
    title: "Explore Our Resort",
    subtitle: "Discover DNC Shevaroys",
    icon: "home",

    links: [

      { name: "Home", path: "/" },

      { name: "Rooms & Villas", path: "/rooms" },

      { name: "Offers", path: "/offers" },

      { name: "Dining", path: "/dining" },

      {
        name: "Meetings & Events",
        path: "/meetings-events"
      },

      { name: "Spa", path: "/spa" },

      { name: "Facilities", path: "/facilities" },

      { name: "Activities", path: "/activities" },

      { name: "Gallery", path: "/gallery" },

      { name: "Attractions", path: "/attractions" },

      { name: "Location", path: "/location" },

      { name: "Contact Us", path: "/contact-us" }

    ]

  },

  {
    id: "rooms",
    title: "Rooms & Villas",
    subtitle: "Find your perfect hillside retreat",
    icon: "bed",

    links: [

      { name: "Rose", path: "/rooms/rose" },

      { name: "Orchid", path: "/rooms/orchid" },

      { name: "Tulip", path: "/rooms/tulip" },

      { name: "Dahlia", path: "/rooms/dahlia" },

      {
        name: "Bougainvillea",
        path: "/rooms/bougainvillea"
      },

      { name: "Lily", path: "/rooms/lily" },

      {
        name: "Deluxe Villa",
        path: "/rooms/deluxe-villa"
      },

      {
        name: "Luxury Villa",
        path: "/rooms/luxury-villa"
      },

      {
        name: "Family Villa",
        path: "/rooms/family-villa"
      }

    ]

  },

  {
    id: "offers",
    title: "Exclusive Offers",
    subtitle: "Explore our special packages",
    icon: "offer",

    links: [

      {
        name: "Instant 25% Discount on Direct Bookings",
        path: "/offers/instant-25-discount-on-direct-bookings"
      },

      {
        name: "20% Discount on Spa Services",
        path: "/offers/20-discount-on-spa-services"
      },

      {
        name: "10% Discount on Jeep Safari",
        path: "/offers/10-discount-on-jeep-safari"
      },

      {
        name: "Happy Hours",
        path: "/offers/happy-hours"
      },

      {
        name: "Stay Longer, Save More",
        path: "/offers/stay-longer-save-more"
      },

      {
        name: "Waterfall Trek Package",
        path: "/offers/waterfall-trek-package"
      },

      {
        name: "Beer Fest",
        path: "/offers/beer-fest"
      }

    ]

  },

  {
    id: "dining",
    title: "Dining Experiences",
    subtitle: "Discover our restaurants",
    icon: "dining",

    links: [

      {
        name: "Shevaroys Signature",
        path: "/dining/shevaroys-signature"
      },

      {
        name: "Above Clouds",
        path: "/dining/above-clouds"
      },

      {
        name: "Silver Oak",
        path: "/dining/silver-oak"
      }

    ]

  },

  {
    id: "information",
    title: "Guest Information",
    subtitle: "Everything you need to know",
    icon: "help",

    links: [

      {
        name: "Terms & Conditions",
        path: "/terms-conditions"
      },

      {
        name: "Frequently Asked Questions",
        path: "/faqs"
      },

      {
        name: "Sitemap",
        path: "/sitemap.html"
      },

      {
        name: "Sitemap (Alternative URL)",
        path: "/sitemap"
      }

    ]

  },

  {
    id: "virtual-tour",
    title: "Virtual Experience",
    subtitle: "Explore the resort from anywhere",
    icon: "virtual",

    links: [

      {
        name: "360° Virtual Tour",
        path: "/360-vr"
      }

    ]

  }

];

const totalLinks = sitemapCategories.reduce(

  (total, category) =>
    total + category.links.length,

  0

);

/* =============================================
   SVG ICONS
============================================= */

function SitemapIcon({
  name,
  size = 24
}) {

  const icons = {

    sitemap: (

      <>

        <rect x="9" y="2" width="6" height="6" rx="1" />

        <rect x="2" y="16" width="6" height="6" rx="1" />

        <rect x="16" y="16" width="6" height="6" rx="1" />

        <path d="M12 8v4M5 16v-4h14v4" />

      </>

    ),

    home: (

      <>

        <path d="m3 10 9-8 9 8" />

        <path d="M5 9v13h14V9M9 22v-8h6v8" />

      </>

    ),

    bed: (

      <>

        <path d="M3 19V5M21 19v-8M3 16h18" />

        <path d="M3 9h6a3 3 0 0 1 3 3v4M12 9h6a3 3 0 0 1 3 3" />

      </>

    ),

    offer: (

      <>

        <path d="M20 13 11 22 2 13V2h11l9 9Z" />

        <circle cx="7" cy="7" r="1.5" />

      </>

    ),

    dining: (

      <>

        <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19" />

        <path d="M20 3c-4 2-5 6-5 10h5M20 3v19" />

      </>

    ),

    help: (

      <>

        <circle cx="12" cy="12" r="10" />

        <path d="M9 9a3 3 0 1 1 5 2c-1.3.8-2 1.4-2 3M12 18h.01" />

      </>

    ),

    virtual: (

      <>

        <rect x="2" y="5" width="20" height="14" rx="3" />

        <circle cx="7" cy="12" r="2" />

        <circle cx="17" cy="12" r="2" />

        <path d="m10 19 2-3 2 3" />

      </>

    ),

    search: (

      <>

        <circle cx="10.5" cy="10.5" r="7" />

        <path d="m16 16 5 5" />

      </>

    ),

    arrow: (

      <path d="M5 12h14m-7-7 7 7-7 7" />

    ),

    chevron: (

      <path d="m9 18 6-6-6-6" />

    ),

    close: (

      <path d="m6 6 12 12M18 6 6 18" />

    ),

    grid: (

      <>

        <rect x="3" y="3" width="7" height="7" rx="1" />

        <rect x="14" y="3" width="7" height="7" rx="1" />

        <rect x="3" y="14" width="7" height="7" rx="1" />

        <rect x="14" y="14" width="7" height="7" rx="1" />

      </>

    ),

    calendar: (

      <>

        <rect x="3" y="5" width="18" height="16" rx="2" />

        <path d="M8 3v4M16 3v4M3 10h18m-14 6 3 3 6-6" />

      </>

    ),

    phone: (

      <path d="M22 17v3a2 2 0 0 1-2 2C10 21 3 14 2 4a2 2 0 0 1 2-2h3l2 6-3 3a16 16 0 0 0 7 7l3-3 6 2Z" />

    ),

    mail: (

      <>

        <rect x="2" y="4" width="20" height="16" rx="2" />

        <path d="m2 6 10 7L22 6" />

      </>

    ),

    external: (

      <>

        <path d="M13 3h8v8M21 3 10 14" />

        <path d="M21 14v6H4V3h6" />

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

      {icons[name] || icons.sitemap}

    </svg>

  );

}

/* =============================================
   SITEMAP HERO
============================================= */

function SitemapHero() {

  return (

    <section className="sitemap-page-hero">

      <div
        className="sitemap-hero-pattern"
        aria-hidden="true"
      />

      <div className="sitemap-hero-content">

        <div className="sitemap-hero-icon">

          <SitemapIcon
            name="sitemap"
            size={42}
          />

        </div>

        <span className="sitemap-eyebrow">

          EXPLORE OUR WEBSITE

        </span>

        <h1>Sitemap</h1>

        <div className="sitemap-gold-divider" />

        <p>

          Discover everything DNC Shevaroys
          Resorts &amp; Spa has to offer.

        </p>

        <nav
          className="sitemap-breadcrumb"
          aria-label="Breadcrumb"
        >

          <a href="/">Home</a>

          <span aria-hidden="true">›</span>

          <span aria-current="page">

            Sitemap

          </span>

        </nav>

      </div>

    </section>

  );

}

/* =============================================
   SITEMAP CATEGORY CARD
============================================= */

function SitemapCategoryCard({
  category
}) {

  const currentPath =
    window.location.pathname
      .replace(/\/+$/, "") || "/";

  return (

    <article className="premium-sitemap-card">

      <div className="sitemap-card-header">

        <div className="sitemap-category-icon">

          <SitemapIcon
            name={category.icon}
            size={27}
          />

        </div>

        <div className="sitemap-card-heading">

          <span>

            {category.links.length}{" "}

            {category.links.length === 1
              ? "Link"
              : "Links"}

          </span>

          <h2>{category.title}</h2>

        </div>

      </div>

      <p className="sitemap-card-subtitle">

        {category.subtitle}

      </p>

      <div className="sitemap-card-divider" />

      <ul className="sitemap-links-list">

        {category.links.map(link => {

          const isCurrent =
            currentPath === link.path;

          return (

            <li key={link.path}>

              <a

                href={link.path}

                className={`sitemap-page-link ${
                  isCurrent
                    ? "current"
                    : ""
                }`}

                aria-current={
                  isCurrent
                    ? "page"
                    : undefined
                }

              >

                <span className="sitemap-link-icon">

                  <SitemapIcon
                    name="chevron"
                    size={17}
                  />

                </span>

                <span className="sitemap-link-name">

                  {link.name}

                </span>

                {isCurrent ? (

                  <span className="sitemap-current-label">

                    Current

                  </span>

                ) : (

                  <SitemapIcon
                    name="arrow"
                    size={16}
                  />

                )}

              </a>

            </li>

          );

        })}

      </ul>

    </article>

  );

}

/* =============================================
   MAIN SITEMAP PAGE
============================================= */

function Sitemap() {

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("all");

  /* =====================================
     LIVE SEARCH AND CATEGORY FILTER
  ===================================== */

  const filteredCategories = useMemo(() => {

    const query =
      search.trim().toLowerCase();

    return sitemapCategories

      .filter(category =>

        selectedCategory === "all" ||
        category.id === selectedCategory

      )

      .map(category => ({

        ...category,

        links: category.links.filter(link => {

          const searchableContent = [

            category.title,

            category.subtitle,

            link.name,

            link.path

          ].join(" ").toLowerCase();

          return query

            .split(/\s+/)

            .every(word =>

              searchableContent.includes(word)

            );

        })

      }))

      .filter(category =>
        category.links.length > 0
      );

  }, [
    search,
    selectedCategory
  ]);

  const resultCount =
    filteredCategories.reduce(

      (total, category) =>
        total + category.links.length,

      0

    );

  function resetFilters() {

    setSearch("");

    setSelectedCategory("all");

  }

  /* =====================================
     MAIN PAGE USER INTERFACE
  ===================================== */

  return (

    <>

      <Navbar />

      <main className="premium-sitemap-page">

        <SitemapHero />

        {/* INTRODUCTION */}

        <section className="sitemap-intro-section">

          <div className="sitemap-container">

            <div className="sitemap-section-heading">

              <span className="sitemap-eyebrow">

                WEBSITE DIRECTORY

              </span>

              <h2>Find Your Way</h2>

              <div className="sitemap-gold-divider" />

              <p>

                Browse our complete website directory
                to discover accommodations, dining,
                exclusive offers, activities and
                everything you need to plan your
                stay in Yercaud.

              </p>

            </div>

            {/* DIRECTORY STATISTICS */}

            <div className="sitemap-statistics-grid">

              <div className="sitemap-statistic-card">

                <SitemapIcon
                  name="sitemap"
                  size={32}
                />

                <strong>{totalLinks}</strong>

                <span>Website Links</span>

              </div>

              <div className="sitemap-statistic-card">

                <SitemapIcon
                  name="grid"
                  size={32}
                />

                <strong>

                  {sitemapCategories.length}

                </strong>

                <span>Navigation Categories</span>

              </div>

              <a
                className="sitemap-statistic-card"
                href="/360-vr"
              >

                <SitemapIcon
                  name="virtual"
                  size={32}
                />

                <strong>360°</strong>

                <span>Virtual Resort Tour</span>

              </a>

            </div>

          </div>

        </section>

        {/* SEARCHABLE SITEMAP DIRECTORY */}

        <section className="sitemap-directory-section">

          <div className="sitemap-container">

            {/* SEARCH PANEL */}

            <div className="sitemap-filter-panel">

              <label

                htmlFor="sitemap-search"

                className="sitemap-search-label"

              >

                Find a website page

              </label>

              <div className="sitemap-search-wrapper">

                <SitemapIcon
                  name="search"
                  size={23}
                />

                <input

                  id="sitemap-search"

                  type="search"

                  value={search}

                  placeholder="Search rooms, offers, dining, activities..."

                  autoComplete="off"

                  onChange={event =>

                    setSearch(event.target.value)

                  }

                />

                {search && (

                  <button

                    type="button"

                    className="sitemap-search-clear"

                    aria-label="Clear search"

                    onClick={() => setSearch("")}

                  >

                    <SitemapIcon
                      name="close"
                      size={20}
                    />

                  </button>

                )}

              </div>

              {/* CATEGORY FILTERS */}

              <div

                className="sitemap-category-filters"

                role="group"

                aria-label="Filter website links"

              >

                <button

                  type="button"

                  className={`sitemap-filter-button ${
                    selectedCategory === "all"
                      ? "active"
                      : ""
                  }`}

                  aria-pressed={
                    selectedCategory === "all"
                  }

                  onClick={() =>

                    setSelectedCategory("all")

                  }

                >

                  All Links

                  <span>{totalLinks}</span>

                </button>

                {sitemapCategories.map(category => (

                  <button

                    key={category.id}

                    type="button"

                    className={`sitemap-filter-button ${
                      selectedCategory === category.id
                        ? "active"
                        : ""
                    }`}

                    aria-pressed={
                      selectedCategory === category.id
                    }

                    onClick={() =>

                      setSelectedCategory(category.id)

                    }

                  >

                    <SitemapIcon

                      name={category.icon}

                      size={18}

                    />

                    {category.title}

                    <span>

                      {category.links.length}

                    </span>

                  </button>

                ))}

              </div>

            </div>

            {/* RESULTS COUNTER */}

            <div className="sitemap-results-bar">

              <p role="status">

                Showing{" "}

                <strong>{resultCount}</strong>

                {" "}of {totalLinks} website links

              </p>

              {(search ||
                selectedCategory !== "all") && (

                <button

                  type="button"

                  className="sitemap-reset-button"

                  onClick={resetFilters}

                >

                  Reset Filters

                </button>

              )}

            </div>

            {/* CATEGORY CARDS */}

            {filteredCategories.length > 0 ? (

              <div className="premium-sitemap-grid">

                {filteredCategories.map(category => (

                  <SitemapCategoryCard

                    key={category.id}

                    category={category}

                  />

                ))}

              </div>

            ) : (

              <div className="sitemap-empty-state">

                <SitemapIcon
                  name="search"
                  size={48}
                />

                <h2>No matching pages found</h2>

                <p>

                  Try another search term
                  or select a different category.

                </p>

                <button

                  type="button"

                  className="sitemap-primary-button"

                  onClick={resetFilters}

                >

                  Show All Website Links

                </button>

              </div>

            )}

          </div>

        </section>

        {/* VIRTUAL TOUR SECTION */}

        <section className="sitemap-virtual-section">

          <div className="sitemap-container">

            <div className="sitemap-virtual-card">

              <div className="sitemap-virtual-image">

                <img

                  src="/images/hero-1.jpg"

                  alt="Aerial view of DNC Shevaroys Resorts and Spa"

                  loading="lazy"

                  decoding="async"

                />

              </div>

              <div className="sitemap-virtual-content">

                <div className="sitemap-virtual-icon">

                  <SitemapIcon

                    name="virtual"

                    size={32}

                  />

                </div>

                <span className="sitemap-eyebrow">

                  EXPLORE BEFORE YOU ARRIVE

                </span>

                <h2>Experience Shevaroys in 360°</h2>

                <div className="sitemap-gold-divider" />

                <p>

                  Take a virtual journey through
                  our resort and discover the
                  surroundings, accommodations
                  and beautiful hillside ambience.

                </p>

                <a

                  href="/360-vr"

                  className="sitemap-primary-button"

                >

                  Launch Virtual Tour

                  <SitemapIcon

                    name="external"

                    size={19}

                  />

                </a>

              </div>

            </div>

          </div>

        </section>

        {/* CONTACT AND BOOKING CTA */}

        <section className="sitemap-contact-section">

          <div className="sitemap-container">

            <div className="sitemap-contact-card">

              <div className="sitemap-contact-icon">

                <SitemapIcon

                  name="calendar"

                  size={38}

                />

              </div>

              <span className="sitemap-eyebrow">

                YOUR NEXT HILLSIDE GETAWAY

              </span>

              <h2>Plan Your Perfect Stay</h2>

              <p>

                Discover the beauty of Yercaud
                with DNC Shevaroys Resorts &amp; Spa.

                Our team is here to assist you
                with your next memorable getaway.

              </p>

              <div className="sitemap-contact-links">

                <a href="tel:+919944999599">

                  <SitemapIcon

                    name="phone"

                    size={20}

                  />

                  +91 99449 99599

                </a>

                <a href="tel:+917449040100">

                  <SitemapIcon

                    name="phone"

                    size={20}

                  />

                  +91 74490 40100

                </a>

                <a href="mailto:reservations@hotelshevaroys.com">

                  <SitemapIcon

                    name="mail"

                    size={20}

                  />

                  reservations@hotelshevaroys.com

                </a>

              </div>

              <div className="sitemap-contact-actions">

                <a

                  href="/#booking"

                  className="sitemap-primary-button"

                >

                  Book Your Stay

                  <SitemapIcon

                    name="arrow"

                    size={19}

                  />

                </a>

                <a

                  href="/contact-us"

                  className="sitemap-outline-button"

                >

                  Contact Us

                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

      {/* GLOBAL FOOTER IS PROVIDED BY APP.JSX */}

    </>

  );

}

export default Sitemap;
