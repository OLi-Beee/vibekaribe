"use client"

import Link from "next/link"
import { Event } from "@/data/events"
import { ArrowRight } from "lucide-react"

interface EventCardProps {
  event: Event
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex-none w-64 flex flex-col"
      aria-label={`View details for ${event.title}`}
    >
      {/* Poster */}
      <div
        className="relative aspect-3/4 rounded-lg overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${event.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Hover overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-linear-to-t from-black/80 to-transparent opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="text-sm font-semibold tracking-wide text-yellow-300">{event.dayTime}</p>
          <p className="text-xs text-white opacity-90">{event.organizer}</p>
          <p className="text-gray-300 text-xs mt-1 line-clamp-2">{event.venue}</p>
        </div>
      </div>

      {/* Title + CTA */}
      <div className="mt-4">
        <h3 className="text-white font-bold text-sm line-clamp-2 mb-3">{event.title}</h3>
        <div className="flex items-center gap-2">
          <ArrowRight className="w-4 h-4 text-yellow-400" />
          <span className="text-yellow-400 font-semibold text-sm">View Event</span>
        </div>
      </div>
    </Link>
  )
}
