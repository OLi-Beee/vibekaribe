import React from "react"

const partners = [
]

export function TixCta() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by the best
          </h2>
          <p className="text-lg text-gray-600">
            Venues and promoters across the Caribbean
          </p>
        </div>

        {/* Logo Wall - Horizontal Scroll */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-16">
          {partners.map((partner, index) => (
            <div key={index} className="text-center">
              <p className="text-gray-700 font-medium text-sm md:text-base">
                {partner}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button className="px-8 py-3 border-2 border-gray-900 text-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300">
            Become a Partner
          </button>
        </div>
      </div>
    </section>
  )
}