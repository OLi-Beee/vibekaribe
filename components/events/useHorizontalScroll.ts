"use client"

import { useEffect, useRef, useState } from "react"

export function useHorizontalScroll() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef(0)
  const scrollStart = useRef(0)

  useEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    let animationFrame: number

    const step = () => {
      if (!isHovered && !isDragging) {
        container.scrollLeft += 1
        if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
          container.scrollLeft = 0 // loop
        }
      }
      animationFrame = requestAnimationFrame(step)
    }

    animationFrame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animationFrame)
  }, [isHovered, isDragging])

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

  return {
    scrollRef,
    isHovered,
    setIsHovered,
    onMouseDown,
    onMouseMove,
    onMouseUp,
    onMouseLeave,
  }
}
