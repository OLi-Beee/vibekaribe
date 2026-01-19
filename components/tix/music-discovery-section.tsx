"use client"

import { Music2 } from "lucide-react"

const MusicDiscoverySection = () => {
  return (
    <section className="bg-gray-900 text-white px-6 py-16 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-12">
        {/* Left Side - Content */}
        <div className="flex-1">
          <h2 className="text-5xl font-bold mb-4 leading-tight">
            Find shows by artists you're into
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Connect your Spotify or Apple Music
          </p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.609-1.26.21-3.27-2.521-8.159-3.259-11.98-1.711-.479.21-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.079 9.6 14.399 10.789 17.961 13.978c.301.421.84.609 1.26.21 1.02-.301 1.621-.779 1.021-1.42z" />
              </svg>
              SPOTIFY
            </button>

            <button className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.05 13.5c-.91 0-1.82.33-2.5.92.6.56 1.04 1.34 1.04 2.23 0 1.65-1.34 3-3 3s-3-1.34-3-3c0-.89.44-1.67 1.04-2.23-.68-.59-1.59-.92-2.5-.92-2.64 0-4.8 2.16-4.8 4.8s2.16 4.8 4.8 4.8c1.88 0 3.51-1.09 4.31-2.68.8 1.59 2.43 2.68 4.31 2.68 2.64 0 4.8-2.16 4.8-4.8s-2.16-4.8-4.8-4.8z" />
              </svg>
              APPLE MUSIC
            </button>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="flex-1 flex justify-end">
          <div className="w-64 h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center border border-gray-700">
            {/* DJ/Music Illustration */}
            <svg
              className="w-full h-full p-8"
              viewBox="0 0 200 200"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Head */}
              <circle cx="100" cy="50" r="20" />

              {/* Headphones */}
              <path d="M 75 40 Q 75 30 100 30 Q 125 30 125 40" />
              <circle cx="75" cy="45" r="8" />
              <circle cx="125" cy="45" r="8" />

              {/* Music notes around head */}
              <path d="M 130 35 Q 145 30 150 20" stroke="white" fill="none" />
              <path d="M 150 25 L 155 15 L 152 20" />

              <path d="M 55 40 Q 40 35 35 25" stroke="white" fill="none" />
              <path d="M 35 30 L 30 20 L 33 25" />

              {/* Shoulders/Body */}
              <path d="M 80 70 L 120 70" />
              <line x1="80" y1="70" x2="75" y2="90" />
              <line x1="120" y1="70" x2="125" y2="90" />

              {/* Turntable/Equipment */}
              <rect x="60" y="90" width="80" height="60" rx="8" />

              {/* Turntable circles */}
              <circle cx="80" cy="110" r="15" />
              <circle cx="120" cy="110" r="15" />
              <circle cx="80" cy="110" r="10" fill="none" stroke="white" strokeWidth="1" />
              <circle cx="120" cy="110" r="10" fill="none" stroke="white" strokeWidth="1" />

              {/* Faders/Controls */}
              <rect x="70" y="135" width="8" height="12" rx="2" />
              <rect x="86" y="135" width="8" height="12" rx="2" />
              <rect x="102" y="135" width="8" height="12" rx="2" />
              <rect x="118" y="135" width="8" height="12" rx="2" />

              {/* Happy expression */}
              <circle cx="95" cy="48" r="2" fill="white" />
              <circle cx="105" cy="48" r="2" fill="white" />
              <path d="M 95 55 Q 100 58 105 55" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MusicDiscoverySection