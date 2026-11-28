/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   OFFERS AND EXCLUSIVE EXPERIENCES
================================================== */

export const offers = [

  /* 01. DIRECT BOOKING DISCOUNT */

  {
    id: "instant-25-discount-on-direct-bookings",

    title: "Instant 25% Discount on Direct Bookings",

    category: "Stay Offers",

    badge: "25% OFF",

    image: "/images/offers/direct-booking.jpg",

    imageAlt: "Family Villa at DNC Shevaroys",

    shortDescription:
      "Save 25% when you reserve your stay directly through the resort website.",

    description:
      "Guests planning a family holiday, relaxing break or adventure in Yercaud can receive an immediate 25% discount on direct website reservations.",

    benefits: [
      "25% instant discount",
      "Direct website reservations",
      "Accommodation savings"
    ],

    discountPercent: 25,

    bookingRequired: true,

    actionLabel: "Book Now",

    actionLink: "/#booking",

    detailsLink:
      "/offers/instant-25-discount-on-direct-bookings"
  },

  /* 02. SPA DISCOUNT */

  {
    id: "20-discount-on-spa-services",

    title: "20% Discount on Spa Services",

    category: "Wellness",

    badge: "20% OFF",

    image: "/images/offers/spa-discount.jpg",

    imageAlt: "Spa treatment room",

    shortDescription:
      "Receive a 20% discount on spa treatments with a direct website booking.",

    description:
      "Enjoy relaxing massages and rejuvenating therapies at the resort spa. Guests who reserve directly through the resort website are eligible for a 20% reduction on spa treatments.",

    benefits: [
      "20% discount on spa treatments",
      "Direct website booking required",
      "Massages and wellness therapies"
    ],

    discountPercent: 20,

    bookingRequired: true,

    actionLabel: "Book Now",

    actionLink: "/#booking",

    detailsLink:
      "/offers/20-discount-on-spa-services"
  },

  /* 03. JEEP SAFARI DISCOUNT */

  {
    id: "10-discount-on-jeep-safari",

    title: "10% Discount on Jeep Safari",

    category: "Adventure",

    badge: "10% OFF",

    image: "/images/offers/jeep-safari.jpg",

    imageAlt: "Jeep safari through Yercaud",

    shortDescription:
      "Discover Yercaud's plantations and viewpoints with a 10% jeep safari discount on direct bookings.",

    description:
      "Explore scenic plantations and viewpoints on a jeep safari in Yercaud. A 10% safari discount is offered to guests booking directly through the resort website.",

    benefits: [
      "10% jeep safari discount",
      "Scenic plantation routes",
      "Direct website booking required"
    ],

    discountPercent: 10,

    bookingRequired: true,

    actionLabel: "Book Now",

    actionLink: "/#booking",

    detailsLink:
      "/offers/10-discount-on-jeep-safari"
  },

  /* 04. HAPPY HOURS */

  {
    id: "happy-hours",

    title: "Happy Hours",

    category: "Dining & Bar",

    badge: "2 + 1",

    image: "/images/offers/happy-hours.jpg",

    imageAlt: "Above Clouds Bar interior",

    shortDescription:
      "A 2+1 promotion on domestic liquor during designated happy hours.",

    description:
      "The resort bar features a happy-hour promotion on domestic alcoholic beverages. Guests should confirm applicable timings and eligibility with the resort.",

    benefits: [
      "2+1 domestic liquor promotion",
      "Applicable during happy hours"
    ],

    ageRestricted: true,

    bookingRequired: false,

    actionLabel: "Visit Today!",

    actionLink: "/contact-us",

    detailsLink: "/offers/happy-hours"
  },

  /* 05. STAY LONGER OFFER */

  {
    id: "stay-longer-save-more",

    title: "Stay Longer, Save More",

    category: "Stay Offers",

    badge: "30% OFF",

    image: "/images/offers/stay-longer.jpg",

    imageAlt: "Tulip room at DNC Shevaroys",

    shortDescription:
      "Receive a 30% accommodation discount when staying for at least three nights.",

    description:
      "Extend your holiday in Yercaud with a resort stay of three nights or more and receive a 30% discount on eligible accommodation.",

    benefits: [
      "30% accommodation discount",
      "Minimum three-night stay",
      "Extended resort holiday"
    ],

    discountPercent: 30,

    minimumNights: 3,

    bookingRequired: true,

    actionLabel: "Book Now",

    actionLink: "/#booking",

    detailsLink: "/offers/stay-longer-save-more"
  },

  /* 06. WATERFALL TREK PACKAGE */

  {
    id: "waterfall-trek-package",

    title: "Waterfall Trek Package",

    category: "Adventure",

    badge: "₹800",

    image: "/images/offers/waterfall-trek.jpg",

    imageAlt: "Hidden waterfall in Yercaud",

    shortDescription:
      "Explore a secluded waterfall trail with an opportunity to take a dip and enjoy coffee for ₹800 per person.",

    description:
      "Follow a scenic trail through Yercaud's greenery to a secluded waterfall. The experience includes time to relax beside the falls, an opportunity to take a dip and a cup of coffee.",

    benefits: [
      "Hidden waterfall trek",
      "Opportunity to take a dip",
      "Coffee included",
      "₹800 per person"
    ],

    price: 800,

    priceUnit: "per person",

    bookingRequired: false,

    actionLabel: "Contact Us",

    actionLink: "/contact-us",

    detailsLink: "/offers/waterfall-trek-package"
  },

  /* 07. BEER FEST */

  {
    id: "beer-fest",

    title: "Beer Fest",

    category: "Dining & Bar",

    badge: "₹999",

    image: "/images/offers/beer-fest.jpg",

    imageAlt: "Resort bar seating area",

    shortDescription:
      "A ₹999 bar package featuring beer and assorted snacks.",

    description:
      "The resort lists a Beer Fest package priced at ₹999. It includes three 650 ml beers along with vegetarian and non-vegetarian snacks selected by the chef.",

    benefits: [
      "3 large beers (650 ml each)",
      "Vegetarian and non-vegetarian snacks",
      "₹999 package price"
    ],

    price: 999,

    priceUnit: "per package",

    ageRestricted: true,

    bookingRequired: false,

    actionLabel: "Contact Us",

    actionLink: "/contact-us",

    detailsLink: "/offers/beer-fest"
  }

];

/* ==================================================
   OFFER PAGE SETTINGS
================================================== */

export const offersPage = {

  eyebrow: "EXCLUSIVE EXPERIENCES",

  title: "Snag the Fun Before it’s Gone!",

  description:
    "Discover special resort offers, relaxing wellness experiences and exciting adventures during your stay in Yercaud.",

  heroImage: "/images/offers/direct-booking.jpg",

  categories: [
    "All Offers",
    "Stay Offers",
    "Wellness",
    "Adventure",
    "Dining & Bar"
  ]

};

/* FIND OFFER USING URL SLUG */

export function getOfferById(id) {

  return offers.find(
    (offer) => offer.id === id
  );

}

/* FILTER OFFERS BY CATEGORY */

export function getOffersByCategory(category) {

  if (category === "All Offers") {
    return offers;
  }

  return offers.filter(
    (offer) => offer.category === category
  );

}
