"use client"

import { useState } from "react"
import Image from "next/image"

const PopularEventsGrid = () => {
  const events = [
    {
      id: 1,
      title: "ARTEHOUSE LIVE",
      subtitle: "Location TBA",
      date: "SAT · 8:00 PM",
      time: "JANUARY 17TH 8PM - 12AM",
      artists: ["AKIN & LATAS (LIVE)", "ELKIND"],
      venue: "HOUSE NYC\n439 W 16TH ST,\nNEW YORK, NY",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=700&fit=crop",
      borderColor: "from-blue-500",
    },
    {
      id: 2,
      title: "MEZCLA",
      subtitle: "EDEN NYC",
      date: "FRI · 10:00 PM",
      time: "JANUARY 15TH 10PM - 3AM",
      artists: ["FLASH GEA", "REFILLED", "CONRAD TAYLOR", "DJ GUARI"],
      venue: "EDEN NYC\n432 PARK AVE,\nNEW YORK, NY",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=700&fit=crop",
      borderColor: "from-red-600",
    },
    {
      id: 3,
      title: "THE SNEAKY LINK",
      subtitle: "Come Uptown Studios presents:",
      date: "FRI · 9:00 PM",
      time: "JANUARY 16TH 9PM - 2AM",
      artists: ["WINNIE SAID"],
      venue: "COME UPTOWN STUDIOS\nBIRTH CELEBRATION\nFOR DJ MAMK",
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=700&fit=crop",
      borderColor: "from-pink-500",
    },
    {
      id: 4,
      title: "FABRIC NIGHTS",
      subtitle: "Warehouse Experience",
      date: "SAT · 11:00 PM",
      time: "JANUARY 18TH 11PM - 4AM",
      artists: ["VARIOUS ARTISTS", "LIVE DJ"],
      venue: "FABRIC WAREHOUSE\n500 BROADWAY,\nNEW YORK, NY",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=600&h=700&fit=crop",
      borderColor: "from-purple-500",
    },
    {
      id: 5,
      title: "TIKI DISCO WINTER",
      subtitle: "Knockdown Center",
      date: "SUN · 6:00 PM",
      time: "FEBRUARY 8TH 6PM - 11PM",
      artists: ["ELLESCOBAR", "DJ LLOYD", "ANDY PRY"],
      venue: "KNOCKDOWN CENTER\n90-33 43RD AVE,\nELMHURST, NY",
      image: "https://images.unsplash.com/photo-1514306688772-aadcfe4aea0f?w=600&h=700&fit=crop",
      borderColor: "from-yellow-500",
    },
    {
      id: 6,
      title: "JAMIE JONES",
      subtitle: "Extended Set",
      date: "FRI · 11:00 PM",
      time: "FEBRUARY 20TH 11PM - 5AM",
      artists: ["JAMIE JONES", "EXTENDED SET"],
      venue: "KNOCKDOWN CENTER\n90-33 43RD AVE,\nELMHURST, NY",
      image: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=600&h=700&fit=crop",
      borderColor: "from-cyan-500",
    },
    {
      id: 7,
      title: "AURA FIXATION",
      subtitle: "Somewhere Nightclub",
      date: "SAT · 10:00 PM",
      time: "FEBRUARY 1ST 10PM - 4AM",
      artists: ["AURA", "FIXATION", "FEELD"],
      venue: "SOMEWHERE NIGHTCLUB\n301 MYRTLE AVE,\nBROOKLYN, NY",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=700&fit=crop",
      borderColor: "from-green-500",
    },
    {
      id: 8,
      title: "REZZ",
      subtitle: "Brooklyn Steel",
      date: "SAT · 8:00 PM",
      time: "FEBRUARY 8TH 8PM - 1AM",
      artists: ["REZZ"],
      venue: "BROOKLYN STEEL\n319 BEMIS ST,\nBROOKLYN, NY",
      image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=700&fit=crop",
      borderColor: "from-orange-500",
    },
    {
      id: 9,
      title: "ELECTRONIC NIGHTS",
      subtitle: "Schubas Tavern",
      date: "WED · 9:00 PM",
      time: "FEBRUARY 3RD 9PM - 2AM",
      artists: ["VARIOUS DJ", "HOUSE MUSIC COLLECTIVE"],
      venue: "SCHUBAS TAVERN\n3159 N SOUTHPORT,\nCHICAGO, IL",
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&h=700&fit=crop",
      borderColor: "from-indigo-500",
    },
    {
      id: 10,
      title: "LIVE JAZZ SESSIONS",
      subtitle: "Village Vanguard",
      date: "TUE · 7:00 PM",
      time: "FEBRUARY 4TH 7PM - 11PM",
      artists: ["JAZZ COLLECTIVE", "LIVE BAND"],
      venue: "VILLAGE VANGUARD\n178 7TH AVE S,\nNEW YORK, NY",
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&h=700&fit=crop",
      borderColor: "from-rose-500",
    },
    {
      id: 11,
      title: "INDIE ROCK FEST",
      subtitle: "Music Hall of Williamsburg",
      date: "THU · 8:00 PM",
      time: "FEBRUARY 6TH 8PM - 12AM",
      artists: ["INDIE BANDS", "ROCK ARTISTS"],
      venue: "MUSIC HALL WILLIAMSBURG\n66 N 6TH ST,\nBROOKLYN, NY",
      image: "https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=600&h=700&fit=crop",
      borderColor: "from-fuchsia-500",
    },
    {
      id: 12,
      title: "HIP HOP SHOWCASE",
      subtitle: "The Bowery Ballroom",
      date: "FRI · 9:00 PM",
      time: "FEBRUARY 7TH 9PM - 1AM",
      artists: ["HIP HOP ARTISTS", "RAP COLLECTIVE"],
      venue: "THE BOWERY BALLROOM\n6 DELANCEY ST,\nNEW YORK, NY",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=700&fit=crop",
      borderColor: "from-teal-500",
    },
  ]

  return (
    <section className="bg-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl font-bold mb-12">
          Popular Events <span className="text-gray-600">in New York</span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className={`relative rounded-3xl overflow-hidden group cursor-pointer border-2 bg-gradient-to-b from-gray-900 to-black hover:shadow-2xl transition duration-300 h-full`}
              style={{
                borderImage: `linear-gradient(135deg, var(--color-start), var(--color-end)) 1`,
                "--color-start": event.borderColor.split("-")[1],
                "--color-end": "transparent",
              } as React.CSSProperties}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover opacity-30 group-hover:opacity-50 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/60"></div>
              </div>

              {/* Content */}
              <div className="relative h-full p-6 flex flex-col justify-between min-h-[500px]">
                {/* Top - Location/Venue Info */}
                <div>
                  <div className="border border-gray-400 rounded-lg px-3 py-2 inline-block mb-6 text-xs font-bold">
                    <p className="whitespace-pre-line leading-tight text-xs">
                      {event.venue}
                    </p>
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-black mb-2 leading-tight">
                    {event.title}
                  </h3>

                  {/* Artists/Description */}
                  <div className="text-gray-300 text-sm mb-6">
                    {event.artists.map((artist, idx) => (
                      <p key={idx} className="font-semibold">
                        {artist}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Bottom - Date/Info */}
                <div>
                  <div className="mb-4">
                    <p className="text-gray-400 text-xs mb-2 font-semibold">
                      {event.time}
                    </p>
                  </div>

                  {/* Date Badge */}
                  <div className="border border-gray-500 rounded-lg px-4 py-2 inline-block">
                    <p className="text-xs font-bold text-gray-300">
                      {event.date}
                    </p>
                  </div>

                  {/* Event Name */}
                  <p className="text-white font-bold text-lg mt-4">
                    {event.title}
                  </p>
                  <p className="text-gray-400 text-sm">{event.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PopularEventsGrid