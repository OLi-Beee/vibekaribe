"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import type { EventData } from "../create-event-wizard"
import { ChevronLeft, Check, Palette, Sparkles, PartyPopper } from "lucide-react"
import Image from "next/image"

interface StepThemeProps {
  eventData: EventData
  updateEventData: (updates: Partial<EventData>) => void
  onPrev: () => void
}

const THEMES = [
  {
    id: "midnight",
    name: "Midnight",
    description: "Dark & mysterious",
    gradient: "from-slate-900 via-purple-900 to-slate-900",
    accent: "bg-purple-500",
    preview: "/dark-purple-nightclub-aesthetic.jpg",
  },
  {
    id: "neon",
    name: "Neon Nights",
    description: "Electric & vibrant",
    gradient: "from-pink-600 via-purple-600 to-blue-600",
    accent: "bg-pink-500",
    preview: "/neon-lights-party-aesthetic.jpg",
  },
  {
    id: "golden",
    name: "Golden Hour",
    description: "Warm & luxurious",
    gradient: "from-amber-900 via-orange-800 to-yellow-900",
    accent: "bg-amber-500",
    preview: "/golden-luxury-event-aesthetic.jpg",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean & modern",
    gradient: "from-zinc-900 via-zinc-800 to-zinc-900",
    accent: "bg-white",
    preview: "/minimal-clean-black-white-aesthetic.jpg",
  },
  {
    id: "tropical",
    name: "Tropical",
    description: "Fresh & lively",
    gradient: "from-teal-800 via-emerald-800 to-cyan-900",
    accent: "bg-emerald-500",
    preview: "/tropical-party-beach-aesthetic.jpg",
  },
  {
    id: "retro",
    name: "Retro Wave",
    description: "80s nostalgia",
    gradient: "from-fuchsia-900 via-violet-800 to-cyan-900",
    accent: "bg-fuchsia-500",
    preview: "/retro-synthwave-80s-aesthetic.jpg",
  },
]

export function StepTheme({ eventData, updateEventData, onPrev }: StepThemeProps) {
  const [isPublishing, setIsPublishing] = useState(false)
  const [isPublished, setIsPublished] = useState(false)

  const handlePublish = async () => {
    setIsPublishing(true)
    // Simulate publishing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsPublishing(false)
    setIsPublished(true)
  }

  if (isPublished) {
    return (
      <div className="text-center py-12 space-y-6">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
          <PartyPopper className="w-10 h-10 text-green-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Your event is live!</h2>
          <p className="text-muted-foreground">{eventData.title} is now published and ready for guests</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button
            variant="outline"
            className="rounded-full border-border text-foreground hover:bg-muted bg-transparent"
          >
            View Event Page
          </Button>
          <Button className="rounded-full bg-foreground text-background hover:bg-foreground/90">Share Event</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose your vibe</h2>
        <p className="text-muted-foreground">Select a theme that matches your event's energy</p>
      </div>

      {/* Theme Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {THEMES.map((theme) => (
          <button
            key={theme.id}
            onClick={() => updateEventData({ theme: theme.id })}
            className={`relative overflow-hidden rounded-xl border-2 transition-all ${
              eventData.theme === theme.id
                ? "border-foreground ring-2 ring-foreground ring-offset-2 ring-offset-background"
                : "border-border hover:border-muted-foreground"
            }`}
          >
            {/* Theme Preview */}
            <div className={`aspect-[4/3] bg-gradient-to-br ${theme.gradient} relative`}>
              <Image
                src={theme.preview || "/placeholder.svg"}
                alt={theme.name}
                fill
                className="object-cover opacity-60"
              />
              {/* Checkmark */}
              {eventData.theme === theme.id && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-foreground flex items-center justify-center">
                  <Check className="w-4 h-4 text-background" />
                </div>
              )}
            </div>
            {/* Theme Info */}
            <div className="p-3 bg-card">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-3 h-3 rounded-full ${theme.accent}`} />
                <span className="text-sm font-medium text-foreground">{theme.name}</span>
              </div>
              <p className="text-xs text-muted-foreground">{theme.description}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Custom Theme Hint */}
      <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border">
        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Palette className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">Want custom colors?</p>
          <p className="text-xs text-muted-foreground">Upgrade to Pro to create fully custom event themes</p>
        </div>
        <Button variant="ghost" size="sm" className="text-xs">
          Learn more
        </Button>
      </div>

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
          onClick={handlePublish}
          disabled={isPublishing}
          className="flex-1 h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-medium uppercase tracking-wide"
        >
          {isPublishing ? (
            <>
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              Publishing...
            </>
          ) : (
            "Publish Event"
          )}
        </Button>
      </div>
    </div>
  )
}
