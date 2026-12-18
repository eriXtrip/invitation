export interface FlightLeg {
  gate: string
  label: string
  time: string
  venue: string
  address: string
  landmark?: string
  mapUrl?: string
  mapLabel?: string
}

export interface GalleryItem {
  tag: string
  alt: string
  src?: string
}

export interface EventDetails {
  celebrantName: string
  celebrantSubtitle: string
  eventTitle: string
  godmothers: string[]
  godfathers: string[]
  flightNumber: string
  flightDateLabel: string
  flightDateISO: string
  timezoneLabel: string
  routeOrigin: string
  routeDestination: string
  routeDestinationCode: string
  heroImage?: string
  ceremony: FlightLeg
  reception: FlightLeg
  dressCode: string
  dressCodeNote: string
  ticketId: string
  gallery: GalleryItem[]
}

/*
 * All personal details live here. Replace the bracketed placeholders with the
 * celebration's real details. The celebrant photos live in /public:
 * hero.jpg, 1month.jpg, 3months.jpg, 4months.jpg.
 */
export const event: EventDetails = {
  celebrantName: "Clint Raven L. Briones",
  celebrantSubtitle: "Our little miracle, ready for takeoff",
  eventTitle: "Holy Christening",
  godmothers: [
    "Lea Buenaobra",
    "Lenlen Llacer",
    "Ma.Nesly Llacer",
    "Jelian Ramos",
    "Key Ann Mirabete",
    "Jackielyn Ramos",
    "Jho Catan Tomas-Añonuevo",
    "Norie Rebusora",
    "Renalyn Salve",
    "Sis Aloha Azyhkram",
    "Angelica Cadag",
    "Irish Labayo",
    "Violeta Azupardo",
    "Margie Llacer",
    "Ma Pamela Lomerio Malaca",
  ],
  godfathers: [
    "Destine Daep",
    "Jessie Leoder",
    "Nier Briones",
    "Charlie Avila",
    "Gerald Ecal",
    "Ely Manly",
    "Daniel Fernando Asejo II",
    "Jaypee Baranda",
    "Daniel Briones",
    "Dominggo Balla",
    "Alex Baroña",
    "Celso Leron",
    "Clark Lana",
    "Justin Carlo C. Lana",
    "Christian M. Apun",
    "John Deo Revadeo",
  ],
  flightNumber: "CHR-2026",
  flightDateLabel: "Dec 25, 2026",
  flightDateISO: "2026-12-25T09:00:00+08:00",
  timezoneLabel: "PHT (UTC+8)",
  routeOrigin: "Heaven's Blessing",
  routeDestination: "Legazpi City",
  routeDestinationCode: "LGP",
  heroImage: "/hero.jpg",
  ceremony: {
    gate: "Gate 01",
    label: "Sacred Ceremony",
    time: "10:00 AM",
    venue: "Santo Cristo Parish",
    address: "Barangay Dap-Dap, Legazpi City",
    landmark:
      "Situated inside Barangay 57 - Dap-Dap, Legazpi Port District, near Sawangan Park, the 500 Years of Christianity Monument, and Kapuntukan Hill ('Sleeping Lion').",
    mapUrl: "https://maps.app.goo.gl/x4gzFBZ1EkAQWJsNA",
    mapLabel: "View flight map",
  },
  reception: {
    gate: "Gate 02",
    label: "Reception & Feast",
    time: "11:30 AM",
    venue: "ANF CANTEEN",
    address: "L. Los Baños Avenue Barangay 24 – Rizal Street",
    landmark: "Alongside Eat n' Run, in front of Old Hepa, and near 101 Shopping Mall",
    mapUrl: "https://maps.app.goo.gl/8TWh1L9oboapH93V6",
    mapLabel: "View flight map",
  },
  dressCode: "Smart Casual",
  dressCodeNote: "Sky blue & white",
  ticketId: "LGP-DEC25-2026",
  gallery: [
    { tag: "01 Month", alt: "Celebrant at one month old", src: "/1month.jpg" },
    { tag: "02 Months", alt: "Celebrant at two months old", src: "/2months.jpg"},
    { tag: "03 Months", alt: "Celebrant at three months old", src: "/3months.jpg" },
    { tag: "04 Months", alt: "Celebrant at four months old", src: "/4months.jpg" },
  ],
}
