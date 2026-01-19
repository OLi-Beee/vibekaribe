"use client"

// Event Header Hero Section
const EventHeaderHero = () => {
  const event = {
    title: "ARTEHOUSE LIVE",
    venue: "ARTEHOUSE NYC",
    address: "439 W 16TH ST, NEW YORK, NY",
    date: "JANUARY 17TH",
    time: "8PM - 12AM",
    artists: ["AKIN & LATAS (LIVE)", "ELKIND"],
  }

  return (
    <div className="relative h-screen bg-black overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black to-black" />

      {/* Noise / Glitch Effect */}
      <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#fff_2px,#fff_4px)]" />

      {/* Main Content */}
      <div className="relative h-full flex items-center px-6 md:px-12">
        <div className="max-w-7xl w-full mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div className="relative">
            <div className="relative group">
              <div className="bg-gradient-to-br from-gray-800 to-black rounded-2xl p-6 border border-gray-700 overflow-hidden">

                {/* Venue */}
                <div className="absolute top-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-6">
                  <p className="text-white text-sm font-bold tracking-wide">
                    {event.venue}
                  </p>
                  <p className="text-gray-300 text-xs">{event.address}</p>
                </div>

                {/* Date / Time */}
                <div className="absolute top-4 right-4 bg-white text-black rounded-lg p-4 w-48">
                  <p className="font-bold text-lg mb-2">{event.date}</p>
                  <p className="text-sm font-semibold">{event.time}</p>
                </div>

                {/* Title */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <h1 className="text-5xl md:text-6xl font-black text-white text-center tracking-tight drop-shadow-lg">
                    ARTEHOUSE
                    <br />
                    <span className="italic font-light text-blue-400">LIVE</span>
                  </h1>
                </div>

                {/* Artists */}
                <div className="absolute bottom-24 left-6 right-6 text-white">
                  <p className="text-2xl font-bold leading-tight">
                    {event.artists[0]}
                    <br />
                    <span className="text-gray-300">{event.artists[1]}</span>
                  </p>
                </div>

                {/* Image Placeholder */}
                <div className="w-full h-96 bg-gradient-to-br from-blue-600/40 to-purple-600/40 rounded-lg" />

                {/* Footer */}
                <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2 p-6 bg-gradient-to-t from-black to-transparent">
                  <div className="w-8 h-8 rounded-full bg-blue-600" />
                  <span className="text-white text-sm font-semibold">
                    ARTEHOUSE
                  </span>
                </div>
              </div>

              {/* Carousel Dots */}
              <div className="flex justify-center gap-2 mt-6">
                {Array.from({ length: 7 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full ${
                      i === 0 ? "bg-white" : "bg-gray-600"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="text-white">
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tight">
              ARTEHOUSE
              <br />
              <span className="italic font-light text-blue-400">LIVE</span>
            </h2>

            <p className="text-xl text-gray-400 mb-8">Location TBA</p>

            <div className="mb-8">
              <p className="text-2xl font-bold">
                Saturday January 17,{" "}
                <span className="text-blue-400">8:00 PM</span>
              </p>
            </div>

            {/* Artist Badges */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-3 bg-gray-800/50 border border-gray-700 rounded-full px-6 py-3 hover:border-blue-500 transition">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600" />
                <span className="font-semibold">Akin (Live)</span>
              </div>

              <div className="flex items-center gap-3 bg-gray-800/50 border border-gray-700 rounded-full px-6 py-3 hover:border-blue-500 transition">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600" />
                <span className="font-semibold">Latas (Live)</span>
              </div>
            </div>

            {/* Going */}
            <div className="flex items-center gap-2 mb-8 text-gray-300">
              <span className="text-lg">187+ Going</span>
            </div>

            {/* CTA */}
            <button className="w-full bg-white text-black font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-200 transition transform hover:scale-105">
              Get Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventHeaderHero
