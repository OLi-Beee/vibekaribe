import { TixNavbar } from "@/components/tix/tix-navbar"
import { CreateEventWizard } from "@/components/tix/CreateEventWizard"
import { TixFooter } from "@/components/tix/tix-footer"

export default function CreateEventsPage() {
  return (
    <main className="bg-gray-900 min-h-screen">
      <TixNavbar /> 
      <div className="pt-20">
        <CreateEventWizard />
      </div>
      <TixFooter />
    </main>
  )
}