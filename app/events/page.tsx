import Navbar from "@/components/tix/navbar"
import EventHeader from "@/components/tix/EventHeaderHero.tsx"
import MusicDiscoverySection from "@/components/tix/music-discovery-section"
import PopularEventsGrid from "@/components/tix/popular-events-grid"
import { TixFooter } from "@/components/tix/tix-footer"

export default function EventsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <MusicDiscoverySection />
      <PopularEventsGrid />
      {/* <EventHeader /> */}
      <TixFooter />
    </main>
  )
}