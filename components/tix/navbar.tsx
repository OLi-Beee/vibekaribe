"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, Search, Bell, User } from "lucide-react"

interface DropdownState {
  isOpen: boolean
  position: "left" | "right" | "center"
}

interface FilterDropdowns {
  filter: DropdownState
  time: DropdownState
  location: DropdownState
}

const Navbar = () => {
  const [activeFilter, setActiveFilter] = useState<string>("trending")
  const [activeTime, setActiveTime] = useState<string>("this-week")
  const [activeLocation, setActiveLocation] = useState<string>("greenville")
  const [dropdowns, setDropdowns] = useState<FilterDropdowns>({
    filter: { isOpen: false, position: "left" },
    time: { isOpen: false, position: "center" },
    location: { isOpen: false, position: "right" },
  })

  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})

  // Dropdown options
  const filterOptions = [
    { value: "trending", label: "Trending" },
    { value: "popular", label: "Popular" },
    { value: "upcoming", label: "Upcoming" },
    { value: "featured", label: "Featured" },
  ]

  const timeOptions = [
    { value: "this-week", label: "This Week" },
    { value: "this-month", label: "This Month" },
    { value: "this-year", label: "This Year" },
    { value: "all-time", label: "All Time" },
  ]

  const locationOptions = [
    { value: "greenville", label: "Greenville, NY" },
    { value: "newyork", label: "New York, NY" },
    { value: "brooklyn", label: "Brooklyn, NY" },
    { value: "anywhere", label: "Anywhere" },
  ]

  const toggleDropdown = (dropdownKey: string) => {
    setDropdowns(prev => ({
      ...prev,
      [dropdownKey]: { ...prev[dropdownKey as keyof FilterDropdowns], isOpen: !prev[dropdownKey as keyof FilterDropdowns].isOpen },
    }))
  }

  const closeAllDropdowns = () => {
    setDropdowns({
      filter: { ...dropdowns.filter, isOpen: false },
      time: { ...dropdowns.time, isOpen: false },
      location: { ...dropdowns.location, isOpen: false },
    })
  }

  const handleSelectOption = (dropdownKey: string, value: string) => {
    if (dropdownKey === "filter") setActiveFilter(value)
    if (dropdownKey === "time") setActiveTime(value)
    if (dropdownKey === "location") setActiveLocation(value)
    closeAllDropdowns()
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isClickInside = Object.values(dropdownRefs.current).some(
        ref => ref?.contains(event.target as Node)
      )
      if (!isClickInside) closeAllDropdowns()
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-b from-gray-950 to-gray-900 text-white px-6 py-4 border-b border-gray-800/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-8">
          {/* Left - Logo */}
          <div className="flex-shrink-0">
            <a
              href="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg px-2 py-1"
            >
              {/* <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-blue-500/50 transition-shadow">
                <span className="text-sm font-bold tracking-tighter text-white">VK</span>
              </div> */}
              <span className="text-lg font-bold tracking-tight hidden sm:inline bg-gradient-to-r from-white to-white bg-clip-text text-transparent">
                VibeKaribe
              </span>
            </a>
          </div>

          {/* Center - Filters */}
          <div className="flex-1 flex justify-center">
            <div className="bg-gray-800/50 hover:bg-gray-800/70 transition-colors rounded-full px-6 py-3 border border-gray-700/50 backdrop-blur-sm flex items-center gap-6">
              {/* Filter Dropdown */}
              <div ref={el => (dropdownRefs.current.filter = el)} className="relative">
                <button
                  onClick={() => toggleDropdown("filter")}
                  className="flex items-center gap-2 text-sm font-medium hover:text-blue-300 transition-colors group"
                >
                  <span>{filterOptions.find(opt => opt.value === activeFilter)?.label}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      dropdowns.filter.isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdowns.filter.isOpen && (
                  <div className="absolute top-full mt-2 left-0 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden min-w-max">
                    {filterOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleSelectOption("filter", option.value)}
                        className={`w-full px-4 py-2 text-sm text-left transition-colors ${
                          activeFilter === option.value
                            ? "bg-blue-600/20 text-blue-300"
                            : "hover:bg-gray-800 text-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-px h-5 bg-gray-600/50" />

              {/* Time Dropdown */}
              <div ref={el => (dropdownRefs.current.time = el)} className="relative">
                <button
                  onClick={() => toggleDropdown("time")}
                  className="flex items-center gap-2 text-sm font-medium hover:text-blue-300 transition-colors group"
                >
                  <span>{timeOptions.find(opt => opt.value === activeTime)?.label}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      dropdowns.time.isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdowns.time.isOpen && (
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden min-w-max">
                    {timeOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleSelectOption("time", option.value)}
                        className={`w-full px-4 py-2 text-sm text-left transition-colors ${
                          activeTime === option.value
                            ? "bg-blue-600/20 text-blue-300"
                            : "hover:bg-gray-800 text-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="w-px h-5 bg-gray-600/50" />

              {/* Location Dropdown */}
              <div ref={el => (dropdownRefs.current.location = el)} className="relative">
                <button
                  onClick={() => toggleDropdown("location")}
                  className="flex items-center gap-2 text-sm font-medium hover:text-blue-300 transition-colors group"
                >
                  <span>{locationOptions.find(opt => opt.value === activeLocation)?.label}</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      dropdowns.location.isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {dropdowns.location.isOpen && (
                  <div className="absolute top-full mt-2 right-0 bg-gray-900 border border-gray-700 rounded-lg shadow-xl overflow-hidden min-w-max">
                    {locationOptions.map(option => (
                      <button
                        key={option.value}
                        onClick={() => handleSelectOption("location", option.value)}
                        className={`w-full px-4 py-2 text-sm text-left transition-colors ${
                          activeLocation === option.value
                            ? "bg-blue-600/20 text-blue-300"
                            : "hover:bg-gray-800 text-gray-300"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right - Actions */}
          <div className="shrink-0 flex items-center gap-3">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white">
              <Search size={20} />
            </button>
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400 hover:text-white relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full"></span>
            </button>
            <div className="w-px h-6 bg-gray-700/50 mx-1" />
            <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
              Log In
            </button>
            <button className="px-6 py-2 text-sm font-semibold bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full transition-all shadow-lg hover:shadow-blue-500/50">
              Create Event
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar