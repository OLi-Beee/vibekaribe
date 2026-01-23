import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

/* Global layout components */
import { TixFooter } from "@/components/layout/TixFooter"
import { TixNavbar } from "@/components/layout/navbar/TixNavbar"
/**
 * Load Inter font and expose it as a CSS variable
 * This allows Tailwind to use it globally
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

/**
 * Global SEO metadata
 * Applied to every page unless overridden
 */
export const metadata: Metadata = {
  title: "tix — Discover events. Buy tickets. Experience more.",
  description:
    "Find and book amazing events seamlessly. The modern way to discover, purchase tickets, and experience unforgettable moments.",
}

/**
 * Root layout
 * Wraps every page in the app
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="font-sans bg-background text-foreground">
        {/* Global navigation */}
        <TixNavbar />

        {/* Page content */}
        <main className="min-h-screen">{children}</main>

        {/* Global footer */}
        <TixFooter />
      </body>
    </html>
  )
}
