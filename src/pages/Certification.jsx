import { useEffect, useState } from 'react'
import { certi } from '@/data/certification'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

function Certification() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const total = certi.length

  useEffect(() => {
    if (total < 2 || isPaused) return undefined

    const interval = window.setInterval(() => {
      setCurrent((index) => (index + 1) % total)
    }, 4500)

    return () => window.clearInterval(interval)
  }, [isPaused, total])

  if (total === 0) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-slate-950 px-6 text-center text-white">
        <p>No certifications to display yet.</p>
      </main>
    )
  }

  const goTo = (index) => setCurrent((index + total) % total)

  return (
    <main
      className="group relative isolate flex h-dvh min-h-[420px] w-full items-center justify-center overflow-hidden bg-base-100 text-slate-800"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Certification carousel. Hover to pause automatic slide changes."
    >
      <img
        key={certi[current].id}
        src={certi[current].img}
        alt={certi[current].label}
        className="certification-slide absolute inset-0 h-full w-full object-contain object-center"
        draggable="false"
      />

      <header className="absolute inset-x-0 top-0 z-10 flex items-start justify-between px-4 pt-4 sm:px-8 sm:pt-6">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-slate-600 sm:text-xs">
            Portfolio
          </p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-800 sm:text-2xl">
            Certifications
          </h1>
        </div>
        <div className="rounded-full border border-primary/15 bg-base-100/90 px-3 py-1.5 font-mono text-xs tracking-wider text-slate-600 shadow-sm backdrop-blur-sm sm:px-4 sm:py-2 sm:text-sm">
          <span className="font-semibold text-slate-800">
            {String(current + 1).padStart(2, '0')}
          </span>
          <span className="mx-1.5 text-slate-400">/</span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>
      </header>

      <button
        type="button"
        onClick={() => goTo(current - 1)}
        aria-label="Previous certification"
        className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary/15 bg-base-100/90 text-slate-700 shadow-sm backdrop-blur-sm transition hover:scale-105 hover:bg-base-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:left-8 sm:size-12"
      >
        <ChevronLeft size={23} strokeWidth={1.7} />
      </button>
      <button
        type="button"
        onClick={() => goTo(current + 1)}
        aria-label="Next certification"
        className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary/15 bg-base-100/90 text-slate-700 shadow-sm backdrop-blur-sm transition hover:scale-105 hover:bg-base-100 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary sm:right-8 sm:size-12"
      >
        <ChevronRight size={23} strokeWidth={1.7} />
      </button>

      <footer className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5 sm:px-10 sm:pb-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4">
          <p
            key={`label-${certi[current].id}`}
            className="certification-caption max-w-3xl rounded-xl border border-primary/10 bg-base-100/90 px-4 py-2 text-center text-sm font-medium leading-relaxed text-slate-800 shadow-sm backdrop-blur-sm sm:text-base"
          >
            {certi[current].label}
          </p>

          <div className="flex max-w-full items-center justify-center gap-1.5 overflow-x-auto px-2 py-1">
            {certi.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Show slide ${index + 1}: ${item.label}`}
                aria-current={index === current ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  index === current
                    ? 'w-7 bg-primary sm:w-9'
                    : 'w-1.5 bg-slate-400/60 hover:bg-primary/70'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 rounded-full bg-base-100/85 px-3 py-1 text-[11px] text-slate-600 shadow-sm backdrop-blur-sm">
            {isPaused ? <Pause size={12} /> : <Play size={12} />}
            <span>
              {isPaused
                ? 'Paused · move pointer away to resume'
                : 'Hover to pause'}
            </span>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default Certification
