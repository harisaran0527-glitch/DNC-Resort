
/* ==================================================
   DNC SHEVAROYS RESORTS & SPA
   COMPLETE ROOM DATA & ORIGINAL PHOTO GALLERIES
================================================== */

/* GENERATE LOCAL GALLERY IMAGE PATHS */

function createGallery(roomId, count) {
  return Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");

    return `/images/rooms/${roomId}/${roomId}-${number}.jpg`;
  });
}

/* STANDARD ROOM AMENITIES */

const standardAmenities = [
  "Complimentary Wi-Fi",
  "40-inch Television",
  "Complimentary Water Bottles",
  "Tea & Coffee Maker",
  "Room Service (7:00 AM to 11:00 PM)",
  "Wardrobe",
  "Turndown Service"
];

/* STANDARD VILLA AMENITIES */

const villaAmenities = [
  "Separate Living Room",
  "Complimentary Wi-Fi",
  "Complimentary Water Bottles",
  "Tea & Coffee Maker",
  "Room Service (7:00 AM to 11:00 PM)",
  "Wardrobe",
  "Air-conditioning",
  "Turndown Service",
  "In-room Safe",
  "Private Car Parking",
  "50-inch Television"
];

/* COMPLETE ROOM COLLECTION */

export const rooms = [

  /* ======================================
     01. ROSE
  ====================================== */

  {
    id: "rose",

    name: "Rose",

    image: "/images/rose.jpg",

    size: 304,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("rose", 4),

    feature: "Complimentary Wi-Fi",

    description:
      "Rose offers 304 sq. ft. of comfortable accommodation for up to four guests. A queen bed, wooden floors and generous interior space create a welcoming environment for a relaxing stay in Yercaud. Contemporary conveniences complement the character of the room.",

    amenities: [
      "Queen Size Bed",
      ...standardAmenities
    ]
  },

  /* ======================================
     02. ORCHID
  ====================================== */

  {
    id: "orchid",

    name: "Orchid",

    image: "/images/orchid.jpg",

    size: 305,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("orchid", 3),

    feature: "Courtyard View",

    description:
      "Orchid is a 305 sq. ft. heritage-style accommodation for up to four guests. The room includes a queen bed and a balcony overlooking the courtyard, bringing together traditional character, modern conveniences and a quiet setting for relaxation.",

    amenities: [
      "Queen Size Bed",
      ...standardAmenities
    ]
  },

  /* ======================================
     03. TULIP
  ====================================== */

  {
    id: "tulip",

    name: "Tulip",

    image: "/images/tulip.jpg",

    size: 361,

    guests: 4,

    bed: "King size bed",

    gallery: createGallery("tulip", 5),

    feature: "Spacious King Size Bed",

    description:
      "Tulip provides 361 sq. ft. of accommodation near Yercaud Lake for up to four guests. Its generous king bed and comfortable interiors make it a pleasant choice for travellers looking for a peaceful place to rest during their visit to Yercaud.",

    amenities: [
      "King Size Bed",
      ...standardAmenities
    ]
  },

  /* ======================================
     04. DAHLIA
  ====================================== */

  {
    id: "dahlia",

    name: "Dahlia",

    image: "/images/dahlia.jpg",

    size: 407,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("dahlia", 5),

    feature: "Private Balcony",

    description:
      "Dahlia accommodates up to four guests within a 407 sq. ft. layout near Yercaud Lake. The queen bed, separate living room and private balcony provide comfortable spaces for resting indoors or enjoying the surroundings throughout the day.",

    amenities: [
      "Queen Size Bed",
      "Separate Living Room",
      ...standardAmenities
    ]
  },

  /* ======================================
     05. BOUGAINVILLEA
  ====================================== */

  {
    id: "bougainvillea",

    name: "Bougainvillea",

    image:
      "/images/rooms/bougainvillea/bougainvillea-01.jpg",

    size: 360,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("bougainvillea", 5),

    feature: "Spacious Living Area",

    description:
      "Bougainvillea offers 360 sq. ft. of accommodation with room for four guests. Its queen bed, airy interiors and comfortable living space provide a welcoming place to spend time together and unwind during a holiday in Yercaud.",

    amenities: [
      "Queen Size Bed",
      ...standardAmenities
    ]
  },

  /* ======================================
     06. LILY
  ====================================== */

  {
    id: "lily",

    name: "Lily",

    image:
      "/images/rooms/lily/lily-01.jpg",

    size: 252,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("lily", 4),

    feature: "Elegant Wooden Flooring",

    description:
      "Lily is a comfortable 252 sq. ft. room designed to accommodate up to four guests. Featuring a queen bed, wooden floors, a 40-inch television and modern conveniences, it provides a pleasant retreat after exploring the attractions of Yercaud.",

    amenities: [
      "Queen Size Bed",
      ...standardAmenities
    ]
  },

  /* ======================================
     07. DELUXE VILLA
  ====================================== */

  {
    id: "deluxe-villa",

    name: "Deluxe Villa",

    image: "/images/deluxe-villa.jpg",

    size: 650,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("deluxe-villa", 10),

    feature: "Private Parking & Bathtub",

    description:
      "The Deluxe Villa provides 650 sq. ft. of air-conditioned accommodation near Yercaud Lake for up to four guests. It includes a queen bed, a dedicated living room, a designer bathtub, private parking and an outdoor seating space for a comfortable villa experience.",

    amenities: [
      "Queen Size Bed",
      ...villaAmenities,
      "Mini Fridge",
      "Italian Designer Bathtub",
      "Balcony"
    ]
  },

  /* ======================================
     08. LUXURY VILLA
  ====================================== */

  {
    id: "luxury-villa",

    name: "Luxury Villa",

    image: "/images/luxury-villa.jpg",

    size: 700,

    guests: 4,

    bed: "Queen size bed",

    gallery: createGallery("luxury-villa", 7),

    feature: "Private Plunge Pool & Outdoor Shower",

    description:
      "The Luxury Villa offers 700 sq. ft. of accommodation near Yercaud Lake for up to four guests. Highlights include a queen bed, an exclusive plunge pool and an open-air shower. Air conditioning, a living room, outdoor seating and dedicated parking complement the private villa experience.",

    amenities: [
      "Queen Size Bed",
      "Private Plunge Pool",
      ...villaAmenities,
      "Mini Fridge",
      "Outdoor Shower"
    ]
  },

  /* ======================================
     09. FAMILY VILLA
  ====================================== */

  {
    id: "family-villa",

    name: "Family Villa",

    image: "/images/family-villa.jpg",

    size: 710,

    guests: 6,

    bed: "2 Queen size beds",

    gallery: createGallery("family-villa", 12),

    feature: "2 Bedrooms & Bathtub",

    description:
      "The Family Villa is a 710 sq. ft. retreat near Emerald Lake that accommodates up to six guests. Two bedrooms with queen beds, two attached bathrooms, air conditioning, a living room, private parking and outdoor seating offer families plenty of space for a shared holiday.",

    amenities: [
      "2 Queen Size Beds",
      ...villaAmenities,
      "Italian Designer Bathtub",
      "Bathtub",
      "Outdoor Seating Area"
    ]
  }

];
