"use client"

import type { EventData } from "./create-event-wizard"
import Image from "next/image"
import { Calendar, MapPin, Clock, Ticket } from "lucide-react"

interface EventPreviewProps {
  eventData: EventData
}

const THEME_STYLES: Record<string, { gradient: string; accent: string }> = {
  midnight: {
    gradient: "from-slate-900 via-purple-900 to-slate-900",
    accent: "bg-purple-500",
  },
  neon: {
    gradient: "from-pink-600 via-purple-600 to-blue-600",
    accent: "bg-pink-500",
  },
  golden: {
    gradient: "from-amber-900 via-orange-800 to-yellow-900",
    accent: "bg-amber-500",
  },
  minimal: {
    gradient: "from-zinc-900 via-zinc-800 to-zinc-900",
    accent: "bg-zinc-100",
  },
  tropical: {
    gradient: "from-teal-800 via-emerald-800 to-cyan-900",
    accent: "bg-emerald-500",
  },
  retro: {
    gradient: "from-fuchsia-900 via-violet-800 to-cyan-900",
    accent: "bg-fuchsia-500",
  },
}

export function EventPreview({ eventData }: EventPreviewProps) {
  const theme = THEME_STYLES[eventData.theme] || THEME_STYLES.midnight

  const formatDate = (dateString: string) => {
    if (!dateString) return "Date TBD"
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
  }

  const formatTime = (time: string) => {
    if (!time) return ""
    const [hours, minutes] = time.split(":")
    const hour = Number.parseInt(hours)
    const ampm = hour >= 12 ? "PM" : "AM"
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  const lowestPrice = eventData.tickets.length > 0 ? Math.min(...eventData.tickets.map((t) => t.price)) : null

  return (
    <div className="w-full max-w-sm">
      <div className="mb-4 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="text-xs text-muted-foreground uppercase tracking-wide">Live Preview</span>
      </div>

      {/* Phone Frame */}
      <div className="relative bg-zinc-950 rounded-[3rem] p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-zinc-950 rounded-b-2xl z-10" />

        {/* Screen */}
        <div className="bg-background rounded-[2.5rem] overflow-hidden">
          {/* Event Card Preview */}
          <div className={`bg-gradient-to-br ${theme.gradient} min-h-[520px]`}>
            {/* Cover Image */}
            <div className="relative aspect-[4/5]">
              <Image
                src={eventData.coverImage || "/placeholder.svg"}
                alt={eventData.title || "Event cover"}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                {/* Category Tag */}
                {eventData.category && (
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium text-white ${theme.accent} mb-3`}
                  >
                    {eventData.category}
                  </span>
                )}

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                  {eventData.title || "Your Event Title"}
                </h3>

                {/* Date & Time */}
                <div className="flex items-center gap-4 text-white/80 text-sm mb-2">
                  {eventData.date && (
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(eventData.date)}</span>
                    </div>
                  )}
                  {eventData.startTime && (
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(eventData.startTime)}</span>
                    </div>
                  )}
                </div>

                {/* Location */}
                {(eventData.venue || eventData.city) && (
                  <div className="flex items-center gap-1.5 text-white/70 text-sm mb-4">
                    <MapPin className="w-4 h-4" />
                    <span className="line-clamp-1">
                      {eventData.venue}
                      {eventData.venue && eventData.city && ", "}
                      {eventData.city}
                    </span>
                  </div>
                )}

                {/* Tickets Preview */}
                {eventData.tickets.length > 0 && (
                  <div className="flex items-center justify-between pt-3 border-t border-white/20">
                    <div className="flex items-center gap-1.5 text-white/80 text-sm">
                      <Ticket className="w-4 h-4" />
                      <span>
                        {eventData.tickets.length} ticket tier{eventData.tickets.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <div className="text-white font-bold">{lowestPrice === 0 ? "Free" : `From $${lowestPrice}`}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Description Preview */}
            {eventData.description && (
              <div className="p-5 bg-black/40">
                <p className="text-sm text-white/70 line-clamp-3">{eventData.description}</p>
              </div>
            )}

            {/* Get Tickets Button */}
            <div className="p-5 pt-0">
              <button className="w-full py-3 rounded-full bg-white text-black font-medium text-sm uppercase tracking-wide">
                Get Tickets
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Hint */}
      <p className="text-center text-xs text-muted-foreground mt-4">This is how your event will appear to guests</p>
    </div>
  )
}
