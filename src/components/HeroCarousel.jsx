import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import './HeroCarousel.css'

const SWIPE_DISTANCE = 50

// The project points at WordPress ".webp" copies. If one is missing, try the original file once.
function tryOriginalImage(event) {
  const img = event.currentTarget
  if (img.src.endsWith('.webp')) img.src = img.src.slice(0, -'.webp'.length)
}

export default function HeroCarousel({ slides, interval = 5000 }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const touchStart = useRef(null)
  const count = slides.length
  const running = playing && !hovered && !focused && count > 1

  const goTo = useCallback((next) => setIndex((next + count) % count), [count])

  // Restarts on every slide change, so a manual click always gets the full interval.
  useEffect(() => {
    if (!running) return undefined
    let timer
    const schedule = () => {
      clearTimeout(timer)
      if (!document.hidden) timer = setTimeout(() => goTo(index + 1), interval)
    }
    schedule()
    document.addEventListener('visibilitychange', schedule)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [running, index, interval, goTo])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') goTo(index - 1)
    else if (event.key === 'ArrowRight') goTo(index + 1)
    else return
    event.preventDefault()
  }

  const onPointerDown = (event) => {
    if (event.pointerType !== 'mouse') touchStart.current = { x: event.clientX, y: event.clientY }
  }

  const onPointerUp = (event) => {
    if (!touchStart.current) return
    const dx = event.clientX - touchStart.current.x
    const dy = event.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) goTo(index + (dx < 0 ? 1 : -1))
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured products"
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <div
        className="carousel-viewport"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { touchStart.current = null }}
      >
        {slides.map((slide, i) => (
          <div
            className={i === index ? 'carousel-slide active' : 'carousel-slide'}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}: ${slide.title}`}
            aria-hidden={i !== index}
            key={slide.title}
          >
            <img src={slide.image} alt={slide.title} onError={tryOriginalImage} draggable="false" />
          </div>
        ))}
        <button type="button" className="carousel-arrow prev" onClick={() => goTo(index - 1)} aria-label="Previous slide"><ChevronLeft /></button>
        <button type="button" className="carousel-arrow next" onClick={() => goTo(index + 1)} aria-label="Next slide"><ChevronRight /></button>
      </div>
      <div className="carousel-controls">
        {slides.map((slide, i) => (
          <button
            type="button"
            className={i === index ? 'carousel-dot active' : 'carousel-dot'}
            onClick={() => goTo(i)}
            aria-label={`Show ${slide.title}`}
            aria-current={i === index}
            key={slide.title}
          />
        ))}
        <button type="button" className="carousel-toggle" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
    </div>
  )
}
