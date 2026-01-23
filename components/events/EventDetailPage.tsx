"use client"

import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, MapPin, Users, Share2 } from "lucide-react"
import { events } from "@/data/events"
import type { Event } from "@/data/events"

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [event, setEvent] = useState<Event | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Get the slug from params
    const slug = params.slug

    if (!slug) {
      setError("Invalid event")
      setIsLoading(false)
      return
    }

    // Find event by slug
    const foundEvent = events.find((e) => e.slug === slug)

    if (foundEvent) {
      setEvent(foundEvent)
      setError(null)
    } else {
      setError("Event not found")
    }

    setIsLoading(false)
  }, [params.slug])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-400" />
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
        <h1 className="text-3xl font-bold">{error || "Event not found"}</h1>
        <Link
          href="/"
          className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-lg hover:opacity-90 transition"
        >
          Back to Events
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-800 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-400">
              <span className="text-lg font-bold text-black">TIX</span>
            </div>
          </Link>
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      </header>

      {/* Hero Image */}
      <div className="relative w-full h-96 overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title & Meta */}
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                {event.category}
              </span>

              <h1 className="text-5xl font-bold mb-4">{event.title}</h1>

              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-yellow-400 shrink-0" />
                  <span>{event.dayTime}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-yellow-400 shrink-0" />
                  <span>{event.venue} • {event.location}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-4">About This Event</h2>
              <p className="text-gray-300 leading-relaxed text-lg">
                {event.description}
              </p>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-2 gap-6 p-6 bg-gray-900/50 border border-gray-800 rounded-2xl">
              <div>
                <p className="text-gray-400 text-sm mb-2">Age Requirement</p>
                <p className="text-lg font-semibold">{event.ageReq}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-2">Attendees</p>
                <p className="text-lg font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {event.attendees.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Ticket Card */}
            <div className="bg-linear-to-br from-yellow-500/10 to-yellow-600/5 border border-yellow-400/30 rounded-2xl p-8 mb-6 sticky top-24">
              <p className="text-gray-400 text-sm mb-2">Starting From</p>
              <p className="text-4xl font-bold mb-6">{event.price}</p>

              <button
                type="button"
                className="w-full bg-yellow-400 text-black font-bold py-4 rounded-xl hover:opacity-90 transition transform hover:scale-105 active:scale-95 text-lg"
              >
                Get Tickets
              </button>

              <button
                type="button"
                className="w-full mt-3 border border-gray-600 text-white font-medium py-3 rounded-xl hover:bg-gray-800 transition flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {/* Organizer Card */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6">
              <p className="text-gray-400 text-sm mb-4">
                Organized by <span className="text-white font-semibold">{event.organizer}</span>
              </p>

              <p className="text-gray-300 text-sm mb-6">
                {event.organizerDesc}
              </p>

              <div className="flex gap-4 text-sm text-gray-400 mb-6 pb-6 border-b border-gray-800">
                <span>
                  <span className="text-white font-bold">{event.eventCount}</span> events
                </span>
                <span>
                  <span className="text-white font-bold">{event.attendees.toLocaleString()}</span> attendees
                </span>
              </div>

              <button
                type="button"
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-500 transition"
              >
                Follow Organizer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}