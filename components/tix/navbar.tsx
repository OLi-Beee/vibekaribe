"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

const Navbar = () => {
  const [activeFilter, setActiveFilter] = useState("trending")
  const [activeTime, setActiveTime] = useState("thisWeek")
  const [activeLocation, setActiveLocation] = useState("greenville")

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 border-b border-gray-800">
      <div className="w-full flex items-center justify-center relative">
        
        {/* Left - Logo */}
        <div className="absolute left-1">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground/10 backdrop-blur-sm shadow-sm">
              <span className="text-3xm font-bold tracking-wide">TIX</span>
            </div>
          </Link>
        </div>

        {/* Center - Filters */}
        <div className="flex gap-4 items-center bg-gray-800 rounded-full px-4 py-2">
          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition">
            <span className="text-sm font-medium">Trending</span>
            <ChevronDown size={16} />
          </div>

          <div className="w-px h-6 bg-gray-600" />

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition">
            <span className="text-sm font-medium">This Week</span>
            <ChevronDown size={16} />
          </div>

          <div className="w-px h-6 bg-gray-600" />

          <div className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition">
            <span className="text-sm font-medium">in Greenville, NY</span>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Right - Actions */}
        <div className="absolute right-1 flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition font-medium">
            Log In
          </button>
          <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
            Create An Event
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
