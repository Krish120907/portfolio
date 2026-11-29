import { useEffect, useRef } from 'react'

export default function MorphBackground() {
  const blob1Ref = useRef<HTMLDivElement>(null)
  const blob2Ref = useRef<HTMLDivElement>(null)
  const blob3Ref = useRef<HTMLDivElement>(null)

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
      currentX += (mouseX - currentX) * 0.05
      currentY += (mouseY - currentY) * 0.05

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${currentX * 0.08}px, ${currentY * 0.08}px, 0)`
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${-currentX * 0.05}px, ${-currentY * 0.05}px, 0)`
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${currentY * 0.06}px, ${-currentX * 0.06}px, 0)`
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
      {/* Morphing Organic Blob 1 (Terra Cotta/Rust) */}
      <div
        ref={blob1Ref}
        className="absolute top-[10%] left-[5%] w-[420px] h-[420px] bg-rust/5 rounded-full blur-[110px] will-change-transform animate-morph-slow"
      />

      {/* Morphing Organic Blob 2 (Ochre/Gold) */}
      <div
        ref={blob2Ref}
        className="absolute top-[45%] right-[5%] w-[480px] h-[480px] bg-ochre/5 rounded-full blur-[120px] will-change-transform animate-morph-medium"
      />

      {/* Morphing Organic Blob 3 (Sage/Moss) */}
      <div
        ref={blob3Ref}
        className="absolute bottom-[10%] left-[25%] w-[380px] h-[380px] bg-sage/5 rounded-full blur-[100px] will-change-transform animate-morph-fast"
      />
    </div>
  )
}
