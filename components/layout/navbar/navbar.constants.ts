/**
 * navbar.constants.ts
 * 
 * Centralized constants and configuration for the Navbar component.
 * Enables easy updates, testing, and future CMS integration.
 */

import {
  Home,
  Calendar,
  LayoutDashboard,
  Info,
  LucideIcon,
} from "lucide-react"

/**
 * Navigation item interface
 * @interface NavItem
 */
export interface NavItem {
  href: string
  label: string
  description: string
  icon: LucideIcon
}

/**
 * Main navigation menu items
 * Ordered by user priority: Home → Discover → Create → Learn
 * Caribbean-first positioning
 * 
 * @constant {NavItem[]}
 */
export const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "HOME",
    description: "Return to homepage",
    icon: Home,
  },
  {
    href: "/events",
    label: "DISCOVER",
    description: "Browse upcoming events",
    icon: Calendar,
  },
  {
    href: "/create-event",
    label: "HOST EVENT",
    description: "Create and manage your event",
    icon: LayoutDashboard,
  },
  {
    href: "/about",
    label: "ABOUT",
    description: "Learn more about vibekaribe",
    icon: Info,
  },
]

/**
 * Authentication routes
 * Centralized for easy management
 * 
 * @constant {Object}
 */
export const AUTH_ROUTES = {
  SIGN_IN: "/signin",
  SIGN_UP: "/signup",
  FORGOT_PASSWORD: "/forgot-password",
} as const

/**
 * Navbar styling configuration
 * Allows consistent theming and easy updates
 * 
 * @constant {Object}
 */
export const NAVBAR_CONFIG = {
  HEIGHT: "h-20", // 80px
  DESKTOP_BREAKPOINT: "md", // Tailwind md breakpoint
  Z_INDEX: "z-50", // Fixed positioning z-index
  BLUR: "backdrop-blur-md", // Glass effect blur
  ROUNDED: "rounded-lg", // Border radius
  
  // Colors (Caribbean-inspired)
  COLORS: {
    BACKGROUND: "from-amber-950/80 via-orange-950/60 to-transparent",
    BORDER: "border-orange-500/20",
    LOGO: "from-orange-300 via-red-300 to-orange-400",
    ACTIVE_BG: "from-orange-500/40 to-red-500/40",
    ACTIVE_TEXT: "text-orange-50",
    ACTIVE_BORDER: "border-orange-400/30",
    INACTIVE_BG: "bg-white/5",
    INACTIVE_TEXT: "text-gray-200",
    INACTIVE_BORDER: "border-white/10",
    HOVER_BG: "hover:bg-orange-500/20",
    HOVER_TEXT: "hover:text-orange-100",
    HOVER_BORDER: "hover:border-orange-400/30",
  },
} as const