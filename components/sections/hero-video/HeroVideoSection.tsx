/**
 * HeroVideoSection.tsx
 * 
 * Video-based hero section for vibekaribe landing page.
 * Features rotating video background with event search overlay.
 * 
 * Key Features:
 * - Auto-rotating video carousel (Caribbean event footage)
 * - Smooth fade transitions between videos
 * - Integrated event search with filters
 * - Dark overlay for text readability
 * - Responsive design (mobile-friendly)
 * - Caribbean-inspired color scheme
 * 
 * Dependencies:
 * - hero-video.constants.ts: All copy, videos, configuration
 * - lucide-react: Search and arrow icons
 * - next/link: Navigation
 */

"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  VIDEO_URLS,
  VIDEO_CONFIG,
  VIDEO_HERO_CONTENT,
  DATE_FILTERS,
  CITY_FILTERS,
  VIDEO_HERO_CONFIG,
} from "./hero-video.constants"

/**
 * HeroVideoSection Component
 * 
 * Main hero section with:
 * - Rotating video background (event footage)
 * - Overlaid search form with filters
 * - Responsive layout
 * - Auto-carousel with manual control (via search)
 * 
 * Design: Dark overlay on Caribbean event videos creates
 * energetic, authentic backdrop for search/discovery
 * 
 * @component
 * @returns {JSX.Element} Rendered video hero section
 */
export function HeroVideoSection() {
  const router = useRouter()
  const [current, setCurrent] = useState(0)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDate, setSelectedDate] = useState("all")
  const [selectedCity, setSelectedCity] = useState("all")

  /**
   * Auto-rotate video carousel
   * Changes video every 6 seconds for continuous engagement
   * Cleanup on unmount prevents memory leaks
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % VIDEO_URLS.length)
    }, VIDEO_CONFIG.AUTO_ROTATE_INTERVAL)

    return () => clearInterval(interval)
  }, [])

  /**
   * Handle search form submission
   * Navigates to events page with query parameters
   * Allows filtering by search term, date, and location
   */
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const params = new URLSearchParams()
    if (searchQuery.trim()) params.append("q", searchQuery)
    if (selectedDate !== "all") params.append("date", selectedDate)
    if (selectedCity !== "all") params.append("city", selectedCity)

    const queryString = params.toString()
    router.push(`/events${queryString ? `?${queryString}` : ""}`)
  }

  return (
    <section
      className={cn(
        "relative w-full",
        VIDEO_HERO_CONFIG.SECTION_HEIGHT,
        "flex flex-col items-center justify-center overflow-hidden"
      )}
    >
      {/* Video Background Layer */}
      {/* Rotating carousel of event videos with smooth transitions */}
      <div className="absolute inset-0 w-full h-full">
        {VIDEO_URLS.map((video, index) => (
          <video
            key={video}
            src={video}
            autoPlay
            muted
            loop
            playsInline
            className={cn(
              "absolute inset-0 w-full h-full object-cover",
              "transition-opacity",
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            )}
            style={{
              transitionDuration: `${VIDEO_CONFIG.TRANSITION_DURATION}ms`,
            }}
            aria-label={`Event background video ${index + 1}`}
          />
        ))}

        {/* Dark Overlay */}
        {/* 
         * Gradient overlay ensures text readability over video
         * Stronger at top and bottom, lighter in middle for focus
         * Creates sophisticated, cinematic look
         */}
        <div
          className={cn(
            "absolute inset-0",
            "bg-linear-to-b",
            VIDEO_CONFIG.OVERLAY_GRADIENT
          )}
          aria-hidden="true"
        />
      </div>

      {/* Content Container */}
      {/* Positioned above video background with proper z-index */}
      <div className={cn("relative z-20 w-full", VIDEO_HERO_CONFIG.CONTAINER_PADDING)}>
        <div className="mx-auto max-w-5xl flex flex-col items-center gap-8 md:gap-12">
        
          {/* Hero Headline */}
          <div className="text-center max-w-3xl">
            <h1
              className={cn(
                "text-4md sm:text-5md md:text-6xl lg:text-7xl",
                "font-black tracking-tight leading-tight",
                "text-white mb-2"
              )}
            >
              {VIDEO_HERO_CONTENT.HEADLINE}
            </h1>

            {/* Optional: Subheading for additional context */}
            <p className="text-lg sm:text-xl text-orange-100/90 mt-4">
              {VIDEO_HERO_CONTENT.SUBHEADING}
            </p>
          </div>

          {/* Search Bar */}
          {/* 
           * White search container with glassmorphic approach
           * Filters (date + city) with dropdown selects
           * Responsive: stacks vertically on mobile
           */}
          <form
            onSubmit={handleSearch}
            className={cn(
              "w-full max-w-4xl",
              "bg-white/95 backdrop-blur-sm",
              "rounded-2xl p-4 md:p-6",
              "shadow-2xl border border-white/20"
            )}
          >
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-3">
              
              {/* Search Input */}
              <div className="flex items-center gap-3 flex-1 w-full">
                <Search
                  className="text-orange-500 shrink-0"
                  size={20}
                  aria-hidden="true"
                />
                <input
                  type="text"
                  placeholder={VIDEO_HERO_CONTENT.SEARCH_PLACEHOLDER}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={cn(
                    "flex-1 outline-none bg-transparent",
                    "text-gray-800 placeholder-gray-500",
                    "text-sm md:text-base"
                  )}
                  aria-label="Search for events"
                />
              </div>

              {/* Filters Container */}
              <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto md:border-l border-gray-300 pl-0 md:pl-4 pt-4 md:pt-0 border-t md:border-t-0">
                
                {/* Date Filter Dropdown */}
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className={cn(
                    "outline-none bg-white text-gray-700",
                    "cursor-pointer font-medium text-sm",
                    "px-3 py-2 rounded-lg border border-gray-200",
                    "hover:bg-gray-50 transition-colors"
                  )}
                  aria-label="Filter by date"
                >
                  {DATE_FILTERS.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>

                {/* City Filter Dropdown */}
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className={cn(
                    "outline-none bg-white text-gray-700",
                    "cursor-pointer font-medium text-sm",
                    "px-3 py-2 rounded-lg border border-gray-200",
                    "hover:bg-gray-50 transition-colors"
                  )}
                  aria-label="Filter by city"
                >
                  {CITY_FILTERS.map((filter) => (
                    <option key={filter.value} value={filter.value}>
                      {filter.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <Button
                type="submit"
                className={cn(
                  "w-full md:w-auto mt-4 md:mt-0",
                  "bg-linear-to-r from-orange-500 to-red-500",
                  "hover:from-orange-600 hover:to-red-600",
                  "text-white font-bold tracking-wide",
                  "px-6 py-3 md:py-2",
                  "rounded-xl transition-all duration-200",
                  "shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50",
                  "flex items-center justify-center gap-2"
                )}
              >
                {VIDEO_HERO_CONTENT.SEARCH_BUTTON}
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
            </div>
          </form>

          {/* Video Indicator Dots */}
          {/* Shows which video is currently playing */}
          <div className="flex items-center gap-2 mt-4">
            {VIDEO_URLS.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === current
                    ? "w-8 bg-orange-500"
                    : "w-2 bg-white/50 hover:bg-white/75"
                )}
                aria-label={`Go to video ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}