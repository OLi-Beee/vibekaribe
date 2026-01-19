"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { EventData } from "../create-event-wizard"
import { MapPin, ChevronLeft, Search, Building2 } from "lucide-react"

interface StepLocationProps {
  eventData: EventData
  updateEventData: (updates: Partial<EventData>) => void
  onNext: () => void
  onPrev: () => void
}

const POPULAR_VENUES = [
  { name: "The Grand Ballroom", address: "123 Main St", city: "New York" },
  { name: "Warehouse 42", address: "42 Industrial Blvd", city: "Brooklyn" },
  { name: "Skyline Rooftop", address: "500 5th Avenue", city: "Manhattan" },
  { name: "The Underground", address: "99 Downtown Ave", city: "Brooklyn" },
]

export function StepLocation({ eventData, updateEventData, onNext, onPrev }: StepLocationProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showVenues, setShowVenues] = useState(false)

  const filteredVenues = POPULAR_VENUES.filter(
    (venue) =>
      venue.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venue.city.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const selectVenue = (venue: (typeof POPULAR_VENUES)[0]) => {
    updateEventData({
      venue: venue.name,
      address: venue.address,
      city: venue.city,
    })
    setShowVenues(false)
    setSearchQuery("")
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Where's it happening?</h2>
        <p className="text-muted-foreground">Help your guests find their way to the action</p>
      </div>

      {/* Venue Search */}
      <div className="relative">
        <Label className="text-foreground mb-2 flex items-center gap-2">
          <Search className="w-4 h-4" />
          Search Venues
        </Label>
        <Input
          placeholder="Search for a venue..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            setShowVenues(true)
          }}
          onFocus={() => setShowVenues(true)}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12"
        />

        {/* Venue Dropdown */}
        {showVenues && searchQuery && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-xl overflow-hidden z-10 shadow-lg">
            {filteredVenues.length > 0 ? (
              filteredVenues.map((venue, index) => (
                <button
                  key={index}
                  onClick={() => selectVenue(venue)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-muted transition-colors text-left"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{venue.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {venue.address}, {venue.city}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-muted-foreground text-sm">
                No venues found. Add a custom location below.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Or Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground uppercase tracking-wide">or enter manually</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      {/* Manual Entry */}
      <div>
        <Label htmlFor="venue" className="text-foreground mb-2 flex items-center gap-2">
          <Building2 className="w-4 h-4" />
          Venue Name
        </Label>
        <Input
          id="venue"
          placeholder="e.g., The Grand Ballroom"
          value={eventData.venue}
          onChange={(e) => updateEventData({ venue: e.target.value })}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12"
        />
      </div>

      <div>
        <Label htmlFor="address" className="text-foreground mb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Street Address
        </Label>
        <Input
          id="address"
          placeholder="123 Main Street"
          value={eventData.address}
          onChange={(e) => updateEventData({ address: e.target.value })}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12"
        />
      </div>

      <div>
        <Label htmlFor="city" className="text-foreground mb-2 block">
          City
        </Label>
        <Input
          id="city"
          placeholder="New York"
          value={eventData.city}
          onChange={(e) => updateEventData({ city: e.target.value })}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12"
        />
      </div>

      {/* Map Preview Placeholder */}
      {eventData.venue && eventData.city && (
        <div className="rounded-xl overflow-hidden border border-border aspect-video bg-muted flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">{eventData.venue}</p>
            <p className="text-xs text-muted-foreground">
              {eventData.address && `${eventData.address}, `}
              {eventData.city}
            </p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="pt-4 flex gap-3">
        <Button
          variant="outline"
          onClick={onPrev}
          className="flex-1 h-12 rounded-full border-border text-foreground hover:bg-muted bg-transparent"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!eventData.venue || !eventData.city}
          className="flex-1 h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-medium uppercase tracking-wide"
        >
          Continue to Tickets
        </Button>
      </div>
    </div>
  )
}
