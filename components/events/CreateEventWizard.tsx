"use client"

import { useMemo, useState } from "react"
import type { EventData, TicketTier } from "@/types/event"
import {
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Plus,
  Edit2,
  Eye,
  EyeOff,
  Info,
  Settings,
  Users,
  Music,
  Image as ImageIcon,
  AlertCircle,
} from "lucide-react"

import type { LucideIcon } from "lucide-react"

type SettingSectionProps = {
  icon: LucideIcon
  label: string
  infoText?: string
  children: React.ReactNode
}

const SettingSection = ({ icon: Icon, label, children, infoText }: SettingSectionProps) => (
  <div className="space-y-3">
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-muted-foreground" />
      <div>
        <h3 className="text-base font-medium text-foreground">{label}</h3>
        {infoText && <p className="text-xs text-muted-foreground mt-0.5">{infoText}</p>}
      </div>
    </div>
    <div className="ml-8 space-y-3">{children}</div>
  </div>
)

type ToggleSwitchProps = {
  enabled: boolean
  onChange: (next: boolean) => void
}

const ToggleSwitch = ({ enabled, onChange }: ToggleSwitchProps) => (
  <button
    type="button"
    onClick={() => onChange(!enabled)}
    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
      enabled ? "bg-primary" : "bg-muted"
    }`}
    aria-pressed={enabled}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
        enabled ? "translate-x-6" : "translate-x-1"
      }`}
    />
  </button>
)

type RadioButtonProps = {
  label: string
  description: string
  selected: boolean
  onChange: () => void
}

const RadioButton = ({ label, description, selected, onChange }: RadioButtonProps) => (
  <button
    type="button"
    onClick={onChange}
    className={`w-full text-left p-4 rounded-lg border transition-colors ${
      selected ? "border-primary bg-primary/5" : "border-border bg-muted/30 hover:border-border/80"
    }`}
  >
    <div className="flex items-start gap-3">
      <div
        className={`mt-1 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-colors ${
          selected ? "border-primary bg-primary" : "border-muted-foreground"
        }`}
      >
        {selected && <div className="h-2 w-2 bg-white rounded-full" />}
      </div>
      <div>
        <p className="font-medium text-foreground text-sm">{label}</p>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </div>
    </div>
  </button>
)

export function CreateEventWizard() {
  const [eventData, setEventData] = useState<EventData>({
    title: "My Event Name",
    category: "music",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    venue: "",
    address: "",
    city: "",
    tickets: [{ id: "1", name: "Default Ticket", price: 10.0 }],
    theme: "midnight",
    coverImage: "/concert-event-nightlife.jpg",
    titleFont: "default",
    accentColor: "#aa5837",
    showOnExplore: true,
    passwordProtected: false,
    enableActivityFeed: true,
    activityFeedType: "social",
  })

  const updateEventData = (updates: Partial<EventData>) => {
    setEventData((prev) => ({ ...prev, ...updates }))
  }

  const addTicket = () => {
    const newTicket: TicketTier = {
      id: crypto.randomUUID(),
      name: "New Ticket",
      price: 0,
    }

    setEventData((prev) => ({
      ...prev,
      tickets: [...prev.tickets, newTicket],
    }))
  }

  const lowestTicketPrice = useMemo(() => {
    if (!eventData.tickets.length) return null
    return Math.min(...eventData.tickets.map((t) => t.price))
  }, [eventData.tickets])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Let's create something amazing
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  {eventData.title}
                </h2>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80"
                >
                  <Ticket className="h-4 w-4" />
                  Sell Tickets
                </button>

                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground ml-4"
                >
                  RSVP
                </button>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors text-foreground"
                >
                  <Plus className="h-4 w-4" />
                  Short Summary
                </button>

                {/* Dates */}
                <SettingSection icon={Calendar} label="Dates">
                  <div className="flex items-center gap-4">
                    <label className="text-sm text-foreground w-12">Start</label>
                    <input
                      type="text"
                      placeholder="GMT -5"
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground placeholder:text-muted-foreground w-20"
                    />
                    <input
                      type="date"
                      value={eventData.date}
                      onChange={(e) => updateEventData({ date: e.target.value })}
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground flex-1"
                    />
                    <input
                      type="time"
                      value={eventData.startTime}
                      onChange={(e) => updateEventData({ startTime: e.target.value })}
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground w-20"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="text-sm text-foreground w-12">End</label>
                    <input
                      type="text"
                      placeholder="GMT -5"
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground placeholder:text-muted-foreground w-20"
                    />
                    <input
                      type="date"
                      value={eventData.date}
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground flex-1"
                      readOnly
                    />
                    <input
                      type="time"
                      value={eventData.endTime}
                      onChange={(e) => updateEventData({ endTime: e.target.value })}
                      className="px-3 py-2 bg-muted/30 border border-border rounded text-sm text-foreground w-20"
                    />
                    <button type="button" className="p-2 hover:bg-muted rounded">
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                </SettingSection>

                {/* Recurring */}
                <div className="flex items-center justify-between px-4 py-3 rounded-lg border border-border bg-muted/30">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-foreground">
                      Recurring Series
                    </span>
                  </div>
                  <button
                    type="button"
                    className="text-xs text-foreground bg-muted px-3 py-1.5 rounded"
                  >
                    No
                  </button>
                </div>

                {/* Details */}
                <SettingSection icon={Info} label="Event Details">
                  <button
                    type="button"
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors text-foreground text-left"
                  >
                    <Plus className="h-4 w-4" />
                    Add Description
                  </button>

                  <button
                    type="button"
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors text-foreground text-left"
                  >
                    <MapPin className="h-4 w-4" />
                    Location
                  </button>

                  <button
                    type="button"
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors text-foreground text-left"
                  >
                    <Music className="h-4 w-4" />
                    Venue Name
                  </button>
                </SettingSection>
              </div>
            </div>

            {/* Tickets Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Ticket className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-medium text-foreground">Tickets</h3>
                </div>
                <button type="button" className="text-xs text-primary hover:text-primary/80">
                  Join a Kickoff Session →
                </button>
              </div>

              <div className="space-y-3">
                {eventData.tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="flex items-center justify-between px-4 py-3 rounded-lg bg-muted/30 border border-border"
                  >
                    <div>
                      <p className="font-medium text-foreground">{ticket.name}</p>
                      <p className="text-sm text-muted-foreground">${ticket.price.toFixed(2)}</p>
                    </div>
                    <button type="button" className="p-2 hover:bg-muted rounded">
                      <Edit2 className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addTicket}
                className="w-full flex items-center justify-center gap-2 py-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>

            {/* Guestlist Card */}
            <div className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-medium text-foreground">Guestlist</h3>
                  <button type="button" className="p-1 hover:bg-muted rounded">
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
                <button type="button" className="p-2 hover:bg-muted rounded">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  David and 11 others going
                </p>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                    <div
                      key={i}
                      className="h-10 w-10 rounded-full bg-linear-to-br from-primary to-primary/50 border-2 border-background flex items-center justify-center text-xs font-medium text-white"
                    >
                      {i}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Event Features */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-muted-foreground" />
                  <h3 className="font-medium text-foreground">Event Features</h3>
                  <button type="button" className="p-1 hover:bg-muted rounded">
                    <Info className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>
                <button type="button" className="p-2 hover:bg-muted rounded">
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">YouTube Video</span>
                <button type="button" className="p-2 hover:bg-muted rounded">
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Image Gallery</span>
                <button type="button" className="p-2 hover:bg-muted rounded">
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Page Settings */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-6">
              <div className="flex items-center gap-3">
                <Settings className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-medium text-foreground">Page Settings</h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Show on Explore</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Make your event visible to everyone
                    </p>
                  </div>
                  <ToggleSwitch
                    enabled={eventData.showOnExplore}
                    onChange={(value) => updateEventData({ showOnExplore: value })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Password Protected Event
                    </p>
                  </div>
                  <ToggleSwitch
                    enabled={eventData.passwordProtected}
                    onChange={(value) => updateEventData({ passwordProtected: value })}
                  />
                </div>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Music className="h-5 w-5 text-muted-foreground" />
                <div>
                  <h3 className="font-medium text-foreground">Enable Event Activity</h3>
                  <span className="inline-block ml-2 px-2 py-0.5 bg-primary/20 text-primary text-xs rounded font-medium">
                    NEW
                  </span>
                </div>

                {/* ✅ FIX: no button wrapping ToggleSwitch */}
                <div className="ml-auto">
                  <ToggleSwitch
                    enabled={eventData.enableActivityFeed}
                    onChange={(value) => updateEventData({ enableActivityFeed: value })}
                  />
                </div>
              </div>

              {eventData.enableActivityFeed && (
                <div className="space-y-3">
                  <RadioButton
                    label="Social feed"
                    description="Organizers and attendees can post, reply, and react in the activity feed."
                    selected={eventData.activityFeedType === "social"}
                    onChange={() => updateEventData({ activityFeedType: "social" })}
                  />
                  <RadioButton
                    label="Updates only"
                    description="Only organizers can post updates. Attendees can't comment or react."
                    selected={eventData.activityFeedType === "updates"}
                    onChange={() => updateEventData({ activityFeedType: "updates" })}
                  />
                </div>
              )}
            </div>
        </div>

          {/* Right Column */}
          <div className="lg:col-span-1">
            <div className="rounded-xl border border-border bg-card overflow-hidden sticky top-24">
              <div className="relative h-56 bg-linear-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('/concert-event-nightlife.jpg')] bg-cover bg-center opacity-40" />
                <div className="relative text-center">
                  <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Event image</p>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <button
                  type="button"
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors text-sm"
                >
                  <Music className="h-4 w-4" />
                  Add song from Spotify
                </button>

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">
                      Title Font
                    </label>
                    <button
                      type="button"
                      className="w-full mt-2 px-4 py-2 rounded-lg bg-muted/30 border border-border text-sm text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between"
                    >
                      Default
                      <span className="text-xs text-muted-foreground">▼</span>
                    </button>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground">
                      Accent Color
                    </label>
                    <button
                      type="button"
                      className="w-full mt-2 px-4 py-2 rounded-lg bg-muted/30 border border-border text-sm text-foreground hover:bg-muted/50 transition-colors flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="h-4 w-4 rounded"
                          style={{ backgroundColor: eventData.accentColor }}
                        />
                        {eventData.accentColor}
                      </div>
                      <span className="text-xs text-muted-foreground">▼</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full px-4 py-3 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors"
                >
                  Create Event
                </button>

                {/* ✅ Optional: Dev-only debug value (remove later) */}
                {lowestTicketPrice !== null && (
                  <p className="text-xs text-muted-foreground text-center">
                    Lowest ticket: ${lowestTicketPrice.toFixed(2)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
