"use client"

import { useRef, useState } from "react"

export function useHorizontalScroll() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef(0)
  const scrollStart = useRef(0)

  const onMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    dragStart.current = e.clientX
    scrollStart.current = scrollRef.current?.scrollLeft || 0
  }

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    const dx = e.clientX - dragStart.current
    scrollRef.current.scrollLeft = scrollStart.current - dx
  }

  const onMouseUp = () => setIsDragging(false)
  const onMouseLeave = () => setIsDragging(false)

  return { scrollRef, onMouseDown, onMouseMove, onMouseUp, onMouseLeave }
}
