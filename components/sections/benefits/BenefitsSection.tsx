/**
 * BenefitsSection.tsx
 * 
 * Component that displays key value propositions for the ticketing platform.
 * Used on landing pages and marketing materials to highlight competitive advantages.
 * 
 * Features:
 * - Responsive grid layout (3 columns on desktop, stacked on mobile)
 * - Accessible semantic HTML
 * - Hover animations for interactivity
 * - Reusable subcomponent architecture
 * 
 * @component
 * @example
 * return <BenefitsSection />
 */

import { BENEFITS, BenefitItem } from "./benefits.constants"

/**
 * Props for BenefitCard component
 * @interface BenefitCardProps
 * @property {BenefitItem} benefit - The benefit data to display
 */
interface BenefitCardProps {
  benefit: BenefitItem
}

/**
 * BenefitsSection
 * 
 * Main container component that renders the complete benefits section.
 * Includes responsive layout, semantic structure, and accessibility features.
 * 
 * Layout:
 * - Desktop: 3-column grid with 8px gap
 * - Mobile: Single column stack
 * - Vertical padding scales with screen size
 * 
 * @returns {JSX.Element} Rendered benefits section
 */
export function BenefitsSection() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <div className="container-tix">
        {/* Section Header */}
        {/* Simple, clear positioning for both event-goers and organizers */}
        <header className="mb-14 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Better for Everyone
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            If you love events, you'll love buying tickets here. If you run events, you'll love how easy we make it. Fair prices, instant refunds, and support that speaks your language.
          </p>
        </header>

        {/* Benefits Grid Container */}
        {/* 
         * Responsive grid with:
         * - md:grid-cols-3: 3 columns on medium screens and up
         * - gap-8: Consistent spacing between cards
         * - Accessibility: region role + aria-label for screen readers
         */}
        <div
          className="grid gap-8 md:grid-cols-3"
          role="region"
          aria-label="Key benefits"
        >
          {/* Render benefit cards from constants */}
          {BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}

/**
 * BenefitCard
 * 
 * Individual benefit card component. Extracted as a subcomponent for:
 * - Improved readability
 * - Easier testing
 * - Reusability if needed in other layouts
 * 
 * Features:
 * - Semantic <article> tag for accessibility
 * - Icon rendering with proper ARIA attributes
 * - Hover effects (shadow + scale) for visual feedback
 * - Mobile-responsive padding and text sizes
 * 
 * @param {BenefitCardProps} props - Component props
 * @returns {JSX.Element} Rendered individual benefit card
 */
function BenefitCard({ benefit }: BenefitCardProps) {
  // Destructure icon component for cleaner JSX
  // LucideIcon exports as PascalCase, so we alias it as "Icon" for rendering
  const { icon: Icon, title, description } = benefit

  return (
    <article
      className="rounded-3xl bg-background p-8 text-center shadow-sm transition hover:shadow-md hover:scale-105"
      aria-label={title}
    >
      {/* Icon Container */}
      {/* 
       * Fixed dimensions (h-16 w-16 = 64px) ensure consistent visual rhythm
       * Primary color background with opacity creates subtle background
       * Flexbox centering ensures icon is always centered
       */}
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-8 w-8" aria-hidden="true" />
      </div>

      {/* Benefit Title */}
      {/* 
       * Semantic <h3> maintains proper heading hierarchy
       * font-semibold (600) creates visual emphasis without being too bold
       */}
      <h3 className="text-xl font-semibold">{title}</h3>

      {/* Benefit Description */}
      {/* 
       * Muted foreground color creates visual hierarchy
       * leading-relaxed improves readability for longer text blocks
       * Margin spacing (mt-4) separates from title
       */}
      <p className="mt-4 text-muted-foreground leading-relaxed">
        {description}
      </p>
    </article>
  )
}