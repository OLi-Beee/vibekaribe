"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import type { EventData } from "../create-event-wizard"
import { Sparkles, Upload, Loader2 } from "lucide-react"

interface StepBasicInfoProps {
  eventData: EventData
  updateEventData: (updates: Partial<EventData>) => void
  onNext: () => void
}

const CATEGORIES = [
  "Nightlife",
  "Concert",
  "Festival",
  "Art & Culture",
  "Sports",
  "Food & Drink",
  "Networking",
  "Workshop",
  "Other",
]

export function StepBasicInfo({ eventData, updateEventData, onNext }: StepBasicInfoProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const generateDescription = async () => {
    if (!eventData.title || !eventData.category) return

    setIsGenerating(true)
    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const descriptions: Record<string, string> = {
      Nightlife: `Get ready for an unforgettable night at ${eventData.title || "our exclusive event"}! Join us for an evening of incredible music, premium vibes, and a crowd that knows how to have a good time. Dress to impress and prepare to dance until dawn.`,
      Concert: `Experience the magic of live music at ${eventData.title || "this incredible concert"}! Feel the energy of the crowd, the pulse of the bass, and create memories that will last a lifetime. This is more than a show—it's a moment you'll never forget.`,
      Festival: `${eventData.title || "This festival"} brings together the best in music, art, and culture for an immersive experience like no other. Multiple stages, world-class performers, and a community of like-minded souls await you.`,
      "Art & Culture": `Immerse yourself in creativity at ${eventData.title || "this cultural event"}. Discover thought-provoking works, connect with artists, and be part of a celebration of human expression and innovation.`,
      Sports: `Game on! ${eventData.title || "This sporting event"} promises thrilling competition, unforgettable moments, and the electric atmosphere only live sports can deliver. Be there when history is made.`,
      "Food & Drink": `Tantalize your taste buds at ${eventData.title || "this culinary experience"}. Sample exquisite flavors, discover new favorites, and indulge in a feast for all the senses.`,
      Networking: `Expand your horizons at ${eventData.title || "this networking event"}. Connect with industry leaders, discover new opportunities, and build relationships that could change your career.`,
      Workshop: `Level up your skills at ${eventData.title || "this workshop"}. Learn from experts, get hands-on experience, and walk away with knowledge you can apply immediately.`,
      Other: `Join us for ${eventData.title || "an exciting event"} you won't want to miss! This is your chance to be part of something special and create memories that last.`,
    }

    const description = descriptions[eventData.category] || descriptions["Other"]
    updateEventData({ description })
    setIsGenerating(false)
  }

  const handleImageUpload = () => {
    // Simulate image upload - in production this would open file picker
    const images = [
      "/nightclub-party-neon.jpg",
      "/concert-crowd-stage-lights.jpg",
      "/festival-outdoor-music.jpg",
      "/art-gallery-exhibition.jpg",
    ]
    const randomImage = images[Math.floor(Math.random() * images.length)]
    updateEventData({ coverImage: randomImage })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Let's create something amazing</h2>
        <p className="text-muted-foreground">Start with the basics. What's your event all about?</p>
      </div>

      {/* Cover Image Upload */}
      <div>
        <Label className="text-foreground mb-2 block">Cover Image</Label>
        <button
          onClick={handleImageUpload}
          className="w-full aspect-video rounded-xl border-2 border-dashed border-border bg-muted/50 hover:bg-muted hover:border-muted-foreground/50 transition-colors flex flex-col items-center justify-center gap-3 group"
        >
          <div className="w-12 h-12 rounded-full bg-muted-foreground/20 flex items-center justify-center group-hover:bg-muted-foreground/30 transition-colors">
            <Upload className="w-6 h-6 text-muted-foreground" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">Click to upload cover image</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB • Recommended: 1200x630</p>
          </div>
        </button>
      </div>

      {/* Event Title */}
      <div>
        <Label htmlFor="title" className="text-foreground mb-2 block">
          Event Title
        </Label>
        <Input
          id="title"
          placeholder="Give your event a catchy name"
          value={eventData.title}
          onChange={(e) => updateEventData({ title: e.target.value })}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground h-12 text-lg"
        />
      </div>

      {/* Category */}
      <div>
        <Label className="text-foreground mb-3 block">Category</Label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => updateEventData({ category })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                eventData.category === category
                  ? "bg-foreground text-background"
                  : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Description with AI Assist */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="description" className="text-foreground">
            Description
          </Label>
          <Button
            variant="ghost"
            size="sm"
            onClick={generateDescription}
            disabled={isGenerating || !eventData.title || !eventData.category}
            className="text-xs text-muted-foreground hover:text-foreground gap-1.5"
          >
            {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
            {isGenerating ? "Generating..." : "AI Assist"}
          </Button>
        </div>
        <Textarea
          id="description"
          placeholder="Tell people what makes your event special..."
          value={eventData.description}
          onChange={(e) => updateEventData({ description: e.target.value })}
          className="bg-muted border-border text-foreground placeholder:text-muted-foreground min-h-[140px] resize-none"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Tip: Add a title and category, then click AI Assist for a head start
        </p>
      </div>

      {/* Next Button */}
      <div className="pt-4">
        <Button
          onClick={onNext}
          disabled={!eventData.title || !eventData.category}
          className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-medium uppercase tracking-wide"
        >
          Continue to Date & Time
        </Button>
      </div>
    </div>
  )
}
