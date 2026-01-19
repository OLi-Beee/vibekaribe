"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { EventData, TicketTier } from "../create-event-wizard"
import { ChevronLeft, Plus, Trash2, Ticket, DollarSign } from "lucide-react"

interface StepTicketsProps {
  eventData: EventData
  updateEventData: (updates: Partial<EventData>) => void
  onNext: () => void
  onPrev: () => void
}

export function StepTickets({ eventData, updateEventData, onNext, onPrev }: StepTicketsProps) {
  const [newTier, setNewTier] = useState<Omit<TicketTier, "id">>({
    name: "",
    price: 0,
    quantity: 100,
    description: "",
  })

  const addTicketTier = () => {
    if (!newTier.name) return

    const tier: TicketTier = {
      ...newTier,
      id: Date.now().toString(),
    }

    updateEventData({ tickets: [...eventData.tickets, tier] })
    setNewTier({ name: "", price: 0, quantity: 100, description: "" })
  }

  const removeTicketTier = (id: string) => {
    updateEventData({
      tickets: eventData.tickets.filter((t) => t.id !== id),
    })
  }

  const quickAddTier = (name: string, price: number, description: string) => {
    const tier: TicketTier = {
      id: Date.now().toString(),
      name,
      price,
      quantity: 100,
      description,
    }
    updateEventData({ tickets: [...eventData.tickets, tier] })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Set up your tickets</h2>
        <p className="text-muted-foreground">Create ticket tiers to match your event's experience</p>
      </div>

      {/* Quick Add Templates */}
      {eventData.tickets.length === 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Quick add templates</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "General Admission", price: 25, description: "Standard entry" },
              { name: "VIP", price: 75, description: "Priority access + perks" },
              { name: "Early Bird", price: 15, description: "Limited time offer" },
              { name: "Free", price: 0, description: "Open to all" },
            ].map((template) => (
              <button
                key={template.name}
                onClick={() => quickAddTier(template.name, template.price, template.description)}
                className="p-4 rounded-xl border border-border bg-muted/50 hover:bg-muted text-left transition-colors group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{template.name}</span>
                  <span className="text-sm font-bold text-foreground">
                    {template.price === 0 ? "Free" : `$${template.price}`}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{template.description}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Existing Ticket Tiers */}
      {eventData.tickets.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Your ticket tiers</p>
          {eventData.tickets.map((tier) => (
            <div
              key={tier.id}
              className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Ticket className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{tier.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {tier.quantity} available • {tier.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-bold text-foreground">
                  {tier.price === 0 ? "Free" : `$${tier.price}`}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeTicketTier(tier.id)}
                  className="text-muted-foreground hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Custom Tier */}
      <div className="border border-border rounded-xl p-4 space-y-4">
        <p className="text-sm font-medium text-foreground flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add custom tier
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="tierName" className="text-muted-foreground text-xs mb-1 block">
              Tier Name
            </Label>
            <Input
              id="tierName"
              placeholder="e.g., VIP Table"
              value={newTier.name}
              onChange={(e) => setNewTier({ ...newTier, name: e.target.value })}
              className="bg-muted border-border text-foreground h-10"
            />
          </div>
          <div>
            <Label htmlFor="tierPrice" className="text-muted-foreground text-xs mb-1 block">
              Price
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="tierPrice"
                type="number"
                min="0"
                placeholder="0"
                value={newTier.price || ""}
                onChange={(e) => setNewTier({ ...newTier, price: Number(e.target.value) })}
                className="bg-muted border-border text-foreground h-10 pl-9"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="tierQuantity" className="text-muted-foreground text-xs mb-1 block">
              Quantity
            </Label>
            <Input
              id="tierQuantity"
              type="number"
              min="1"
              value={newTier.quantity}
              onChange={(e) => setNewTier({ ...newTier, quantity: Number(e.target.value) })}
              className="bg-muted border-border text-foreground h-10"
            />
          </div>
          <div>
            <Label htmlFor="tierDesc" className="text-muted-foreground text-xs mb-1 block">
              Description
            </Label>
            <Input
              id="tierDesc"
              placeholder="What's included?"
              value={newTier.description}
              onChange={(e) => setNewTier({ ...newTier, description: e.target.value })}
              className="bg-muted border-border text-foreground h-10"
            />
          </div>
        </div>

        <Button
          onClick={addTicketTier}
          disabled={!newTier.name}
          variant="outline"
          className="w-full h-10 rounded-full border-border text-foreground hover:bg-muted bg-transparent"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Tier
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
          onClick={onNext}
          disabled={eventData.tickets.length === 0}
          className="flex-1 h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-medium uppercase tracking-wide"
        >
          Continue to Theme
        </Button>
      </div>
    </div>
  )
}
