import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import DuffelBagSvg from './DuffelBagSvg'
import { BAG_TECHNOLOGIES } from '../data/bagTechnologies'

function TechLogoButton({ tech, layout, isSelected, onSelect, setRef }) {
  const [imgError, setImgError] = useState(false)

  return (
    <button
      ref={setRef}
      type="button"
      data-tech-logo="true"
      onClick={() => onSelect()}
      aria-label={`Explore ${tech.name} (${tech.category})`}
      aria-pressed={isSelected}
      style={{
        left: `${layout.xPct}%`,
        top: `${layout.yPct}%`,
        width: `${layout.size}px`,
        height: `${layout.size}px`,
      }}
      className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border bg-white/95 p-1.5 shadow-md transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
        isSelected
          ? 'z-30 scale-125 border-[var(--accent)] ring-4 ring-[var(--accent)]/25 shadow-[0_12px_28px_-4px_rgba(239,75,35,0.4)]'
          : 'z-10 border-black/10 hover:z-20 hover:-translate-y-[58%] hover:scale-115 hover:border-[var(--accent)] hover:shadow-[0_10px_24px_-4px_rgba(239,75,35,0.32)]'
      }`}
      title={tech.name}
    >
      {tech.iconUrl && !imgError ? (
        <img
          src={tech.iconUrl}
          alt={tech.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-contain pointer-events-none select-none"
        />
      ) : (
        <span
          style={{ color: tech.color }}
          className="font-display text-[10px] font-bold tracking-tight pointer-events-none select-none"
        >
          {tech.shortLabel || tech.name.slice(0, 3).toUpperCase()}
        </span>
      )}
    </button>
  )
}

export default function About() {
  const sectionRef = useRef(null)
  const bagAreaRef = useRef(null)
  const bagTiltRef = useRef(null)
  const popoverRef = useRef(null)
  const itemRefs = useRef([])
  const [selectedIndex, setSelectedIndex] = useState(null)
  const selectedIdRef = useRef(null)

  const selectedTech =
    selectedIndex !== null ? BAG_TECHNOLOGIES[selectedIndex] : null

  useEffect(() => {
    selectedIdRef.current = selectedTech?.id || null
  }, [selectedTech])

  // Close popover on Escape or outside click
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null)
    }

    const handlePointerDown = (event) => {
      if (popoverRef.current?.contains(event.target)) return
      if (event.target.closest?.('[data-tech-logo="true"]')) return
      setSelectedIndex(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [selectedIndex])

  // Deterministic organic scatter inside the bag's opening
  const layouts = useMemo(() => {
    return BAG_TECHNOLOGIES.map((_, i) => {
      const cols = 7
      const rows = 4
      const col = i % cols
      const row = Math.floor(i / cols)

      // Jittered grid inside [8%, 92%] x [12%, 88%] of the opening
      const jitterX = Math.sin(i * 12.9898) * 5.5
      const jitterY = Math.cos(i * 78.233) * 6.5
      const xPct = 10 + (col / (cols - 1)) * 80 + jitterX
      const yPct = 14 + (row / (rows - 1)) * 72 + jitterY
      const size = 34 + ((i * 7) % 15) // 34px to 48px

      return {
        xPct: Math.max(8, Math.min(92, xPct)),
        yPct: Math.max(12, Math.min(88, yPct)),
        size,
        phase: i * 0.73,
        speed: 0.65 + (i % 5) * 0.14,
        rotAmp: 8 + (i % 4) * 4,
        driftX: 4 + (i % 3) * 2.5,
        driftY: 3.5 + ((i + 1) % 3) * 2.5,
      }
    })
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const bagArea = bagAreaRef.current
    if (!section || !bagArea) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotion.matches) return

    let isVisible = false
    let rafId = null
    let mouseX = 0
    let mouseY = 0
    let targetMouseX = 0
    let targetMouseY = 0
    const startTime = performance.now()

    const animate = (now) => {
      if (!isVisible) {
        rafId = null
        return
      }

      const t = (now - startTime) / 1000
      mouseX += (targetMouseX - mouseX) * 0.06
      mouseY += (targetMouseY - mouseY) * 0.06

      if (bagTiltRef.current) {
        const tiltY = (mouseX * 2.2).toFixed(2)
        const tiltX = (-mouseY * 1.8).toFixed(2)
        bagTiltRef.current.style.transform = `perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
      }

      for (let i = 0; i < BAG_TECHNOLOGIES.length; i++) {
        const el = itemRefs.current[i]
        if (!el) continue

        const tech = BAG_TECHNOLOGIES[i]
        const l = layouts[i]

        if (selectedIdRef.current === tech.id) {
          el.style.transform = 'translate3d(0px, -4px, 0px) rotate(0deg)'
          continue
        }

        const dx =
          Math.sin(t * l.speed + l.phase) * l.driftX +
          mouseX * (6 + (i % 4) * 2)
        const dy =
          Math.cos(t * l.speed * 0.9 + l.phase) * l.driftY +
          mouseY * (5 + (i % 3) * 2)
        const rot = Math.sin(t * l.speed * 0.7 + l.phase) * l.rotAmp

        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) rotate(${rot.toFixed(2)}deg)`
      }

      rafId = requestAnimationFrame(animate)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && rafId === null) {
          rafId = requestAnimationFrame(animate)
        }
      },
      { threshold: 0.05 },
    )

    observer.observe(section)

    const handlePointerMove = (event) => {
      const rect = bagArea.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      targetMouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      targetMouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    }

    const handlePointerLeave = () => {
      targetMouseX = 0
      targetMouseY = 0
    }

    bagArea.addEventListener('pointermove', handlePointerMove, { passive: true })
    bagArea.addEventListener('pointerleave', handlePointerLeave, { passive: true })

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      observer.disconnect()
      bagArea.removeEventListener('pointermove', handlePointerMove)
      bagArea.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [layouts])

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Heading */}
        <div className="border-b border-[var(--border-subtle)] pb-6">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
            03 / About Me
          </p>
          <h2
            id="about-heading"
            className="font-display mt-2 text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            What&apos;s inside my bag?
          </h2>
        </div>

        {/* Large Interactive Open Duffel Bag */}
        <div className="mt-8 flex flex-col items-center">
          <div
            ref={bagAreaRef}
            className="relative w-full max-w-4xl select-none"
          >
            <div
              ref={bagTiltRef}
              className="relative w-full will-change-transform"
            >
              <DuffelBagSvg />

              {/* Floating technology logos strictly constrained inside the black compartment */}
              <div
                aria-label="Technologies inside the bag"
                className="absolute inset-x-[20%] top-[33%] bottom-[22%] overflow-hidden rounded-3xl"
              >
                {BAG_TECHNOLOGIES.map((tech, index) => (
                  <TechLogoButton
                    key={tech.id}
                    tech={tech}
                    layout={layouts[index]}
                    isSelected={selectedTech?.id === tech.id}
                    onSelect={() =>
                      setSelectedIndex((prev) => (prev === index ? null : index))
                    }
                    setRef={(el) => {
                      itemRefs.current[index] = el
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Smart-positioned floating detail popover over the bag */}
            <AnimatePresence>
              {selectedTech && selectedIndex !== null && (() => {
                const l = layouts[selectedIndex]
                // Map opening [20%..80%] x [33%..78%] to bagArea coordinates
                const bagX = 20 + (l.xPct / 100) * 60
                const bagY = 33 + (l.yPct / 100) * 45
                const clampedX = Math.max(22, Math.min(78, bagX))
                const placeBelow = l.yPct < 42

                return (
                  <motion.div
                    key="tech-popover"
                    ref={popoverRef}
                    role="dialog"
                    aria-label={`${selectedTech.name} details`}
                    onPointerDown={(e) => e.stopPropagation()}
                    initial={{ opacity: 0, scale: 0.92, y: placeBelow ? -8 : 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, y: placeBelow ? -8 : 8 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    style={{
                      left: `${clampedX}%`,
                      ...(placeBelow
                        ? { top: `${Math.min(72, bagY + 6)}%` }
                        : { bottom: `${Math.min(72, 100 - bagY + 6)}%` }),
                    }}
                    className="absolute z-40 w-[260px] -translate-x-1/2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/98 p-4 shadow-[0_20px_45px_-12px_rgba(0,0,0,0.28)] backdrop-blur-sm sm:w-[300px]"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedTech.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                      >
                        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5">
                          <div>
                            <span className="font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                              {selectedTech.category}
                            </span>
                            <h3 className="font-display mt-0.5 text-base font-bold text-[var(--text-primary)]">
                              {selectedTech.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => setSelectedIndex(null)}
                            aria-label="Close technology details"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
                          <div>
                            <p className="font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] text-[10px]">
                              Used for
                            </p>
                            <p className="mt-0.5 text-[var(--text-primary)]">
                              {selectedTech.usedFor}
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] text-[10px]">
                              How I use it
                            </p>
                            <p className="mt-0.5 text-[var(--text-primary)]">
                              {selectedTech.howIUseIt}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                )
              })()}
            </AnimatePresence>
          </div>

          <p className="font-display mt-3 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)]">
            Click a technology to explore.
          </p>
        </div>
      </div>
    </section>
  )
}
