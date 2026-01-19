"use client"

import { Ticket, Users, Gift, Music } from "lucide-react"

const features = [
  {
    icon: Ticket,
    title: "Get tickets to sold out events",
  },
  {
    icon: Users,
    title: "Invite friends in a few taps",
  },
  {
    icon: Gift,
    title: "Access exclusive merchandise",
  },
  {
    icon: Music,
    title: "Request your favorite artist",
  },
]

export function WhatElse() {
  return (
    <section className="px-6 md:px-8 py-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Phone mockup space */}
          <div className="flex items-center justify-center">
            <div className="w-80 h-auto bg-gray-100 rounded-3xl p-4 shadow-2xl flex items-center justify-center min-h-[600px]">
              <div className="text-center">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-gray-600 font-semibold text-lg">Your video goes here</p>
                <p className="text-gray-500 text-sm mt-2">Add your app demo video</p>
              </div>
            </div>
          </div>

          {/* Right side - Features list */}
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-12">What else?</h2>
            <div className="space-y-8">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <div key={feature.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 pt-1">
                      <Icon className="h-6 w-6 text-gray-900" strokeWidth={2} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {feature.title}
                    </h3>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}