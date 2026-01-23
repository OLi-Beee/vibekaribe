"use client"

export default function DJIllustration() {
  return (
    <div className="w-64 h-64 bg-linear-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center border border-gray-700">
      {/* DJ / Music Illustration */}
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

        {/* Music notes */}
        <path d="M 130 35 Q 145 30 150 20" stroke="white" fill="none" />
        <path d="M 150 25 L 155 15 L 152 20" />
        <path d="M 55 40 Q 40 35 35 25" stroke="white" fill="none" />
        <path d="M 35 30 L 30 20 L 33 25" />

        {/* Shoulders / body */}
        <path d="M 80 70 L 120 70" />
        <line x1="80" y1="70" x2="75" y2="90" />
        <line x1="120" y1="70" x2="125" y2="90" />

        {/* Turntable */}
        <rect x="60" y="90" width="80" height="60" rx="8" />
        <circle cx="80" cy="110" r="15" />
        <circle cx="120" cy="110" r="15" />
        <circle cx="80" cy="110" r="10" fill="none" stroke="white" strokeWidth="1" />
        <circle cx="120" cy="110" r="10" fill="none" stroke="white" strokeWidth="1" />

        {/* Faders / controls */}
        <rect x="70" y="135" width="8" height="12" rx="2" />
        <rect x="86" y="135" width="8" height="12" rx="2" />
        <rect x="102" y="135" width="8" height="12" rx="2" />
        <rect x="118" y="135" width="8" height="12" rx="2" />

        {/* Face */}
        <circle cx="95" cy="48" r="2" fill="white" />
        <circle cx="105" cy="48" r="2" fill="white" />
        <path d="M 95 55 Q 100 58 105 55" />
      </svg>
    </div>
  )
}
