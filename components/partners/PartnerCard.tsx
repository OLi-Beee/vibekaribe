"use client"

import Link from "next/link"
import { Partner } from "@/types/partner"

interface PartnerCardProps {
  partner: Partner
}

export function PartnerCard({ partner }: PartnerCardProps) {
  const content = (
    <div className="flex flex-col items-center gap-2 w-32 md:w-40">
      <img
        src={partner.logo}
        alt={partner.name}
        className="h-16 md:h-20 object-contain"
      />
      <p className="text-gray-700 font-medium text-sm md:text-base text-center">
        {partner.name}
      </p>
    </div>
  )

  if (partner.website) {
    return (
      <Link href={partner.website} target="_blank" rel="noopener noreferrer">
        {content}
      </Link>
    )
  }

  return content
}
