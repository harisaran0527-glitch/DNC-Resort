
import React, {
  useEffect,
  Suspense,
  lazy
} from "react";

import Home from "./pages/Home.jsx";
import Rooms from "./pages/Rooms.jsx";
import RoomDetails from "./pages/RoomDetails.jsx";
import Offers from "./pages/Offers.jsx";
import Dining from "./pages/Dining.jsx";

import Navbar from "./components/Navbar.jsx";
import BookingBar from "./components/BookingBar.jsx";
import Footer from "./components/Footer.jsx";

/* =========================================
   AUTOMATIC PAGE DISCOVERY
========================================= */

const pageFiles = import.meta.glob("./pages/*.jsx");

/* =========================================
   WEBSITE PAGE ROUTES
========================================= */

const pageRoutes = {

  "/sitemap.html": {
    file: "Sitemap",
    title: "Sitemap"
  },

  "/sitemap": {
    file: "Sitemap",
    title: "Sitemap"
  },

  "/offers": {
    file: "Offers",
    title: "Offers"
  },

  "/dining": {
    file: "Dining",
    title: "Dining"
  },

  "/events": {
    file: "Events",
    title: "Meetings & Events"
  },

  "/meetings-events": {
    file: "Events",
    title: "Meetings & Events"
  },

  "/spa": {
    file: "Spa",
    title: "Spa"
  },

  "/activities": {
    file: "Activities",
    title: "Activities"
  },

  "/facilities": {
    file: "Facilities",
    title: "Facilities"
  },

  "/gallery": {
    file: "Gallery",
    title: "Gallery"
  },

  "/attractions": {
    file: "Attractions",
    title: "Attractions"
  },

  "/location": {
    file: "Location",
    title: "Location"
  },

  "/contact": {
    file: "Contact",
    title: "Contact Us"
  },

  "/contact-us": {
    file: "Contact",
    title: "Contact Us"
  },

  /* NEW TERMS AND CONDITIONS PAGE */

  "/terms-conditions": {
    file: "TermsConditions",
    title: "Terms & Conditions"
  },

  "/faqs": {
    file: "FAQs",
    title: "Frequently Asked Questions"
  }

};

/* =========================================
   PAGE UNDER DEVELOPMENT
========================================= */

function PagePlaceholder({ title }) {

  return (

    <>

      <Navbar />

      <main className="room-not-found">

        <span className="section-eyebrow">

          DNC SHEVAROYS RESORTS & SPA

        </span>

        <h1>{title}</h1>

        <p>

          This page is currently
          under development.

        </p>

        <a
          href="/"
          className="luxury-book-button"
        >

          Back to Home â†’

        </a>

      </main>

    </>

  );

}

/* =========================================
   LAZY PAGE LOADING
========================================= */

const lazyPages = {};

function getPageComponent(file, title) {

  const path = `./pages/${file}.jsx`;

  if (!pageFiles[path]) {
    return null;
  }

  if (!lazyPages[file]) {

    lazyPages[file] = lazy(async () => {

      const module = await pageFiles[path]();

      const Component = module.default;

      if (
        typeof Component === "function" ||
        (
          Component &&
          typeof Component === "object" &&
          Component.$$typeof
        )
      ) {

        return {
          default: Component
        };

      }

      return {

        default: function EmptyPage() {

          return (
            <PagePlaceholder title={title} />
          );

        }

      };

    });

  }

  return lazyPages[file];

}

/* =========================================
   PAGE LOADING SCREEN
========================================= */

function PageLoading() {

  return (

    <main className="room-not-found">

      <span className="section-eyebrow">

        DNC SHEVAROYS

      </span>

      <h2>Loading your experience...</h2>

    </main>

  );

}

/* =========================================
   DEDICATED ROOMS PAGE
========================================= */

function RoomsPage() {

  return (

    <>

      <Navbar />

      <main>

        <Rooms />

        <BookingBar />

      </main>

    </>

  );

}

/* =========================================
   404 PAGE
========================================= */

function NotFoundPage() {

  return (

    <>

      <Navbar />

      <main className="room-not-found">

        <span className="section-eyebrow">

          DNC SHEVAROYS

        </span>

        <h1>404</h1>

        <h2>Page Not Found</h2>

        <p>

          The page you are looking for
          could not be found.

        </p>

        <a
          href="/"
          className="luxury-book-button"
        >

          Return to Home â†’

        </a>

      </main>

    </>

  );

}

/* =========================================
   MAIN APPLICATION ROUTER
========================================= */


/* =========================================
   ORIGINAL 360 DEGREE VIRTUAL TOUR
========================================= */

function VirtualTourPage() {

  useEffect(() => {
    document.title =
      "360 Virtual Tour | DNC Shevaroys Resorts & Spa";
  }, []);

  return (

    <>

      <Navbar />

      <main className="premium-sitemap-page">

        <section className="sitemap-page-hero">

          <div className="sitemap-hero-content">

            <span className="sitemap-eyebrow">
              EXPLORE OUR RESORT
            </span>

            <h1>360&deg; Virtual Tour</h1>

            <div className="sitemap-gold-divider" />

            <p>
              Discover DNC Shevaroys Resorts &amp; Spa
            </p>

          </div>

        </section>

        <section className="sitemap-intro-section">

          <div className="sitemap-container">

            <div className="sitemap-virtual-card">

              <div className="sitemap-virtual-image">

                <img
                  src="/images/activities/hero/hero-03.jpg"
                  alt="DNC Shevaroys Resort"
                />

              </div>

              <div className="sitemap-virtual-content">

                <span className="sitemap-eyebrow">
                  RESORT EXPERIENCE
                </span>

                <h2>Explore Our Beautiful Resort</h2>

                <div className="sitemap-gold-divider" />

                <p>
                  Our external 360-degree virtual tour
                  is currently unavailable.
                  Meanwhile, explore our resort through
                  our photo gallery.
                </p>

                <a
                  href="/gallery"
                  className="sitemap-primary-button"
                >
                  Explore Photo Gallery
                </a>

                <br />

                <a
                  href="/rooms"
                  className="sitemap-primary-button"
                >
                  Explore Rooms and Villas
                </a>

                <br />

                <a
                  href="/"
                  className="sitemap-primary-button"
                >
                  Return to Home &rarr;
                </a>

              </div>

            </div>

          </div>

        </section>

      </main>

    </>

  );

}

function WebsiteRouter() {

  const pathname =
    window.location.pathname
      .replace(/\/+$/, "")
      .toLowerCase() || "/";

  const roomMatch = pathname.match(
    /^\/rooms\/([^/]+)$/
  );

  const offerMatch = pathname.match(
    /^\/offers\/([^/]+)$/
  );

  const diningMatch = pathname.match(
    /^\/dining\/([^/]+)$/
  );

  const route = pageRoutes[pathname];

  /* =====================================
     PAGE TITLE
  ===================================== */

  useEffect(() => {

    const brand =
      "DNC Shevaroys Resorts & Spa";

    if (
      roomMatch ||
      offerMatch ||
      diningMatch
    ) return;

    if (pathname === "/") {

      document.title =
        `${brand} | Yercaud`;

    } else if (pathname === "/rooms") {

      document.title =
        `Rooms & Villas | ${brand}`;

    } else if (route) {

      document.title =
        `${route.title} | ${brand}`;

    } else {

      document.title =
        `Page Not Found | ${brand}`;

    }

  }, [pathname]);

  /* =====================================
     HASH LINK SCROLLING
  ===================================== */

  useEffect(() => {

    if (!window.location.hash) return;

    let targetId;

    try {

      targetId = decodeURIComponent(
        window.location.hash.slice(1)
      );

    } catch {

      return;

    }

    const frame = requestAnimationFrame(() => {

      document
        .getElementById(targetId)
        ?.scrollIntoView({

          behavior: "auto",

          block: "start"

        });

    });

    return () =>
      cancelAnimationFrame(frame);

  }, [pathname]);

  /* =====================================
     HOME PAGE
  ===================================== */

  if (pathname === "/") {

    return <Home />;

  }

  /* =====================================
     ALL ROOMS PAGE
  ===================================== */

  if (pathname === "/rooms") {

    return <RoomsPage />;

  }

  /* =====================================
     INDIVIDUAL ROOM DETAILS
  ===================================== */

  if (roomMatch) {

    return (

      <RoomDetails
        key={roomMatch[1]}
        roomId={roomMatch[1]}
      />

    );

  }

  /* =====================================
     INDIVIDUAL OFFER DETAILS
  ===================================== */

  if (offerMatch) {

    return (

      <Offers
        key={offerMatch[1]}
        offerId={offerMatch[1]}
      />

    );

  }

  /* =====================================
     INDIVIDUAL RESTAURANT DETAILS
  ===================================== */

  if (diningMatch) {

    return (

      <Dining
        key={diningMatch[1]}
        restaurantId={diningMatch[1]}
      />

    );

  }

  /* =====================================
     OTHER RESORT PAGES
  ===================================== */

  if (route) {

    const Page = getPageComponent(
      route.file,
      route.title
    );

    if (!Page) {

      return (

        <PagePlaceholder
          title={route.title}
        />

      );

    }

    return (

      <Suspense fallback={<PageLoading />}>

        <Page />

      </Suspense>

    );

  }

  /* =====================================
     INVALID URL
  ===================================== */

  if (pathname === "/360-vr") {

    return <VirtualTourPage />;

  }

  return <NotFoundPage />;

}

/* =========================================
   GLOBAL APPLICATION LAYOUT
========================================= */

function App() {

  return (

    <>

      {/* ALL WEBSITE PAGES */}

      <WebsiteRouter />

      {/* GLOBAL FOOTER */}

      <Footer />

    </>

  );

}

export default App;
