import { useEffect, useRef } from 'react'

export default function MorphBackground() {
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)
  const blobCobaltRef = useRef<HTMLDivElement>(null)
  const blobAccentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Skip expensive mouse parallax on touch-only devices
    const isTouch = window.matchMedia('(hover: none)').matches
    if (isTouch) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let currentX = mouseX
    let currentY = mouseY
    let reqId: number

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      currentX += (mouseX - currentX) * 0.07
      currentY += (mouseY - currentY) * 0.07

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${currentX * 0.08}px, ${currentY * 0.08}px, 0)`
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${-currentX * 0.06}px, ${-currentY * 0.06}px, 0)`
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${currentY * 0.07}px, ${-currentX * 0.07}px, 0)`
      }
      if (blobCobaltRef.current) {
        blobCobaltRef.current.style.transform = `translate3d(${-currentY * 0.08}px, ${currentX * 0.08}px, 0)`
      }
      if (blobAccentRef.current) {
        blobAccentRef.current.style.transform = `translate3d(${currentX * 0.05}px, ${-currentY * 0.05}px, 0)`
      }

      reqId = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove)
    reqId = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(reqId)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle Arctic Night Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(28, 48, 92, 0.35) 0%, rgba(9, 13, 24, 0.95) 75%)',
        }}
      />

      {/* Aurora Borealis Ice Blue Blob — top left */}
      <div
        ref={blob1Ref}
        className="absolute top-[4%] left-[2%] w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] will-change-transform animate-morph-slow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(168,208,255,0.12) 0%, rgba(58,134,200,0.04) 55%, transparent 75%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Prominent Cobalt Moonlight Blob — mid right */}
      <div
        ref={blobCobaltRef}
        className="absolute top-[18%] right-[10%] w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] will-change-transform animate-morph-fast"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(58,134,200,0.16) 0%, rgba(58,134,200,0.05) 55%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Aurora Teal / Glacier Blob — lower right */}
      <div
        ref={blob2Ref}
        className="absolute top-[55%] right-[2%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] will-change-transform animate-morph-medium"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(100,190,210,0.10) 0%, rgba(100,190,210,0.03) 55%, transparent 75%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Deep Frost / Sage Aurora — lower left */}
      <div
        ref={blob3Ref}
        className="absolute bottom-[8%] left-[15%] w-[260px] sm:w-[400px] h-[260px] sm:h-[400px] will-change-transform animate-morph-slow"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(120,165,180,0.09) 0%, rgba(120,165,180,0.03) 55%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Soft Indigo Twilight — center */}
      <div
        ref={blobAccentRef}
        className="absolute top-[40%] left-[38%] w-[220px] sm:w-[340px] h-[220px] sm:h-[340px] will-change-transform animate-morph-medium"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(90,110,210,0.09) 0%, rgba(90,110,210,0.02) 55%, transparent 75%)',
          filter: 'blur(70px)',
        }}
      />
    </div>
  )
}
