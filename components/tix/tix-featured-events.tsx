"use client"

import { useRef, useEffect, useState } from "react"
import { ArrowRight } from "lucide-react"

const events = [
  { id: 1, title: "Black and White", date: "Dec 11", organizer: "DJ K9", image: "/conc1.jpg" },
  { id: 2, title: "48 REBECCA THE TOUR", date: "Dec 13", organizer: "MEDGY", image: "/conc2.jpg" },
  { id: 3, title: "OVERTIME AFTER PARTY", date: "Dec 13", organizer: "HAVA", image: "/conc3.jpg" },
  { id: 4, title: "SOLEY", date: "Jan 17", organizer: "Jungle Island", image: "/conc5.jpg" },
  { id: 5, title: "Afro Soca Jam", date: "Apr 20", organizer: "The Council Entertainment", image: "/conc6.jpg" },
  { id: 6, title: "HANGOVER UNITY", date: "Jan 3", organizer: "HU", image: "/conc10.jpg" },
  { id: 7, title: "DEKONEKTE", date: "Dec 24", organizer: "HAVA", image: "/conc8.jpg" },
  { id: 8, title: "NEAT", date: "Dec 18", organizer: "Jungle Island", image: "/conc4.jpg" },
]

function EventCard({ event }: { event: typeof events[number] }) {
  return (
    <div className="group flex-none w-64 cursor-pointer flex flex-col">
      {/* Poster */}
      <div
        className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${event.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Hover overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="text-sm font-semibold tracking-wide text-yellow-300">{event.date}</p>
          <p className="text-xs text-white opacity-90">{event.organizer}</p>
        </div>
      </div>

      {/* Title + CTA */}
      <div className="mt-4">
        <h3 className="text-white font-bold text-sm line-clamp-2 mb-3">{event.title}</h3>
        <button className="w-full px-4 py-2 rounded-lg border-2 border-slate-600 text-white text-sm font-semibold hover:border-blue-400 hover:text-blue-400 transition-colors duration-300 flex items-center justify-center gap-2">
          View Event
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

export function TixFeaturedEvents() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef(0)
  const scrollStart = useRef(0)

  // Auto scroll
  useEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    let animationFrame: number

    const step = () => {
      if (!isHovered && !isDragging) {
        container.scrollLeft += 1
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0 // loop
        }
      }
      animationFrame = requestAnimationFrame(step)
    }
    animationFrame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrame)
  }, [isHovered, isDragging])

  // Drag logic
  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    dragStart.current = e.clientX
    scrollStart.current = scrollRef.current?.scrollLeft || 0
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    const dx = e.clientX - dragStart.current
    scrollRef.current.scrollLeft = scrollStart.current - dx
  }
  const onMouseUp = () => setIsDragging(false)
  const onMouseLeave = () => setIsDragging(false)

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
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  )
}
