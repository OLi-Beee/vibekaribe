// import { TixHero } from "@/components/tix/tix-hero"
import { TixFeaturedEvents } from "@/components/events/TixFeaturedEvents"
import { TixCta } from "@/components/partners/TixCta"
import { WhatElseSection } from "@/components/marketing/WhatElseSection"
import { BenefitsSection } from "@/components/sections/benefits/BenefitsSection"
import { HeroVideoSection } from "@/components/sections/hero-video"


export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <HeroVideoSection /> 
      {/* <TixHero /> */}
      <TixFeaturedEvents />
      <BenefitsSection />
      <WhatElseSection />
      <TixCta />
    </main>
  )
}
