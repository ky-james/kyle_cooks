import { useLayoutEffect, useRef, useState } from 'react'
import { FLAG_NAMES } from '../data/flagNames.js'
import { Flag } from './Flags.jsx'

const COUNTRIES = Object.entries(FLAG_NAMES).map(([code, name]) => ({ code, name }))
const OPTIONS = [{ code: null, name: 'All' }, ...COUNTRIES]
const COPIES = [0, 1, 2, 3, 4]
const CENTER_COPY = Math.floor(COPIES.length / 2)

export default function CountryCarousel({ countryFilter, onCountryFilterChange }) {
  const viewportRef = useRef(null)
  const copiesRef = useRef([])
  const cycleWidthRef = useRef(0)
  const dragRef = useRef(null)
  const momentumFrameRef = useRef(null)
  const suppressClickRef = useRef(false)
  const [isDragging, setIsDragging] = useState(false)
  const [isGliding, setIsGliding] = useState(false)
  const [accessibleCopy, setAccessibleCopy] = useState(CENTER_COPY)

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const centerCopy = copiesRef.current[CENTER_COPY]
    const previousCopy = copiesRef.current[CENTER_COPY - 1]
    if (!viewport || !centerCopy || !previousCopy) return

    const centerCarousel = () => {
      cycleWidthRef.current =
        centerCopy.getBoundingClientRect().left - previousCopy.getBoundingClientRect().left
      viewport.scrollLeft = cycleWidthRef.current * CENTER_COPY
    }

    centerCarousel()
    const observer = new ResizeObserver(centerCarousel)
    observer.observe(viewport)
    observer.observe(centerCopy)
    return () => {
      observer.disconnect()
      if (momentumFrameRef.current !== null) cancelAnimationFrame(momentumFrameRef.current)
    }
  }, [])

  const handleScroll = (event) => {
    const cycleWidth = cycleWidthRef.current
    if (!cycleWidth) return

    const viewport = event.currentTarget
    const centerStart = cycleWidth * CENTER_COPY
    if (viewport.scrollLeft < centerStart - cycleWidth / 2) {
      viewport.scrollLeft += cycleWidth
    } else if (viewport.scrollLeft > centerStart + cycleWidth / 2) {
      viewport.scrollLeft -= cycleWidth
    }
  }

  const cancelMomentum = () => {
    if (momentumFrameRef.current === null) return
    cancelAnimationFrame(momentumFrameRef.current)
    momentumFrameRef.current = null
    setIsGliding(false)
  }

  const settleToNearestOption = () => {
    const viewport = viewportRef.current
    if (!viewport) return

    const viewportLeft = viewport.getBoundingClientRect().left
    let target = viewport.scrollLeft
    let closestDistance = Infinity
    for (const button of viewport.querySelectorAll('button')) {
      const optionLeft = viewport.scrollLeft + button.getBoundingClientRect().left - viewportLeft
      const distance = Math.abs(optionLeft - viewport.scrollLeft)
      if (distance < closestDistance) {
        target = optionLeft
        closestDistance = distance
      }
    }
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    viewport.scrollTo({ left: target, behavior })
  }

  const startMomentum = (initialVelocity) => {
    const viewport = viewportRef.current
    if (!viewport) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      Math.abs(initialVelocity) < 0.02
    ) {
      settleToNearestOption()
      return
    }

    let velocity = initialVelocity
    let previousTime = performance.now()
    setIsGliding(true)
    const glide = (time) => {
      const elapsed = time - previousTime
      previousTime = time
      const damping = Math.exp(-elapsed / 280)
      viewport.scrollLeft += velocity * 280 * (1 - damping)
      velocity *= damping

      if (Math.abs(velocity) < 0.02) {
        momentumFrameRef.current = null
        setIsGliding(false)
        settleToNearestOption()
        return
      }
      momentumFrameRef.current = requestAnimationFrame(glide)
    }
    momentumFrameRef.current = requestAnimationFrame(glide)
  }

  const handlePointerDown = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return

    cancelMomentum()
    suppressClickRef.current = false
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: event.timeStamp,
      velocity: 0,
      moved: false,
    }
    const button = event.target instanceof Element ? event.target.closest('button') : null
    button?.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    const viewport = viewportRef.current
    if (!drag || !viewport || drag.pointerId !== event.pointerId) return

    const delta = drag.lastX - event.clientX
    const elapsed = Math.max(event.timeStamp - drag.lastTime, 1)
    drag.lastX = event.clientX
    drag.lastTime = event.timeStamp
    if (!drag.moved && Math.abs(event.clientX - drag.startX) > 4) drag.moved = true
    if (drag.moved) {
      event.preventDefault()
      viewport.scrollLeft += delta
      const instantVelocity = Math.max(-2.5, Math.min(2.5, delta / elapsed))
      drag.velocity = drag.velocity * 0.65 + instantVelocity * 0.35
    }
  }

  const finishPointerDrag = (event) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return

    suppressClickRef.current = drag.moved
    dragRef.current = null
    setIsDragging(false)
    if (drag.moved) startMomentum(drag.velocity)
  }

  const handleClickCapture = (event) => {
    if (!suppressClickRef.current) return
    suppressClickRef.current = false
    event.preventDefault()
    event.stopPropagation()
  }

  const handleFocusCapture = (event) => {
    const group =
      event.target instanceof Element ? event.target.closest('[data-copy-index]') : null
    const copy = Number(group?.getAttribute('data-copy-index'))
    if (Number.isInteger(copy) && copy !== accessibleCopy) setAccessibleCopy(copy)
  }

  const cancelPointerDrag = () => {
    dragRef.current = null
    suppressClickRef.current = false
    cancelMomentum()
    setIsDragging(false)
  }

  return (
    <div
      ref={viewportRef}
      role="group"
      aria-label="Country filters"
      onScroll={handleScroll}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointerDrag}
      onPointerCancel={cancelPointerDrag}
      onClickCapture={handleClickCapture}
      onFocusCapture={handleFocusCapture}
      className={`country-carousel mt-sm flex flex-nowrap gap-sm overflow-x-auto overscroll-x-contain touch-pan-x py-xs select-none ${
        isDragging || isGliding ? 'snap-none' : 'snap-x snap-proximity'
      } ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
    >
      {COPIES.map((copy) => (
        <div
          key={copy}
          ref={(element) => {
            copiesRef.current[copy] = element
          }}
          data-copy-index={copy}
          aria-hidden={copy !== accessibleCopy}
          className="flex flex-none gap-sm"
        >
          {OPTIONS.map(({ code, name }) => {
            const selected = countryFilter === code
            return (
              <button
                key={`${copy}-${code ?? 'all'}`}
                type="button"
                tabIndex={copy === accessibleCopy ? 0 : -1}
                aria-pressed={selected}
                onClick={() => onCountryFilterChange(selected ? null : code)}
                className={`shrink-0 snap-start inline-flex items-center gap-sm rounded-full border px-md py-sm font-label text-label-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  selected
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {code && <Flag code={code} />}
                <span>{name}</span>
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}
