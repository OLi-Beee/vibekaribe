import { TixNavbar } from "@/components/tix/tix-navbar"
import { TixHero } from "@/components/tix/tix-hero"
import { TixFeaturedEvents } from "@/components/tix/tix-featured-events"
import { TixCta } from "@/components/tix/tix-cta"
import { TixFooter } from "@/components/tix/tix-footer"
import { WhatElse } from "@/components/tix/what-else"
import { TixWhyIslandTix } from "@/components/tix/tixwhy.is.landTix"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <TixNavbar />
      <TixHero />
      <TixFeaturedEvents />
      <TixWhyIslandTix />
      <WhatElse />
      <TixCta />
      <TixFooter />
    </main>
  )
}
