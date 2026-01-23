/**
 * benefits.constants.ts
 * 
 * Centralized constants for the Benefits section component.
 * Separating data from presentation allows for:
 * - Easy updates without touching component logic
 * - Potential future API migration
 * - Testing data independently
 * - Reusability across multiple components
 */

import { LucideIcon, BadgeCheck, Wallet, Headphones } from "lucide-react"

/**
 * Represents a single benefit card item
 * @interface BenefitItem
 * @property {LucideIcon} icon - Lucide icon component for visual representation
 * @property {string} title - Benefit title/heading
 * @property {string} description - Detailed benefit description
 */
export interface BenefitItem {
  icon: LucideIcon
  title: string
  description: string
}

/**
 * BENEFITS
 * 
 * Core benefits data for vibekaribe platform.
 * These highlight the key competitive advantages presented to users.
 * 
 * Order matters for visual presentation - left to right on desktop
 * Each benefit aligns with a core business pillar
 * 
 * @constant {BenefitItem[]}
 */
export const BENEFITS: BenefitItem[] = [
  {
    icon: BadgeCheck,
    title: "Transparent Pricing",
    description:
      "See the real ticket price upfront. No surprise fees at checkout. You know exactly what you're paying before you buy.",
  },
  {
    icon: Wallet,
    title: "Easy Payments & Refunds",
    description:
      "Multiple payment options local cards, mobile money, bank transfers. Instant refunds, no hassle.",
  },
  {
    icon: Headphones,
    title: "Island Support",
    description:
      "Real people. Real support. We speak your language.",
  },
]