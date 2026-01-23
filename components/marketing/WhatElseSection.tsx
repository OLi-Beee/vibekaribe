"use client"

import { useState } from "react"
import { Ticket, Users, Gift, Music } from "lucide-react"
import type { LucideIcon } from "lucide-react"

/**
 * Feature definition
 * Each feature controls:
 * - Icon
 * - Text
 * - Phone mockup content
 */
type Feature = {
  icon: LucideIcon
  title: string
  mockupLabel: string
}

/**
 * Static feature list
 * (Later this can come from a CMS without changing component logic)
 */
const FEATURES: Feature[] = [
  {
    icon: Ticket,
    title: "Get tickets to sold-out events",
    mockupLabel: "Join waitlists & access resale",
  },
  {
    icon: Users,
    title: "Invite friends in just a few taps",
    mockupLabel: "Plan together instantly",
  },
  {
    icon: Gift,
    title: "Access exclusive merchandise",
    mockupLabel: "Limited drops from artists",
  },
  {
    icon: Music,
    title: "Request songs from your favorite artists",
    mockupLabel: "Tell us what you want to hear",
  },
]

/**
 * Main marketing section
 * Mirrors interaction style used by DICE:
 * - Hover feature → phone reacts
 * - Active feature is emphasized
 * - Inactive features are muted
 */
export function WhatElseSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section
      aria-labelledby="what-else-heading"
      className="bg-white px-6 py-24 md:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          
          {/* Phone mockup reacts to hovered feature */}
          <PhoneMockup activeFeature={FEATURES[activeIndex]} />

          {/* Feature list */}
          <div>
            <h2
              id="what-else-heading"
              className="mb-12 text-5xl font-bold tracking-tight text-gray-900"
            >
              What else?
            </h2>

            <ul className="space-y-8">
              {FEATURES.map((feature, index) => (
                <FeatureItem
                  key={feature.title}
                  feature={feature}
                  isActive={index === activeIndex}
                  onHover={() => setActiveIndex(index)}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Individual feature row
 * Controlled by parent hover state
 */
type FeatureItemProps = {
  feature: Feature
  isActive: boolean
  onHover: () => void
}

function FeatureItem({ feature, isActive, onHover }: FeatureItemProps) {
  const Icon = feature.icon

  return (
    <li
      onMouseEnter={onHover}
      className="flex cursor-pointer items-start gap-4 transition-colors"
    >
      {/* Icon */}
      <span
        className={`pt-1 transition-colors ${
          isActive ? "text-black" : "text-gray-300"
        }`}
      >
        <Icon className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
      </span>

      {/* Text */}
      <span
        className={`text-2xl font-semibold transition-colors ${
          isActive ? "text-black" : "text-gray-300"
        }`}
      >
        {feature.title}
      </span>
    </li>
  )
}

/**
 * Phone mockup
 * Content changes based on active feature
 *
 * Later upgrades:
 * - Replace text with <Image />
 * - Add video playback
 * - Add Framer Motion crossfade
 */
type PhoneMockupProps = {
  activeFeature: Feature
}

function PhoneMockup({ activeFeature }: PhoneMockupProps) {
  return (
    <div className="flex items-center justify-center">
      <div className="relative min-h-150 w-80 rounded-3xl bg-black p-4 shadow-2xl">
        <div className="flex h-full flex-col items-center justify-center text-center text-white transition-all duration-300">
          
          {/* Placeholder phone content */}
          <span className="text-6xl" aria-hidden="true">
            📱
          </span>

          <p className="mt-6 text-lg font-semibold">
            {activeFeature.mockupLabel}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Preview updates on hover
          </p>
        </div>
      </div>
    </div>
  )
}
