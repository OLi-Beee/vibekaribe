// data/events.ts

export type Event = {
  id: number
  slug: string
  title: string
  date: string
  dayTime: string
  organizer: string
  image: string
  venue: string
  address: string
  price: string
  category: string
  location: string
  ageReq: string
  description: string
  organizerDesc: string
  attendees: number
  eventCount: number
}

export const events: Event[] = [
  {
    id: 1,
    slug: "black-and-white",
    title: "Black and White",
    date: "Dec 11",
    dayTime: "Fri, Dec 11, 10:00 PM",
    organizer: "DJ K9",
    image: "/conc1.jpg",
    venue: "Somewhere",
    address: "123 Main St, New York, NY 10001",
    price: "From $25",
    category: "DJ",
    location: "New York",
    ageReq: "18+",
    description:
      "Experience an unforgettable night of Caribbean vibes and pure energy. DJ K9 brings the heat with an electrifying set that will keep you dancing all night long.",
    organizerDesc:
      "DJ K9 is one of the most respected Caribbean music selectors in New York City. Known for his impeccable taste and ability to read the crowd, he curates experiences that celebrate the rich sounds of the Caribbean islands.",
    attendees: 340,
    eventCount: 12,
  },
  {
    id: 2,
    slug: "rebecca-the-tour",
    title: "48 REBECCA THE TOUR",
    date: "Dec 13",
    dayTime: "Sun, Dec 13, 9:00 PM",
    organizer: "MEDGY",
    image: "/conc2.jpg",
    venue: "Another Venue",
    address: "456 Music Ave, New York, NY 10002",
    price: "From $30",
    category: "Concert",
    location: "New York",
    ageReq: "21+",
    description:
      "Witness the legendary 48 Rebecca Tour with MEDGY. A night of pure Caribbean excellence featuring some of the hottest artists in the scene.",
    organizerDesc:
      "MEDGY brings Caribbean culture to life through innovative and immersive events. Dedicated to showcasing emerging and established artists, MEDGY creates spaces where community thrives and music connects people across borders.",
    attendees: 520,
    eventCount: 8,
  },
  {
    id: 3,
    slug: "overtime-after-party",
    title: "OVERTIME AFTER PARTY",
    date: "Dec 13",
    dayTime: "Sun, Dec 13, 1:00 AM",
    organizer: "HAVA",
    image: "/conc3.jpg",
    venue: "Club XYZ",
    address: "789 Night Blvd, New York, NY 10003",
    price: "Free",
    category: "Party",
    location: "New York",
    ageReq: "21+",
    description:
      "The ultimate after-party experience. HAVA brings the Caribbean energy to keep the night alive with Caribbean beats and Caribbean vibes.",
    organizerDesc:
      "HAVA is dedicated to bringing authentic Caribbean experiences to the heart of New York. With a focus on community, culture, and connection, every HAVA event celebrates the vibrant traditions of the Caribbean islands.",
    attendees: 280,
    eventCount: 15,
  },
  {
    id: 4,
    slug: "soley",
    title: "SOLEY",
    date: "Jan 17",
    dayTime: "Fri, Jan 17, 8:00 PM",
    organizer: "Jungle Island",
    image: "/conc5.jpg",
    venue: "Island Venue",
    address: "321 Tropical Ave, New York, NY 10004",
    price: "$44.81",
    category: "Festival",
    location: "New York",
    ageReq: "18+",
    description:
      "Journey to Soley - a Caribbean paradise experience brought to life. Jungle Island presents an immersive night of tropical sounds and island vibes.",
    organizerDesc:
      "Jungle Island specializes in creating immersive Caribbean experiences that transport you to the islands. Every event is a carefully curated journey through music, culture, and community.",
    attendees: 450,
    eventCount: 10,
  },
  {
    id: 5,
    slug: "afro-soca-jam",
    title: "Afro Soca Jam",
    date: "Apr 20",
    dayTime: "Sun, Apr 20, 7:00 PM",
    organizer: "The Council Entertainment",
    image: "/conc6.jpg",
    venue: "Festival Grounds",
    address: "654 Festival Blvd, New York, NY 10005",
    price: "From $50",
    category: "Festival",
    location: "New York",
    ageReq: "All Ages",
    description:
      "The ultimate celebration of Afrobeat and Soca fusion. The Council Entertainment brings together the best artists from Africa and the Caribbean for one incredible night.",
    organizerDesc:
      "The Council Entertainment is committed to celebrating African and Caribbean music and culture. Every event is a testament to the power of music to unite communities and create lasting memories.",
    attendees: 800,
    eventCount: 6,
  },
  {
    id: 6,
    slug: "hangover-unity",
    title: "HANGOVER UNITY",
    date: "Jan 3",
    dayTime: "Fri, Jan 3, 11:00 PM",
    organizer: "HU",
    image: "/conc10.jpg",
    venue: "Downtown",
    address: "987 Downtown St, New York, NY 10006",
    price: "$35",
    category: "Party",
    location: "New York",
    ageReq: "21+",
    description:
      "Start the year with Hangover Unity - a celebration of Caribbean rhythms and good company. HU brings people together for an unforgettable New Year experience.",
    organizerDesc:
      "HU creates spaces where people come together to celebrate Caribbean culture and community. Every event is about connection, joy, and shared experiences.",
    attendees: 320,
    eventCount: 9,
  },
  {
    id: 7,
    slug: "dekonekte",
    title: "DEKONEKTE",
    date: "Dec 24",
    dayTime: "Wed, Dec 24, 10:00 PM",
    organizer: "HAVA",
    image: "/conc8.jpg",
    venue: "Holiday Venue",
    address: "159 Holiday Ln, New York, NY 10007",
    price: "From $40",
    category: "Party",
    location: "New York",
    ageReq: "18+",
    description:
      "Dekonekte this holiday season with HAVA. A Caribbean Christmas celebration featuring island beats and festive vibes that will make your holidays unforgettable.",
    organizerDesc:
      "HAVA is dedicated to bringing authentic Caribbean experiences to the heart of New York. With a focus on community, culture, and connection, every HAVA event celebrates the vibrant traditions of the Caribbean islands.",
    attendees: 290,
    eventCount: 15,
  },
  {
    id: 8,
    slug: "neat",
    title: "NEAT",
    date: "Dec 18",
    dayTime: "Thu, Dec 18, 9:30 PM",
    organizer: "Jungle Island",
    image: "/conc4.jpg",
    venue: "Concert Hall",
    address: "753 Concert Way, New York, NY 10008",
    price: "$28",
    category: "Concert",
    location: "New York",
    ageReq: "18+",
    description:
      "Experience pure Caribbean elegance at NEAT. Jungle Island presents a sophisticated night of island sounds, elevated vibes, and impeccable taste.",
    organizerDesc:
      "Jungle Island specializes in creating immersive Caribbean experiences that transport you to the islands. Every event is a carefully curated journey through music, culture, and community.",
    attendees: 310,
    eventCount: 10,
  },
]