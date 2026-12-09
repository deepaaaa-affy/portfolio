// Seed data for the "projects" collection.
// Run `npm run seed` (inside /server) to copy these into MongoDB.
// Edit liveUrl / repoUrl here when you have the real links.

module.exports = [
  {
    slug: "ps-car-care",
    title: "PS Car Care",
    subtitle: "Service booking platform · Client project",
    year: "2025–26",
    category: "Web · Full stack",
    description:
      "A responsive booking platform for a car care business in Albury, NSW. Customers browse the service catalogue and book an appointment online; staff manage bookings from a separate admin portal.",
    highlights: [
      "Online appointment booking with a full service catalogue",
      "Role-based authentication with separate customer and admin portals",
      "Designed through review rounds with the client for a brand-specific look",
      "Deployed: React on Vercel, API on Render, database on MongoDB Atlas",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB"],
    screenshots: [
      { src: "/screenshots/carcare/home.jpg", caption: "Home page" },
      { src: "/screenshots/carcare/services.jpg", caption: "Service menu with price ranges" },
      { src: "/screenshots/carcare/booking.jpg", caption: "Booking: pick a date and a free slot" },
      { src: "/screenshots/carcare/confirmed.jpg", caption: "Booking requested, waiting for approval" },
      { src: "/screenshots/carcare/admin.jpg", caption: "Admin portal: bookings (customer details hidden)" },
    ],
    demo: "carcare",
    liveUrl: "https://ps-car-care.vercel.app",
    repoUrl: "",
    videoUrl: "",
    accent: "#C8553D",
    order: 1,
  },
  {
    slug: "smart-garbage",
    title: "Smart Garbage Monitoring",
    subtitle: "IoT + web system for waste collection",
    year: "2025",
    category: "IoT · Web",
    description:
      "Dustbin sensors report fill levels to a PHP/MySQL dashboard so collection can be planned around full bins. Citizens report uncollected waste with a photo, and admins assign a worker to clean it up.",
    highlights: [
      "ESP32 + IR sensors post readings to a sensor API (1 = empty, 0 = full)",
      "Software sensor simulator so the whole system runs without hardware",
      "Citizen photo reports → assign worker → mark work complete",
      "Live dashboard that refreshes and highlights full bins",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "ESP32 / IoT"],
    screenshots: [
      { src: "/screenshots/garbage/sensor-simulator.jpg", caption: "Sensor simulator: click bins or run auto simulation" },
      { src: "/screenshots/garbage/dustbins.jpg", caption: "Live dustbin view, refreshes every 5 seconds" },
      { src: "/screenshots/garbage/admin-dashboard.jpg", caption: "Admin panel" },
    ],
    demo: "garbage",
    liveUrl: "",
    repoUrl: "",
    videoUrl: "",
    accent: "#5E8C61",
    order: 2,
  },
  {
    slug: "gharkhoj",
    title: "GharKhoj",
    subtitle: "Owner-verified rental app",
    year: "2025",
    category: "Mobile · Flutter",
    description:
      "A cross-platform app that connects tenants directly with verified property owners, with no brokers in between. Tenants search and request a booking; owners approve or reject; an admin sees the numbers.",
    highlights: [
      "Three roles: tenant, owner and admin",
      "Search by title or location, filter by price, sort",
      "Owner's phone number is shown only after a booking is approved",
      "Firebase Authentication + Cloud Firestore with security rules",
    ],
    tech: ["Flutter", "Dart", "Firebase", "Firestore"],
    screenshots: [
      { src: "/screenshots/gharkhoj/landing.jpg", caption: "Landing page" },
      { src: "/screenshots/gharkhoj/properties.jpg", caption: "Tenant: search, price filter and listings" },
      { src: "/screenshots/gharkhoj/owner-menu.jpg", caption: "Owner menu: properties, booking requests, account" },
      { src: "/screenshots/gharkhoj/owner-properties.jpg", caption: "Owner: manage listed properties" },
    ],
    demo: "gharkhoj",
    liveUrl: "",
    repoUrl: "",
    videoUrl: "",
    accent: "#6A4C93",
    order: 3,
  },
];
