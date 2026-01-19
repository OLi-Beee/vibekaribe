import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CalendarDays, MapPin } from "lucide-react"

interface TixEventCardProps {
  title: string
  date: string
  location: string
  price: string
  imageQuery: string
}

export function TixEventCard({ title, date, location, price, imageQuery }: TixEventCardProps) {
  return (
    <Card className="group overflow-hidden border-border bg-card transition-all duration-300 hover:shadow-lg hover:shadow-muted/50">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={`/.jpg?height=300&width=400&query=${encodeURIComponent(imageQuery)}`}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-5">
        <h3 className="text-lg font-semibold text-card-foreground line-clamp-1">{title}</h3>

        <div className="mt-3 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{location}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-card-foreground">{price}</span>
          <Button size="sm" variant="secondary" className="font-medium">
            View Event
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
