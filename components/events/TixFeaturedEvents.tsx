"use client"

import { EventCard } from "./EventCard"
import { events as allEvents } from "@/data/events"
import { useHorizontalScroll } from "./useHorizontalScroll"

export function TixFeaturedEvents() {
  const {
    scrollRef,
    isHovered,
    setIsHovered,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
  } = useHorizontalScroll()

  return (
    <section id="discover" className="py-20 bg-linear-to-b from-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Trending in New York</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check out the most popular upcoming events in your city.
          </p>
        </div>

        {/* Horizontal scrolling events */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden cursor-grab"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseMoveCapture={onMouseLeave}
        >
          {allEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}
