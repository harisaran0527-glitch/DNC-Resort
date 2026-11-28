import React, {
  useState,
  useMemo
} from "react";

import Navbar from "../components/Navbar.jsx";

/* =============================================
   ORIGINAL RESORT FAQ DATA
============================================= */

const faqCategories = [

  {
    id: "rooms",
    label: "Rooms",
    title: "Room Rundown",
    icon: "bed",
    link: "/rooms",

    questions: [

      {
        question:
          "What room types are available, and how many guests do they accommodate?",

        answer:
          "We offer a range of room types—from cosy 252 sq. ft. nooks to sprawling 710 sq. ft. family villas. Most rooms sleep up to 4 guests, while the Family Villa comfortably accommodates up to 6."
      },

      {
        question:
          "Do the rooms include modern amenities?",

        answer:
          "Absolutely. Each room includes features such as complimentary Wi-Fi, air-conditioning, a television, mineral water, tea & coffee maker, and 24-hour room service."
      },

      {
        question:
          "Are there any rooms with special features like balconies or private pools?",

        answer:
          "Yes! Some rooms, like our 407 sq ft retreat, come with balcony access. Our Luxury Villa even includes a private plunge pool, outdoor shower, and dedicated parking."
      },

      {
        question:
          "Is private parking available with room stays?",

        answer:
          "Indeed—villas such as the Deluxe, Luxury, and Family Villa all come with dedicated parking spaces to ensure ease and convenience."
      },

      {
        question:
          "What is your check-in and check-out policy?",

        answer:
          "Check-in and check-out policies help us prepare for your arrival and ensure a smooth stay."
      }

    ]

  },

  {
    id: "dining",
    label: "Dining",
    title: "Dining Delights Demystified",
    icon: "dining",
    link: "/dining",

    questions: [

      {
        question:
          "What dining options are available at the resort?",

        answer:
          "We offer Shevaroys Signature, a multi-cuisine restaurant with indoor and outdoor seating, and Above Clouds, a modern hilltop restobar. Guests can enjoy global flavours, buffet breakfasts, and à la carte meals."
      },

      {
        question:
          "Are alcoholic beverages served?",

        answer:
          "Yes, both Shevaroys Signature and Above Clouds serve a variety of alcoholic drinks, including cocktails at the bar and curated pairings with meals."
      },

      {
        question:
          "Can the restaurant accommodate special occasions?",

        answer:
          "Absolutely! Shevaroys Signature is perfect for candlelight dinners and private corporate dining, while Above Clouds is ideal for cocktail parties and casual gatherings."
      },

      {
        question:
          "What are the dining timings?",

        answer:
          "Shevaroys Signature serves breakfast from 7:30 AM to 10:30 AM and à la carte throughout the day, while Above Clouds is open from 11 AM to 11 PM for drinks and meals."
      },

      {
        question:
          "Are dietary preferences or special requests accommodated?",

        answer:
          "Yes, our culinary team is happy to cater to dietary needs, allergies, or special requests. Guests are encouraged to inform the staff in advance for a personalised dining experience."
      }

    ]

  },

  {
    id: "events",
    label: "Events",
    title: "Big Plans? Bigger Answers",
    icon: "calendar",
    link: "/meetings-events",

    questions: [

      {
        question:
          "What kinds of events can be hosted at Shevaroys?",

        answer:
          "From corporate conferences and business meetings to weddings, anniversaries, birthday celebrations and social gatherings—we cater to events of all kinds in versatile venues."
      },

      {
        question:
          "What’s the maximum capacity for events and which halls support large gatherings?",

        answer:
          "Our largest hall—Lantana—can accommodate up to 450 guests theatre-style. We also have smaller halls like Carnation (for ~120 guests) and outdoor/indoor-flexible spaces for more intimate events."
      },

      {
        question:
          "What facilities and amenities are included in the event venues?",

        answer:
          "Event halls come with centralised air conditioning, fully-equipped sound systems, projectors/microphones, acoustically panelled interiors, and separate toilets for men & women—ideal for seamless events."
      },

      {
        question:
          "Can you host outdoor or mixed indoor-outdoor events at the resort?",

        answer:
          "Yes—we have an expansive outdoor lawn space, surrounded by scenic greenery, which can be used for open-air events, receptions or cocktail parties in a relaxed hilltop ambience."
      },

      {
        question:
          "How do I book the meeting or event space—and can catering/ dining be organised on site?",

        answer:
          "Simply use our booking form on the Meetings & Events page or contact us directly. We offer in-house dining/banquet catering, making it easy to plan both meeting space and meals all in one place."
      }

    ]

  },

  {
    id: "activities",
    label: "Activities",
    title: "Know Before You Go: Activities Edition",
    icon: "mountain",
    link: "/activities",

    questions: [

      {
        question:
          "What types of activities are available at the resort?",

        answer:
          "We offer a wide range—from serene plantation walks and lake hikes to adrenaline-pumping jeep safaris, waterfall treks, and paintball. Evening fun includes fire shows, magic shows, bonfire nights, cycle rides, and birds & swan feeding."
      },

      {
        question:
          "Are any of the activities complimentary?",

        answer:
          "Yes. Plantation walks, lake hikes, cycle rides, and birds/swan feeding are complimentary. Evening shows (fire or magic) and bonfire nights—subject to availability—also come at no extra cost."
      },

      {
        question:
          "What are the timings for popular activities like jeep safaris and waterfall treks?",

        answer:
          "Jeep safaris run daily from 5:30 AM to 10:00 PM (paid activity). Waterfall treks are scheduled daily from 6:00 AM to 4:00 PM (paid activity) for those wanting a scenic adventure."
      },

      {
        question:
          "Can children or families participate—are there activities suited to all ages?",

        answer:
          "Absolutely. Gentle pursuits like plantation walks, lake hikes, cycle rides, or bird & swan feeding are perfect for families. Evening bonfires or magic shows add fun for all ages too."
      },

      {
        question:
          "Do you need to book activities in advance?",

        answer:
          "For paid or guided activities (jeep safari, waterfall trek, paintball), we recommend contacting reception or using the activity form to reserve your spot. Complimentary activities generally don’t require booking."
      }

    ]

  },

  {
    id: "spa",
    label: "Spa",
    title: "All the Spa Know-How Before You Glow",
    icon: "spa",
    link: "/spa",

    questions: [

      {
        question:
          "What are the spa timings?",

        answer:
          "Prana Spa is open daily from 8:00 AM to 8:00 PM."
      },

      {
        question:
          "Do I need to book spa treatments in advance?",

        answer:
          "Yes—we recommend booking ahead so you can secure your preferred time and therapist. Walk-ins may be accepted, but depend on availability."
      },

      {
        question:
          "What types of spa treatments do you offer?",

        answer:
          "We provide a mix of Western spa therapies, traditional Ayurvedic massages, body scrubs, steam therapies and other rejuvenating treatments."
      },

      {
        question:
          "What should I know about spa etiquette and arrival time?",

        answer:
          "It’s best to arrive at least 10–15 minutes before your scheduled treatment to complete a brief consultation form and get settled. Late arrivals may result in a shorter session."
      },

      {
        question:
          "Are there any age restrictions for spa treatments?",

        answer:
          "Treatments are generally recommended for adult guests. Please notify us of any medical conditions, pregnancy, or health concerns at booking so we can suggest suitable therapies."
      }

    ]

  },

  {
    id: "facilities",
    label: "Facilities",
    title: "Facilities Unwrapped: What’s Included?",
    icon: "facility",
    link: "/facilities",

    questions: [

      {
        question:
          "What core facilities does the resort offer to guests?",

        answer:
          "The resort features a large swimming pool (including the biggest infinity pool in Yercaud), secure parking, indoor and outdoor kids’ recreation areas, and well-equipped common spaces making your stay comfortable and carefree."
      },

      {
        question:
          "Is there safe parking available for guests with vehicles?",

        answer:
          "Yes—the property offers a dedicated parking space, including private parking beside villas, ensuring ease and security for all guests."
      },

      {
        question:
          "Are there any facilities for children and families?",

        answer:
          "Definitely. We have indoor and outdoor play areas for children, and ample lawn and open-space areas for families to relax, stroll or play."
      },

      {
        question:
          "Can guests access room-service and 24-hour support?",

        answer:
          "Rooms come with prompt room service, and our front desk operates from 7:00 AM to 11:00 PM to assist you with any requests or support during these hours."
      },

      {
        question:
          "Does the resort offer recreational amenities beyond just rooms and spa?",

        answer:
          "Yes—besides spa and pool, guests can enjoy other recreational amenities like play areas for children, green lawns, and a wide variety of in-house activities, ensuring fun and relaxation for all ages."
      }

    ]

  },

  {
    id: "location",
    label: "Location",
    title: "Getting Here & What’s Nearby",
    icon: "location",
    link: "/location",

    questions: [

      {
        question:
          "Where exactly is DNC Shevaroys Resorts & Spa located?",

        answer:
          "We’re on Government Hospital Road, in the heart of Yercaud hills—just a short stroll away from Yercaud Lake and around 400 metres from the Yercaud bus stand."
      },

      {
        question:
          "What’s the nearest railway station or airport to reach the resort?",

        answer:
          "The nearest rail head is Salem Junction, about 35 km away. For air travellers, Salem Airport is the closest, though major airports like those at Coimbatore or Bangalore are also used by many guests."
      },

      {
        question:
          "Is it easy to get to the resort from Salem or nearby cities by road?",

        answer:
          "Yes—Yercaud is well-connected by road via Salem. Buses and taxis operate between Salem and Yercaud. From Salem, the drive up to the hills typically takes around 45–60 minutes, making the resort easily accessible."
      },

      {
        question:
          "How far is the resort from main Yercaud attractions (lake, viewpoints, bus stand)?",

        answer:
          "We’re just a short walk from the lake and the bus stand; many popular attractions and hill-station spots are a short drive away, making it convenient for guests to explore with minimal travel time."
      },

      {
        question:
          "Can we get local transport or shuttle services to/from the resort?",

        answer:
          "Yes—the resort provides car rental or shuttle assistance on request, which can help you reach us easily from Salem or nearby transport hubs."
      }

    ]

  }

];

/* =============================================
   ADD UNIQUE IDS TO QUESTIONS
============================================= */

const categories = faqCategories.map(category => ({

  ...category,

  questions: category.questions.map(
    (question, index) => ({

      ...question,

      id: `${category.id}-${index + 1}`,

      number: index + 1

    })
  )

}));

const totalQuestions = categories.reduce(

  (total, category) =>
    total + category.questions.length,

  0

);

/* =============================================
   SVG ICONS
============================================= */

function FaqIcon({ name, size = 24 }) {

  const icons = {

    help: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M9 9a3 3 0 1 1 5 2.2c-1.3.8-2 1.3-2 3" />
        <path d="M12 18h.01" />
      </>
    ),

    search: (
      <>
        <circle cx="10.5" cy="10.5" r="7" />
        <path d="m16 16 5 5" />
      </>
    ),

    bed: (
      <>
        <path d="M3 18V6M21 18v-7M3 15h18M3 9h6a3 3 0 0 1 3 3v3M12 9h6a3 3 0 0 1 3 3" />
      </>
    ),

    dining: (
      <>
        <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v19" />
        <path d="M20 3c-4 2-5 6-5 10h5M20 3v19" />
      </>
    ),

    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 15h3M14 15h2" />
      </>
    ),

    mountain: (
      <path d="m2 20 8-15 5 9 3-5 4 11ZM7 11l3 3 3-3" />
    ),

    spa: (
      <>
        <path d="M12 21c-6-4-7-10 0-18 7 8 6 14 0 18Z" />
        <path d="M12 21C5 21 2 16 2 10c5 0 8 4 10 11ZM12 21c7 0 10-5 10-11-5 0-8 4-10 11Z" />
      </>
    ),

    facility: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),

    location: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),

    plus: (
      <path d="M12 5v14M5 12h14" />
    ),

    minus: (
      <path d="M5 12h14" />
    ),

    close: (
      <path d="m6 6 12 12M18 6 6 18" />
    ),

    arrow: (
      <path d="M5 12h14m-7-7 7 7-7 7" />
    ),

    phone: (
      <path d="M22 17v3a2 2 0 0 1-2 2C10 21 3 14 2 4a2 2 0 0 1 2-2h3l2 6-3 3a16 16 0 0 0 7 7l3-3 6 2Z" />
    ),

    mail: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m2 6 10 7L22 6" />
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

      {icons[name] || icons.help}

    </svg>

  );

}

/* =============================================
   FAQ HERO SECTION
============================================= */

function FaqHero() {

  return (

    <section className="faq-page-hero">

      <img
        className="faq-hero-image"
        src="/images/faqs/hero.jpg"
        alt="Family Villa at DNC Shevaroys Resorts and Spa"
        loading="eager"
        fetchPriority="high"
      />

      <div
        className="faq-hero-overlay"
        aria-hidden="true"
      />

      <div className="faq-hero-content">

        <div className="faq-hero-icon">

          <FaqIcon
            name="help"
            size={40}
          />

        </div>

        <span className="faq-eyebrow">

          WE ARE HERE TO HELP

        </span>

        <h1>

          Frequently Asked Questions (FAQs)

        </h1>

        <div className="faq-gold-divider" />

        <p>

          Everything you need to know
          before your hillside getaway.

        </p>

        <nav
          className="faq-breadcrumb"
          aria-label="Breadcrumb"
        >

          <a href="/">Home</a>

          <span aria-hidden="true">›</span>

          <span aria-current="page">

            FAQs

          </span>

        </nav>

      </div>

    </section>

  );

}

/* =============================================
   INDIVIDUAL FAQ ACCORDION
============================================= */

function FaqItem({
  item,
  isOpen,
  onToggle
}) {

  return (

    <article
      className={`premium-faq-item ${
        isOpen ? "open" : ""
      }`}
    >

      <h3 className="faq-question-heading">

        <button
          type="button"
          id={`faq-button-${item.id}`}
          className="faq-question-button"
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          onClick={onToggle}
        >

          <span className="faq-question-number">

            {String(item.number).padStart(2, "0")}

          </span>

          <span className="faq-question-text">

            {item.question}

          </span>

          <span className="faq-toggle-icon">

            <FaqIcon
              name={isOpen ? "minus" : "plus"}
              size={21}
            />

          </span>

        </button>

      </h3>

      <div
        id={`faq-answer-${item.id}`}
        className="faq-answer-panel"
        aria-labelledby={`faq-button-${item.id}`}
        hidden={!isOpen}
      >

        <div className="faq-answer-content">

          <p>{item.answer}</p>

        </div>

      </div>

    </article>

  );

}

/* =============================================
   FAQ CATEGORY GROUP
============================================= */

function FaqCategory({
  category,
  openItems,
  toggleQuestion
}) {

  return (

    <section
      id={`faq-category-${category.id}`}
      className="faq-category-section"
    >

      <div className="faq-category-heading">

        <div className="faq-category-icon">

          <FaqIcon
            name={category.icon}
            size={27}
          />

        </div>

        <div className="faq-category-heading-text">

          <span className="faq-category-label">

            {category.label}

          </span>

          <h2>{category.title}</h2>

          <span className="faq-category-count">

            {category.questions.length}{" "}
            {category.questions.length === 1
              ? "question"
              : "questions"}

          </span>

        </div>

        <a
          href={category.link}
          className="faq-category-explore"
        >

          Explore {category.label}

          <FaqIcon
            name="arrow"
            size={18}
          />

        </a>

      </div>

      <div className="faq-accordion-list">

        {category.questions.map(item => (

          <FaqItem
            key={item.id}
            item={item}
            isOpen={openItems.has(item.id)}
            onToggle={() =>
              toggleQuestion(item.id)
            }
          />

        ))}

      </div>

    </section>

  );

}

/* =============================================
   MAIN FAQ PAGE
============================================= */

function FAQs() {

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("all");

  const [openItems, setOpenItems] =
    useState(() => new Set());

  /* =====================================
     LIVE SEARCH AND FILTERING
  ===================================== */

  const filteredCategories = useMemo(() => {

    const query = search
      .trim()
      .toLowerCase();

    return categories

      .filter(category =>

        selectedCategory === "all" ||
        category.id === selectedCategory

      )

      .map(category => ({

        ...category,

        questions: category.questions.filter(
          item => {

            const searchableContent = [

              category.label,

              category.title,

              item.question,

              item.answer

            ].join(" ").toLowerCase();

            return query
              .split(/\s+/)
              .every(word =>

                searchableContent.includes(word)

              );

          }
        )

      }))

      .filter(category =>
        category.questions.length > 0
      );

  }, [
    search,
    selectedCategory
  ]);

  const resultCount = filteredCategories.reduce(

    (total, category) =>
      total + category.questions.length,

    0

  );

  const visibleQuestionIds =
    filteredCategories.flatMap(category =>

      category.questions.map(item => item.id)

    );

  /* =====================================
     ACCORDION CONTROLS
  ===================================== */

  function toggleQuestion(id) {

    setOpenItems(previous => {

      const next = new Set(previous);

      if (next.has(id)) {

        next.delete(id);

      } else {

        next.add(id);

      }

      return next;

    });

  }

  function expandAll() {

    setOpenItems(previous =>

      new Set([
        ...previous,
        ...visibleQuestionIds
      ])

    );

  }

  function collapseAll() {

    setOpenItems(previous => {

      const next = new Set(previous);

      visibleQuestionIds.forEach(id =>

        next.delete(id)

      );

      return next;

    });

  }

  function resetFilters() {

    setSearch("");

    setSelectedCategory("all");

  }

  const allVisibleOpen =
    visibleQuestionIds.length > 0 &&
    visibleQuestionIds.every(id =>
      openItems.has(id)
    );

  const anyVisibleOpen =
    visibleQuestionIds.some(id =>
      openItems.has(id)
    );

  /* =====================================
     PAGE USER INTERFACE
  ===================================== */

  return (

    <>

      <Navbar />

      <main className="premium-faq-page">

        <FaqHero />

        {/* INTRODUCTION */}

        <section className="faq-intro-section">

          <div className="faq-container">

            <div className="faq-section-heading">

              <span className="faq-eyebrow">

                GUEST INFORMATION

              </span>

              <h2>How Can We Help You?</h2>

              <div className="faq-gold-divider" />

              <p>

                At DNC Shevaroys Resorts &amp; Spa,
                Yercaud, we’ve gathered answers to
                all your common queries to make your
                stay seamless. From room types and
                dining options to spa services,
                event bookings, facilities, and
                activities, find everything you need
                to plan your perfect hillside
                getaway in one place.

              </p>

            </div>

            {/* FAQ STATISTICS */}

            <div className="faq-statistics-grid">

              <div className="faq-statistic-card">

                <FaqIcon name="help" size={30} />

                <strong>{totalQuestions}</strong>

                <span>Frequently Asked Questions</span>

              </div>

              <div className="faq-statistic-card">

                <FaqIcon name="facility" size={30} />

                <strong>{categories.length}</strong>

                <span>Information Categories</span>

              </div>

              <a
                href="/contact-us"
                className="faq-statistic-card"
              >

                <FaqIcon name="phone" size={30} />

                <strong>Contact</strong>

                <span>Our Resort Team</span>

              </a>

            </div>

          </div>

        </section>

        {/* MAIN FAQ SECTION */}

        <section className="faq-main-section">

          <div className="faq-container">

            {/* SEARCH AND CATEGORY FILTER */}

            <div className="faq-filter-panel">

              <label
                htmlFor="faq-search-input"
                className="faq-search-label"
              >

                Find an answer

              </label>

              <div className="faq-search-wrapper">

                <FaqIcon
                  name="search"
                  size={23}
                />

                <input
                  id="faq-search-input"
                  type="search"
                  value={search}
                  placeholder="Search rooms, spa, dining, activities..."
                  onChange={event =>
                    setSearch(event.target.value)
                  }
                  autoComplete="off"
                />

                {search && (

                  <button
                    type="button"
                    className="faq-search-clear"
                    onClick={() => setSearch("")}
                    aria-label="Clear FAQ search"
                  >

                    <FaqIcon
                      name="close"
                      size={20}
                    />

                  </button>

                )}

              </div>

              <div
                className="faq-category-filters"
                role="group"
                aria-label="Filter FAQs by category"
              >

                <button
                  type="button"
                  className={`faq-filter-button ${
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

                  All Questions

                  <span>{totalQuestions}</span>

                </button>

                {categories.map(category => (

                  <button
                    key={category.id}
                    type="button"
                    className={`faq-filter-button ${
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

                    <FaqIcon
                      name={category.icon}
                      size={18}
                    />

                    {category.label}

                    <span>

                      {category.questions.length}

                    </span>

                  </button>

                ))}

              </div>

            </div>

            {/* SEARCH RESULTS AND CONTROLS */}

            <div className="faq-results-bar">

              <p role="status">

                Showing{" "}

                <strong>{resultCount}</strong>

                {" "}of {totalQuestions} questions

              </p>

              <div className="faq-results-actions">

                {(search ||
                  selectedCategory !== "all") && (

                  <button
                    type="button"
                    className="faq-reset-button"
                    onClick={resetFilters}
                  >

                    Reset Filters

                  </button>

                )}

                <button
                  type="button"
                  className="faq-expand-button"
                  onClick={expandAll}
                  disabled={
                    resultCount === 0 ||
                    allVisibleOpen
                  }
                >

                  <FaqIcon
                    name="plus"
                    size={16}
                  />

                  Expand All

                </button>

                <button
                  type="button"
                  className="faq-collapse-button"
                  onClick={collapseAll}
                  disabled={!anyVisibleOpen}
                >

                  <FaqIcon
                    name="minus"
                    size={16}
                  />

                  Collapse All

                </button>

              </div>

            </div>

            {/* FAQ CATEGORY CONTENT */}

            <div className="faq-content-layout">

              <div className="faq-category-content">

                {filteredCategories.length > 0 ? (

                  filteredCategories.map(category => (

                    <FaqCategory
                      key={category.id}
                      category={category}
                      openItems={openItems}
                      toggleQuestion={toggleQuestion}
                    />

                  ))

                ) : (

                  <div className="faq-empty-state">

                    <FaqIcon
                      name="search"
                      size={48}
                    />

                    <h2>No matching questions</h2>

                    <p>

                      Try another search term or
                      choose a different category.

                    </p>

                    <button
                      type="button"
                      className="faq-primary-button"
                      onClick={resetFilters}
                    >

                      Show All Questions

                    </button>

                    <a href="/contact-us">

                      Contact Our Team

                    </a>

                  </div>

                )}

              </div>

              {/* DESKTOP SIDEBAR */}

              <aside className="faq-sidebar">

                <div className="faq-sidebar-card">

                  <h2>Browse Categories</h2>

                  <div className="faq-sidebar-links">

                    <button
                      type="button"
                      className={`faq-sidebar-link ${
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

                      <FaqIcon
                        name="help"
                        size={20}
                      />

                      <span>All Questions</span>

                      <strong>{totalQuestions}</strong>

                    </button>

                    {categories.map(category => (

                      <button
                        key={category.id}
                        type="button"
                        className={`faq-sidebar-link ${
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

                        <FaqIcon
                          name={category.icon}
                          size={20}
                        />

                        <span>{category.label}</span>

                        <strong>

                          {category.questions.length}

                        </strong>

                      </button>

                    ))}

                  </div>

                </div>

                {/* HELP CARD */}

                <div className="faq-sidebar-help">

                  <FaqIcon
                    name="phone"
                    size={34}
                  />

                  <h3>Need Assistance?</h3>

                  <p>

                    Our reservation team can help
                    with your queries and stay
                    arrangements.

                  </p>

                  <a href="tel:+919944999599">

                    +91 99449 99599

                  </a>

                  <a href="tel:+917449040100">

                    +91 74490 40100

                  </a>

                  <a
                    className="faq-sidebar-contact"
                    href="/contact-us"
                  >

                    Contact Us

                    <FaqIcon
                      name="arrow"
                      size={18}
                    />

                  </a>

                </div>

                {/* POLICY LINK */}

                <div className="faq-sidebar-policy">

                  <FaqIcon
                    name="calendar"
                    size={25}
                  />

                  <h3>Booking Policies</h3>

                  <p>

                    Review our terms, cancellation
                    rules and privacy policy before
                    making a reservation.

                  </p>

                  <a href="/terms-conditions">

                    Terms &amp; Conditions

                    <FaqIcon
                      name="arrow"
                      size={17}
                    />

                  </a>

                </div>

              </aside>

            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="faq-contact-section">

          <div className="faq-container">

            <div className="faq-contact-card">

              <div className="faq-contact-icon">

                <FaqIcon
                  name="help"
                  size={40}
                />

              </div>

              <span className="faq-eyebrow">

                PERSONALISED ASSISTANCE

              </span>

              <h2>Still Have Questions?</h2>

              <p>

                Our resort team is here to assist
                you with your upcoming stay
                at DNC Shevaroys Resorts &amp; Spa.

              </p>

              <div className="faq-contact-links">

                <a href="tel:+919944999599">

                  <FaqIcon
                    name="phone"
                    size={21}
                  />

                  +91 99449 99599

                </a>

                <a href="tel:+917449040100">

                  <FaqIcon
                    name="phone"
                    size={21}
                  />

                  +91 74490 40100

                </a>

                <a href="mailto:reservations@hotelshevaroys.com">

                  <FaqIcon
                    name="mail"
                    size={21}
                  />

                  reservations@hotelshevaroys.com

                </a>

              </div>

              <div className="faq-contact-actions">

                <a
                  href="/contact-us"
                  className="faq-primary-button"
                >

                  Contact Us

                  <FaqIcon
                    name="arrow"
                    size={20}
                  />

                </a>

                <a
                  href="/#booking"
                  className="faq-outline-button"
                >

                  Book Your Stay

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

export default FAQs;
