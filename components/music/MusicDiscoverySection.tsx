"use client"

import MusicButton from "./MusicButton"
import DJIllustration from "./DJIllustration"

export default function MusicDiscoverySection() {
  return (
    <section className="bg-gray-900 text-white px-6 py-16 border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Side */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-5xl font-bold mb-4 leading-tight">
            Find shows by artists you're into
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Connect your Spotify or Apple Music
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <MusicButton>
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.609-1.26.21-3.27-2.521-8.159-3.259-11.98-1.711-.479.21-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.079 9.6 14.399 10.789 17.961 13.978c.301.421.84.609 1.26.21 1.02-.301 1.621-.779 1.021-1.42z" />
              </svg>
              SPOTIFY
            </MusicButton>

            <MusicButton>
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17.05 13.5c-.91 0-1.82.33-2.5.92.6.56 1.04 1.34 1.04 2.23 0 1.65-1.34 3-3 3s-3-1.34-3-3c0-.89.44-1.67 1.04-2.23-.68-.59-1.59-.92-2.5-.92-2.64 0-4.8 2.16-4.8 4.8s2.16 4.8 4.8 4.8c1.88 0 3.51-1.09 4.31-2.68.8 1.59 2.43 2.68 4.31 2.68 2.64 0 4.8-2.16 4.8-4.8s-2.16-4.8-4.8-4.8z" />
              </svg>
              APPLE MUSIC
            </MusicButton>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-center md:justify-end mt-12 md:mt-0">
          <DJIllustration />
        </div>
      </div>
    </section>
  )
}
