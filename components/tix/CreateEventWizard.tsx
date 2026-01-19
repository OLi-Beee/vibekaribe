"use client"

import { useRef, useEffect } from "react"

const events = [
  { title: "Kaytranada", date: "Fri, 25 Apr · 18:30", venue: "Alexandra Palace", price: "£64.32" },
  { title: "Diplo Live", date: "Sat, 26 Apr · 20:00", venue: "O2 Arena", price: "£72.00" },
  { title: "Skrillex", date: "Sun, 27 Apr · 19:00", venue: "The Roundhouse", price: "£60.50" },
  { title: "Flume", date: "Mon, 28 Apr · 21:00", venue: "Brixton Academy", price: "£68.00" },
]

export function WhatElse() {
  const scrollRef = useRef<HTMLDivElement>(null)

  /* Auto-scroll */
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let raf: number
    let paused = false

    const loop = () => {
      if (!paused) {
        el.scrollLeft += 0.4
        if (el.scrollLeft >= el.scrollWidth - el.clientWidth) {
          el.scrollLeft = 0
        }
      }
      raf = requestAnimationFrame(loop)
    }

    el.addEventListener("mouseenter", () => (paused = true))
    el.addEventListener("mouseleave", () => (paused = false))

    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  /* Drag scroll */
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let isDown = false
    let startX = 0
    let scrollLeft = 0

    const onDown = (e: MouseEvent) => {
      isDown = true
      startX = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
    }

    const onMove = (e: MouseEvent) => {
      if (!isDown) return
      e.preventDefault()
      const x = e.pageX - el.offsetLeft
      el.scrollLeft = scrollLeft - (x - startX) * 1.8
    }

    const stop = () => (isDown = false)

    el.addEventListener("mousedown", onDown)
    el.addEventListener("mousemove", onMove)
    el.addEventListener("mouseup", stop)
    el.addEventListener("mouseleave", stop)

    return () => {
      el.removeEventListener("mousedown", onDown)
      el.removeEventListener("mousemove", onMove)
      el.removeEventListener("mouseup", stop)
      el.removeEventListener("mouseleave", stop)
    }
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

        {/* Phone mockup */}
        <div className="flex justify-center">
          <div className="w-[320px] rounded-[36px] bg-zinc-200 p-3 shadow-2xl">
            <div className="rounded-[30px] bg-black overflow-hidden">
              <div className="h-7 flex justify-center items-end">
                <div className="w-28 h-4 rounded-full bg-black" />
              </div>

              <div className="bg-zinc-900 p-4">
                <div
                  ref={scrollRef}
                  className="flex gap-4 overflow-hidden cursor-grab active:cursor-grabbing"
                >
                  {events.map((event, i) => (
                    <div
                      key={i}
                      className="min-w-[170px] rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-800 p-3 text-white shadow-lg"
                    >
                      <h4 className="font-semibold text-sm">{event.title}</h4>
                      <p className="text-[11px] text-zinc-300 mt-1">{event.date}</p>
                      <p className="text-[11px] text-zinc-400">{event.venue}</p>

                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-semibold">{event.price}</span>
                        <button className="text-[10px] font-bold bg-black px-3 py-1 rounded-full hover:bg-zinc-800 transition">
                          WAITLIST
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Copy */}
        <div>
          <h2 className="text-4xl font-bold text-zinc-900 mb-8">
            More than just tickets
          </h2>

          <ul className="space-y-6 text-lg">
            <li className="flex gap-4 items-start">
              <span className="text-black text-xl">+</span>
              <span className="font-medium">
                Access events even when they’re sold out
              </span>
            </li>

            <li className="flex gap-4 items-start text-zinc-500">
              <span className="text-xl">+</span>
              <span>
                Invite friends and coordinate plans in seconds
              </span>
            </li>

            <li className="flex gap-4 items-start text-zinc-500">
              <span className="text-xl">+</span>
              <span>
                Unlock exclusive merch and early drops
              </span>
            </li>

            <li className="flex gap-4 items-start text-zinc-500">
              <span className="text-xl">+</span>
              <span>
                Engage with artists beyond the stage
              </span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  )
}
