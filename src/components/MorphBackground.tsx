import { useEffect, useRef } from 'react'

export default function MorphBackground() {
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)
  const blobCobaltRef = useRef<HTMLDivElement>(null)
  const blobAccentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
      // Faster lerp for more responsive feel
      currentX += (mouseX - currentX) * 0.07
      currentY += (mouseY - currentY) * 0.07

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${currentX * 0.1}px, ${currentY * 0.1}px, 0)`
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${-currentX * 0.07}px, ${-currentY * 0.07}px, 0)`
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${currentY * 0.08}px, ${-currentX * 0.08}px, 0)`
      }
      if (blobCobaltRef.current) {
        blobCobaltRef.current.style.transform = `translate3d(${-currentY * 0.09}px, ${currentX * 0.09}px, 0)`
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
      {/* Morphing Organic Blob 1 — Terra Cotta / Rust — top left */}
      <div
        ref={blob1Ref}
        className="absolute top-[5%] left-[2%] w-[520px] h-[520px] will-change-transform animate-morph-slow"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(217,104,70,0.12) 0%, rgba(217,104,70,0.04) 55%, transparent 75%)',
          filter: 'blur(80px)',
        }}
      />

      {/* Prominent Cobalt Blob — mid right */}
      <div
        ref={blobCobaltRef}
        className="absolute top-[20%] right-[15%] w-[560px] h-[560px] will-change-transform animate-morph-fast"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(58,134,200,0.13) 0%, rgba(58,134,200,0.05) 55%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Ochre Blob — lower right */}
      <div
        ref={blob2Ref}
        className="absolute top-[58%] right-[3%] w-[500px] h-[500px] will-change-transform animate-morph-medium"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,163,89,0.1) 0%, rgba(212,163,89,0.03) 55%, transparent 75%)',
          filter: 'blur(100px)',
        }}
      />

      {/* Sage Blob — lower left */}
      <div
        ref={blob3Ref}
        className="absolute bottom-[8%] left-[22%] w-[400px] h-[400px] will-change-transform animate-morph-slow"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(120,146,122,0.09) 0%, rgba(120,146,122,0.03) 55%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      {/* Accent purple-cobalt — center — adds depth */}
      <div
        ref={blobAccentRef}
        className="absolute top-[40%] left-[40%] w-[320px] h-[320px] will-change-transform animate-morph-medium"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(90,70,180,0.07) 0%, rgba(90,70,180,0.02) 55%, transparent 75%)',
          filter: 'blur(70px)',
        }}
      />

      {/* Static subtle vignette overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.01) 0%, transparent 70%)',
        }}
      />
    </div>
  )
}
