"use client"

import { partners } from "@/data/partners"
import { PartnerCard } from "./PartnerCard"
import { useHorizontalScroll } from "./useHorizontalScroll"

export function TixCta() {
  const { scrollRef, onMouseDown, onMouseMove, onMouseUp, onMouseLeave } =
    useHorizontalScroll()

  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by the best
          </h2>
          <p className="text-lg text-gray-600">
            Venues and promoters across the Caribbean and the diaspora
          </p>
        </div>

        {/* Logo Wall - Horizontal Scroll */}
        {/* <div
          ref={scrollRef}
          className="flex gap-8 md:gap-12 overflow-x-auto cursor-grab scrollbar-none"
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseLeave}
        >
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div> */}

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400">
            Become a Partner
          </button>
        </div>
      </div>
    </section>
  )
}
