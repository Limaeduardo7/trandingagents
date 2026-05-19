import { useEffect, useRef } from "react"

type DotGridProps = {
  className?: string
  dotColor?: string
  activeColor?: string
}

// Lightweight React Bits-style interactive dot field for app chrome.
export function DotGrid({
  className = "",
  dotColor    = "rgba(15, 23, 42, 0.12)",
  activeColor = "rgba(20, 184, 166, 0.42)",
}: DotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointer = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let frame = 0
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      const gap = 28
      const time = performance.now() * 0.001
      for (let y = 14; y < rect.height; y += gap) {
        for (let x = 14; x < rect.width; x += gap) {
          const dx = x - pointer.current.x
          const dy = y - pointer.current.y
          const dist = Math.hypot(dx, dy)
          const proximity = Math.max(0, 1 - dist / 170)
          const pulse = (Math.sin(time + x * 0.02 + y * 0.015) + 1) * 0.5
          const radius = 1.15 + proximity * 2.2 + pulse * 0.22

          ctx.beginPath()
          ctx.fillStyle = proximity > 0 ? activeColor : dotColor
          ctx.arc(x + dx * proximity * 0.035, y + dy * proximity * 0.035, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      frame = requestAnimationFrame(draw)
    }

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      }
    }

    const leave = () => {
      pointer.current = { x: -1000, y: -1000 }
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    canvas.addEventListener("pointermove", move)
    canvas.addEventListener("pointerleave", leave)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", resize)
      canvas.removeEventListener("pointermove", move)
      canvas.removeEventListener("pointerleave", leave)
    }
  }, [activeColor, dotColor])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
