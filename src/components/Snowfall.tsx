import { useEffect, useRef } from 'react'

interface Flake {
  x: number
  y: number
  r: number        // radius
  speed: number
  wind: number
  opacity: number
  wobble: number
  wobbleSpeed: number
  wobbleOffset: number
}

function makeFlake(width: number, randomY = false): Flake {
  const r = 1 + Math.random() * 3.5
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * -200 : Math.random() * -50,
    r,
    speed: 0.4 + r * 0.5 + Math.random() * 0.6,
    wind: (Math.random() - 0.5) * 0.4,
    opacity: 0.25 + Math.random() * 0.65,
    wobble: 0,
    wobbleSpeed: 0.01 + Math.random() * 0.025,
    wobbleOffset: Math.random() * Math.PI * 2,
  }
}

export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let reqId: number

    // Adaptive flake count for smooth 60fps on smartphones & desktop
    const maxFlakes = width < 640 ? 75 : 200
    const count = Math.min(maxFlakes, Math.floor((width * height) / 8500))
    const flakes: Flake[] = Array.from({ length: count }, () =>
      makeFlake(width, true)
    )

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)

      for (const f of flakes) {
        f.wobble += f.wobbleSpeed
        f.x += f.wind + Math.sin(f.wobble + f.wobbleOffset) * 0.5
        f.y += f.speed

        // reset when off-screen
        if (f.y > height + f.r * 2) {
          Object.assign(f, makeFlake(width))
        }
        if (f.x > width + f.r) f.x = -f.r
        if (f.x < -f.r) f.x = width + f.r

        ctx.save()
        ctx.globalAlpha = f.opacity
        ctx.fillStyle = '#e8f0ff'
        ctx.shadowColor = '#a8c8ff'
        ctx.shadowBlur = f.r * 1.5
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      reqId = requestAnimationFrame(draw)
    }

    reqId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(reqId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[15]"
      style={{ width: '100%', height: '100%' }}
      aria-hidden="true"
    />
  )
}
