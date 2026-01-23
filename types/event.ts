export interface Event {
  id: string
  title: string
  image: string
  dayTime: string
  organizer: string
  venue: string
  price?: string
}
export interface TicketTier {
  id: string
  name: string
  price: number
}

export interface EventData {
  title: string
  category: string
  description: string
  date: string
  startTime: string
  endTime: string
  venue: string
  address: string
  city: string
  tickets: TicketTier[]
  theme: string
  coverImage: string
  titleFont: string
  accentColor: string
  showOnExplore: boolean
  passwordProtected: boolean
  enableActivityFeed: boolean
  activityFeedType: "social" | "updates"
}

