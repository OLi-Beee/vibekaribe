"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Search } from "lucide-react"

const VIDEO_URL = [
  "/video1.mp4",
  "/video2.mp4",
  "/video3.mp4",
]

export function TixHero() {
  const [current, setCurrent] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDate, setSelectedDate] = useState("All Dates")
  const [selectedCity, setSelectedCity] = useState("City")

  // Automatically change video every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % VIDEO_URL.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full h-[70vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Video Background Layer */}
      <div className="absolute inset-0 w-full h-full">
        {VIDEO_URL.map((video, index) => (
          <video
            key={video}
            src={video}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          />
        ))}
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/40" />
      </div>

      {/* Content */}
      <div className="container-tix relative z-20 w-full px-4 md:px-0">
        <div className="mx-auto max-w-3xl text-center flex flex-col items-center gap-8">
          {/* Headline */}
          <h2 className="text-5xl font-bold text-white">
            Your Trusted Ticket <span className="italic font-light">platform</span>
          </h2>

          {/* Search Bar */}
          <div className="w-full max-w-4xl">
            <div className="bg-white rounded-2xl p-4 flex flex-col md:flex-row items-center gap-4 shadow-2xl">
              <div className="flex items-center gap-4 flex-1">
                <Search className="text-gray-400" size={24} />
                <input
                  type="text"
                  placeholder="Search for artists, venues, and events"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 outline-none text-gray-800 placeholder-gray-400"
                />
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-gray-300 pt-4 md:pt-0 pl-0 md:pl-4">
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="outline-none bg-white text-gray-800 cursor-pointer font-medium"
                >
                  <option>All Dates</option>
                  <option>This Week</option>
                  <option>This Month</option>
                </select>

                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="outline-none bg-white text-gray-800 cursor-pointer font-medium"
                >
                  <option>City</option>
                  <option>New York</option>
                  <option>Los Angeles</option>
                  <option>Chicago</option>
                </select>
              </div>

              <Button className="mt-4 md:mt-0 flex items-center gap-2 bg-purple-600 text-white px-6 py-2 rounded-xl hover:bg-purple-700">
                Search
                <ArrowRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
