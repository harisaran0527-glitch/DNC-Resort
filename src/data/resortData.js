export const resort = {
  name: "DNC Shevaroys Resorts & Spa",
  location: "Yercaud",
  website: "https://www.dncshevaroys.com/",
  address: "No. 1, Government Hospital Road, Yercaud, Salem, Tamil Nadu - 636601",
  email: "reservations@hotelshevaroys.com",
  phone: "+91 99 4499 9599",
  alternatePhone: "+91 74 4904 0100",
  virtualTour: "/360-vr"
};

export const navigation = [
  { label: "Home", path: "/" },
  { label: "Rooms", path: "/rooms" },
  { label: "Offers", path: "/offers" },
  { label: "Dining", path: "/dining" },
  { label: "Meetings & Events", path: "/events" },
  { label: "Spa", path: "/spa" },
  { label: "Activities", path: "/activities" },
  { label: "Facilities", path: "/facilities" },
  { label: "Gallery", path: "/gallery" },
  { label: "Attractions", path: "/attractions" },
  { label: "Location", path: "/location" },
  { label: "Contact Us", path: "/contact" },
  {
    label: "360° VR",
    path: resort.virtualTour,
    external: true
  }
];
