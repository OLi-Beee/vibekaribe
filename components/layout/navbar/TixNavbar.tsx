  "use client"

  import * as React from "react"
  import Link from "next/link"
  import { usePathname } from "next/navigation"
  import {
    Home,
    Calendar,
    LayoutDashboard,
    Info,
    Menu,
    X,
    User,
  } from "lucide-react"

  import { Button } from "@/components/ui/button"
  import { cn } from "@/lib/utils"

  export function TixNavbar() {
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = React.useState(false)

    const navItems = [
      { href: "/", label: "HOME", icon: Home },
      { href: "/events", label: "EVENTS", icon: Calendar },
      { href: "/create-event", label: "CREATE EVENT", icon: LayoutDashboard },
      { href: "/about", label: "WHAT IS TIX", icon: Info },
    ]

    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-linear-to-b">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid h-20 grid-cols-[1fr_2fr_1fr] items-center">

            {/* Left: Brand */}
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-white">
                vibekaribe
              </Link>
            </div>

            {/* Center: Navigation */}
            <nav className="hidden md:flex justify-center gap-3 flex-nowrap">
              {navItems.map(({ href, label }) => {
                const isActive = pathname === href
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all backdrop-blur-sm",
                      "bg-white/5 hover:bg-blue-500/30",
                      isActive
                        ? "bg-blue-500/40 text-white shadow-sm"
                        : "text-gray-300 hover:text-white"
                    )}
                  >
                    {label}
                  </Link>
                )
              })}
            </nav>

            {/* Right: Sign In */}
            <div className="hidden md:flex justify-end">
              <Button
                className={cn(
                  "whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all backdrop-blur-sm",
                  "bg-white/5 hover:bg-blue-500/30 text-gray-300 hover:text-white flex items-center gap-2"
                )}
              >
                SIGN IN
                <User className="h-4 w-4" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="flex justify-end md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-800 bg-gray-900">
            <div className="px-6 py-4 flex flex-col gap-3">
              {navItems.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 backdrop-blur-md bg-white/5 hover:bg-blue-500/30 text-gray-300 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}

              <Button className="mt-2 bg-black rounded-xl flex items-center justify-center gap-2">
                SIGN IN
                <User className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </header>
    )
  }
