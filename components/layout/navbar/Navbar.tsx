/**
 * Navbar.tsx
 * 
 * Main navigation component for vibekaribe platform.
 * Features Caribbean-first design with global appeal.
 * 
 * Improvements over original:
 * - Caribbean color scheme (orange/amber gradient)
 * - Better label naming (DISCOVER, HOST EVENT, ABOUT)
 * - Extracted constants for maintainability
 * - Enhanced accessibility (ARIA labels, semantic HTML)
 * - Mobile menu auto-closes on navigation
 * - Type-safe with TypeScript
 * - Full JSDoc documentation
 */

"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { NAV_ITEMS, AUTH_ROUTES, NAVBAR_CONFIG } from "./navbar.constants"

/**
 * Navbar Component
 * 
 * Responsive navigation bar featuring:
 * - Caribbean-inspired warm color palette
 * - Responsive grid layout (logo | menu | auth)
 * - Desktop navigation menu (hidden on mobile)
 * - Mobile hamburger menu with full navigation
 * - Active state indicators with visual feedback
 * - Glassmorphic design with backdrop blur
 * 
 * @component
 * @returns {JSX.Element} Rendered navigation bar
 */
export function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = React.useState(false)

  /**
   * Close mobile menu when route changes
   * Improves UX by keeping menu state in sync with navigation
   */
  React.useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0",
        NAVBAR_CONFIG.Z_INDEX,
        "bg-linear-to-b",
        NAVBAR_CONFIG.COLORS.BACKGROUND,
        NAVBAR_CONFIG.BLUR,
        "border-b",
        NAVBAR_CONFIG.COLORS.BORDER
      )}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn("grid", NAVBAR_CONFIG.HEIGHT, "grid-cols-[1fr_2fr_1fr] items-center gap-4")}>

          {/* Left: Brand Logo */}
          {/* 
           * Logo with warm gradient colors (Caribbean identity)
           * Links to home for standard UX pattern
           */}
          <div className="flex items-center">
            <Link
              href="/"
              className={cn(
                "text-2xl font-bold",
                "bg-linear-to-r",
                NAVBAR_CONFIG.COLORS.LOGO,
                "bg-clip-text text-transparent",
                "hover:opacity-80 transition-opacity"
              )}
            >
              vibekaribe
            </Link>
          </div>

          {/* Center: Desktop Navigation Menu */}
          {/* 
           * Hidden on mobile (md:flex), shows on medium screens and up
           * Glassmorphic style with warm accent colors
           * Active state shows orange gradient + shadow glow
           */}
          <nav
            className={cn("hidden", NAVBAR_CONFIG.DESKTOP_BREAKPOINT + ":flex", "justify-center gap-2 flex-nowrap")}
            role="navigation"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map(({ href, label, description }) => {
              const isActive = pathname === href

              return (
                <Link
                  key={href}
                  href={href}
                  title={description}
                  className={cn(
                    "whitespace-nowrap px-3 py-2 text-sm font-semibold tracking-wide",
                    "transition-all duration-200 border rounded-lg",
                    NAVBAR_CONFIG.BLUR,
                    isActive
                      ? cn(
                          "bg-linear-to-r",
                          NAVBAR_CONFIG.COLORS.ACTIVE_BG,
                          NAVBAR_CONFIG.COLORS.ACTIVE_TEXT,
                          "shadow-lg shadow-orange-500/20 border",
                          NAVBAR_CONFIG.COLORS.ACTIVE_BORDER
                        )
                      : cn(
                          NAVBAR_CONFIG.COLORS.INACTIVE_BG,
                          NAVBAR_CONFIG.COLORS.INACTIVE_TEXT,
                          NAVBAR_CONFIG.COLORS.INACTIVE_BORDER,
                          NAVBAR_CONFIG.COLORS.HOVER_BG,
                          NAVBAR_CONFIG.COLORS.HOVER_TEXT,
                          NAVBAR_CONFIG.COLORS.HOVER_BORDER
                        )
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {label}
                </Link>
              )
            })}
          </nav>

          {/* Right: Sign In Button (Desktop Only) */}
          {/* 
           * Primary CTA with warm orange/red gradient
           * Hidden on mobile, replaces with hamburger menu
           */}
          <div className={cn("hidden", NAVBAR_CONFIG.DESKTOP_BREAKPOINT + ":flex", "justify-end")}>
            <Button
              asChild
              className={cn(
                "whitespace-nowrap px-4 py-2 text-sm font-semibold tracking-wide",
                "rounded-lg transition-all duration-200",
                "bg-linear-to-r from-orange-500 to-red-500",
                "hover:from-orange-600 hover:to-red-600",
                "text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50",
                "flex items-center gap-2"
              )}
            >
              <Link href={AUTH_ROUTES.SIGN_IN} className="flex items-center gap-2">
                SIGN IN
                <User className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          {/* 
           * Hamburger icon visible only on mobile
           * Opens/closes mobile navigation menu
           */}
          <div className={cn("flex justify-end", NAVBAR_CONFIG.DESKTOP_BREAKPOINT + ":hidden")}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen((v) => !v)}
              className="text-orange-300 hover:bg-orange-500/20"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {/* 
       * Slides down from navbar on mobile devices
       * Maintains warm color palette and responsive design
       * Full-width menu items with icons and text
       * Auto-closes when user navigates
       */}
      {mobileOpen && (
        <nav
          className={cn(
            NAVBAR_CONFIG.DESKTOP_BREAKPOINT + ":hidden",
            "border-t",
            NAVBAR_CONFIG.COLORS.BORDER,
            "bg-linear-to-b from-orange-950/90 to-amber-950/70",
            NAVBAR_CONFIG.BLUR
          )}
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="px-4 sm:px-6 py-4 flex flex-col gap-2">
            {NAV_ITEMS.map(({ href, label, description, icon: Icon }) => {
              const isActive = pathname === href

              return (
                <Link
                  key={href}
                  href={href}
                  title={description}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg",
                    "transition-all duration-200 border",
                    isActive
                      ? cn(
                          "bg-linear-to-r",
                          NAVBAR_CONFIG.COLORS.ACTIVE_BG,
                          NAVBAR_CONFIG.COLORS.ACTIVE_TEXT,
                          NAVBAR_CONFIG.COLORS.ACTIVE_BORDER
                        )
                      : cn(
                          NAVBAR_CONFIG.COLORS.INACTIVE_BG,
                          NAVBAR_CONFIG.COLORS.INACTIVE_TEXT,
                          NAVBAR_CONFIG.COLORS.INACTIVE_BORDER,
                          NAVBAR_CONFIG.COLORS.HOVER_BG,
                          NAVBAR_CONFIG.COLORS.HOVER_TEXT
                        )
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <span className="font-semibold tracking-wide">{label}</span>
                </Link>
              )
            })}

            {/* Mobile Sign In Button */}
            <Button
              asChild
              className={cn(
                "mt-4 w-full py-3 text-sm font-semibold tracking-wide",
                "rounded-lg transition-all duration-200",
                "bg-linear-to-r from-orange-500 to-red-500",
                "hover:from-orange-600 hover:to-red-600",
                "text-white shadow-lg shadow-orange-500/30"
              )}
            >
              <Link href={AUTH_ROUTES.SIGN_IN} className="flex items-center justify-center gap-2">
                SIGN IN
                <User className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}