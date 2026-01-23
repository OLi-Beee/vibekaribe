import { TixNavbar } from "@/components/layout/navbar/TixNavbar"
import { CreateEventWizard } from "@/components/events/CreateEventWizard"

export default function CreateEventsPage() {
  return (
    <main className="bg-gray-900 min-h-screen">
      <TixNavbar /> 
      <div className="pt-20">
        <CreateEventWizard />
      </div>
    </main>
  )
}