import Navbar from "@/components/tix/navbar"
// import EventHeaderHero from "@/components/events/EventHeaderHero"
import MusicDiscoverySection from "@/components/music/MusicDiscoverySection"
import { PopularEventsGrid } from "@/components/events/PopularEventsGrid"

export default function EventsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <MusicDiscoverySection />
      <PopularEventsGrid />
      {/* <EventHeaderHero /> */}
    </main>
  )
}