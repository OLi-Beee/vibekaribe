/**
 * hero-video.constants.ts
 * 
 * Centralized constants for the Video Hero section component.
 * Manages all copy, video URLs, timing, and configuration.
 * 
 * Enables:
 * - Easy video URL management (can be connected to CMS/API)
 * - A/B testing of headlines
 * - Dynamic search filters
 * - Configuration-driven component
 */

/**
 * Video carousel URLs
 * Shows rotating event/atmosphere videos in background
 * Should be high-quality, landscape-oriented videos
 * Ideally featuring Caribbean events, locations, and energy
 * 
 * @constant {string[]}
 */
export const VIDEO_URLS = [
  "video1.mp4",    // Carnival/festival energy
  "video2.mp4",       // Concert/music event
  "video3.mp4",     // Festival with Caribbean sunset
] as const

/**
 * Video carousel configuration
 * Controls timing and transitions
 * 
 * @constant {Object}
 */
export const VIDEO_CONFIG = {
  // Auto-rotate interval in milliseconds
  AUTO_ROTATE_INTERVAL: 6000,
  
  // Transition duration in milliseconds
  TRANSITION_DURATION: 1500,
  
  // Overlay gradient (dark overlay for text readability)
  OVERLAY_GRADIENT: "from-black/50 via-black/20 to-black/40",
} as const

/**
 * Hero section text content
 * Main messaging for video hero banner
 * 
 * @constant {Object}
 */
export const VIDEO_HERO_CONTENT = {
  // Main headline
  HEADLINE: "Where Every Event Comes Alive",
  
  // Subheading (optional, can add if needed)
  // SUBHEADING: "From reggae nights to tech summits—find your next unforgettable moment",
  
  // Search bar placeholder
  SEARCH_PLACEHOLDER: "Search artists, venues, and events",
  
  // Filter labels
  FILTERS: {
    DATE: "All Dates",
    LOCATION: "City",
  },
  
  // Button text
  SEARCH_BUTTON: "Search",
} as const

/**
 * Date filter options
 * Controls the "All Dates" dropdown
 * 
 * @constant {Array}
 */
export const DATE_FILTERS = [
  { label: "All Dates", value: "all" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "This Year", value: "year" },
] as const

/**
 * Location/City filter options
 * Controls the "City" dropdown
 * Mix of Caribbean cities (primary) and global hubs (secondary)
 * 
 * @constant {Array}
 */
export const CITY_FILTERS = [
  // Caribbean cities first (Caribbean-first positioning)
  { label: "All Cities", value: "all" },
  { label: "Kingston, Jamaica", value: "kingston" },
  { label: "Bridgetown, Barbados", value: "bridgetown" },
  { label: "Port-of-Spain, Trinidad", value: "port-of-spain" },
  { label: "Nassau, Bahamas", value: "nassau" },
  { label: "Castries, St. Lucia", value: "castries" },
  
  // Global hubs
  { label: "Miami, Florida", value: "miami" },
  { label: "New York, USA", value: "new-york" },
  { label: "Toronto, Canada", value: "toronto" },
  { label: "London, UK", value: "london" },
] as const

/**
 * Component styling configuration
 * Centralized for consistent theming
 * 
 * @constant {Object}
 */
export const VIDEO_HERO_CONFIG = {
  SECTION_HEIGHT: "min-h-[80vh] md:min-h-[85vh]",
  CONTAINER_PADDING: "px-6 py-20 md:py-28",
} as const