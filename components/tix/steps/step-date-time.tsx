"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { EventData } from "../create-event-wizard"
import { Calendar, Clock, Lightbulb, ChevronLeft, Sparkles } from "lucide-react"

interface StepDateTimeProps {
  eventData: EventData
  updateEventData: (updates: Partial<EventData>) => void
  onNext: () => void
  onPrev: () => void
}

interface SmartSuggestion {
  date: string
  day: string
  reason: string
  score: number
}

export function StepDateTime({ eventData, updateEventData, onNext, onPrev }: StepDateTimeProps) {
  const [suggestions, setSuggestions] = useState<SmartSuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    // Generate smart date suggestions based on category
    generateSmartSuggestions()
  }, [eventData.category])

  const generateSmartSuggestions = () => {
    const today = new Date()
    const suggestionsData: SmartSuggestion[] = []

    // Generate suggestions for next 4 weekends
    for (let i = 1; i <= 4; i++) {
      const nextDate = new Date(today)
      // Find next Friday
      const daysUntilFriday = (5 - today.getDay() + 7) % 7 || 7
      nextDate.setDate(today.getDate() + daysUntilFriday + (i - 1) * 7)

      const friday = new Date(nextDate)
      const saturday = new Date(nextDate)
      saturday.setDate(friday.getDate() + 1)

      const reasons = {
        Nightlife: ["Peak nightlife activity", "Highest turnout expected", "Prime party night"],
        Concert: ["Best concert attendance", "Music lovers' favorite", "High engagement night"],
        Festival: ["Festival season peak", "Outdoor weather optimal", "Maximum attendance"],
        default: ["High event activity", "Popular event day", "Strong attendance history"],
      }

      const categoryReasons = reasons[eventData.category as keyof typeof reasons] || reasons.default

      if (eventData.category === "Nightlife" || eventData.category === "Concert") {
        suggestionsData.push({
          date: saturday.toISOString().split("T")[0],
          day: "Saturday",
          reason: categoryReasons[i % categoryReasons.length],
          score: 95 - i * 5,
        })
      } else {
        suggestionsData.push({
          date: friday.toISOString().split("T")[0],
          day: "Friday",
          reason: categoryReasons[i % categoryReasons.length],
          score: 90 - i * 5,
        })
      }
    }

    setSuggestions(suggestionsData)
  }

  const formatDateDisplay = (dateString: string) => {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  }

  const applySuggestion = (suggestion: SmartSuggestion) => {
    updateEventData({ date: suggestion.date })
    setShowSuggestions(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">When's the party?</h2>
        <p className="text-muted-foreground">Choose the perfect date and time for your event</p>
      </div>

      {/* Smart Scheduling */}
      <div className="bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 rounded-xl p-4 border border-violet-500/20">
        <button
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-violet-400" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-foreground">Smart Scheduling</p>
              <p className="text-xs text-muted-foreground">
                AI-powered date suggestions for {eventData.category || "your event"}
              </p>
            </div>
          </div>
          <div className="text-xs text-violet-400 font-medium uppercase tracking-wide">
            {showSuggestions ? "Hide" : "Show"}
          </div>
        </button>

        {showSuggestions && (
          <div className="mt-4 space-y-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => applySuggestion(suggestion)}
                className="w-full flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-background transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="text-center min-w-[50px]">
                    <p className="text-xs text-muted-foreground">{suggestion.day}</p>
                    <p className="text-lg font-bold text-foreground">{new Date(suggestion.date).getDate()}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-foreground">
                      {formatDateDisplay(suggestion.date).split(",").slice(1).join(",")}
                    </p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Lightbulb className="w-3 h-3 text-yellow-500" />
                      <p className="text-xs text-muted-foreground">{suggestion.reason}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Score</div>
                    <div className="text-sm font-bold text-green-400">{suggestion.score}%</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Date Input */}
      <div>
        <Label htmlFor="date" className="text-foreground mb-2 flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Event Date
        </Label>
        <Input
          id="date"
          type="date"
          value={eventData.date}
          onChange={(e) => updateEventData({ date: e.target.value })}
          className="bg-muted border-border text-foreground h-12"
        />
        {eventData.date && <p className="text-sm text-muted-foreground mt-2">{formatDateDisplay(eventData.date)}</p>}
      </div>

      {/* Time Inputs */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="startTime" className="text-foreground mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Start Time
          </Label>
          <Input
            id="startTime"
            type="time"
            value={eventData.startTime}
            onChange={(e) => updateEventData({ startTime: e.target.value })}
            className="bg-muted border-border text-foreground h-12"
          />
        </div>
        <div>
          <Label htmlFor="endTime" className="text-foreground mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            End Time
          </Label>
          <Input
            id="endTime"
            type="time"
            value={eventData.endTime}
            onChange={(e) => updateEventData({ endTime: e.target.value })}
            className="bg-muted border-border text-foreground h-12"
          />
        </div>
      </div>

      {/* Quick Time Presets */}
      <div>
        <p className="text-sm text-muted-foreground mb-2">Quick presets</p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: "Evening (7PM - 12AM)", start: "19:00", end: "00:00" },
            { label: "Late Night (10PM - 4AM)", start: "22:00", end: "04:00" },
            { label: "Afternoon (2PM - 6PM)", start: "14:00", end: "18:00" },
            { label: "All Day (12PM - 12AM)", start: "12:00", end: "00:00" },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => updateEventData({ startTime: preset.start, endTime: preset.end })}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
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
          onClick={onNext}
          disabled={!eventData.date || !eventData.startTime}
          className="flex-1 h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-medium uppercase tracking-wide"
        >
          Continue to Location
        </Button>
      </div>
    </div>
  )
}
