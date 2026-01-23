"use client"

import React, { ReactNode } from "react"

interface MusicButtonProps {
  children: ReactNode
  onClick?: () => void
}

export default function MusicButton({ children, onClick }: MusicButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition"
      aria-label={`Connect with ${children}`}
    >
      {children}
    </button>
  )
}
