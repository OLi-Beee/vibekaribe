import Link from "next/link"

/**
 * Global footer component
 * Appears on every page via app/layout.tsx
 */
export function TixFooter() {
  return (
    <footer className="py-12 px-4 md:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

          {/* Brand / Logo */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
                <span className="text-primary-foreground font-bold text-sm">
                  TIX
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground">
              The modern way to discover and buy concert tickets.
            </p>
          </div>

          {/* Discover links */}
          <div>
            <h4 className="font-semibold mb-4">Discover</h4>
            <ul className="space-y-3">
              <li><Link href="/events">All Events</Link></li>
              <li><Link href="/artists">Artists</Link></li>
              <li><Link href="/venues">Venues</Link></li>
              <li><Link href="/festivals">Festivals</Link></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/careers">Careers</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/press">Press</Link></li>
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/help">Help Center</Link></li>
              <li><Link href="/contact">Contact</Link></li>
              <li><Link href="/refunds">Refunds</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/cookies">Cookies</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t">
          <p className="text-sm text-muted-foreground">
            © 2025 TIX. All rights reserved.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            <Link href="#" aria-label="X / Twitter">…</Link>
            <Link href="#" aria-label="Instagram">…</Link>
            <Link href="#" aria-label="TikTok">…</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
