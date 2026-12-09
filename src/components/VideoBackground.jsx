import { useEffect, useRef, useState } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'

// Existing assets in /public — sources preserved.
const VIDEO_SRC = '/my_vid.mp4?v=5'
const STILL_SRC = '/my_img.jpg'

const saveData = () =>
  typeof navigator !== 'undefined' && navigator.connection && navigator.connection.saveData

// Plays the video once. When it finishes, it fades into the still photo and stays there.
// Reloading the page runs it again; the button at the bottom-left can replay it.
const VideoBackground = () => {
  const reduce = useReducedMotion()
  const videoRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(!reduce)
  const [stillLoaded, setStillLoaded] = useState(false)
  const [finished, setFinished] = useState(false)

  const useVideo = !reduce && !failed && !saveData()
  // Reduced motion / data saver / video failure: go straight to the photo.
  const showStill = stillLoaded && (finished || !useVideo)

  // Preload the photo so the switch never flashes.
  useEffect(() => {
    const img = new Image()
    img.onload = () => setStillLoaded(true)
    img.onerror = () => console.error('Background image failed to load:', STILL_SRC)
    img.src = STILL_SRC
  }, [])

  // Autoplay can be blocked (low-power mode): keep the gradient and show a play button.
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    vid.muted = true
    const p = vid.play()
    if (p && typeof p.catch === 'function') p.catch(() => setPlaying(false))
    const t = setTimeout(() => setReady(true), 1500)
    return () => clearTimeout(t)
  }, [useVideo])

  const handleEnded = () => {
    setPlaying(false)
    // If the photo could not load, keep the video's last frame instead of showing nothing.
    setFinished(true)
  }

  const toggle = () => {
    const vid = videoRef.current
    if (!vid) return
    if (finished) {
      setFinished(false)
      vid.currentTime = 0
      vid.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else if (vid.paused) {
      vid.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    } else {
      vid.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="pf-hero-fallback absolute inset-0" />
        {useVideo && (
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            autoPlay
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setReady(true)}
            onCanPlay={() => setReady(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={handleEnded}
            onError={(e) => {
              console.error('Background video failed to load:', VIDEO_SRC, e.currentTarget.error)
              setFailed(true)
            }}
            data-ready={ready}
            className="pf-hero-video absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Final still photo, faded in once the video has finished */}
        <img
          src={STILL_SRC}
          alt=""
          className={`pf-hero-still absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
            showStill ? 'opacity-90' : 'opacity-0'
          }`}
        />
        {/* Global dimmer keeps text readable on every section */}
        <div className="absolute inset-0 bg-[#050A08]/40" />
      </div>

      {useVideo && (
        <button
          type="button"
          onClick={toggle}
          aria-label={finished ? 'Replay background video' : playing ? 'Pause background video' : 'Play background video'}
          className="fixed bottom-5 left-5 z-50 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--pf-border)] bg-black/50 px-3.5 py-2 text-xs font-semibold text-[var(--pf-text)] backdrop-blur-md transition hover:border-[var(--pf-accent)] hover:text-[var(--pf-accent)] sm:bottom-6 sm:left-6"
        >
          {finished ? <RotateCcw size={13} /> : playing ? <Pause size={13} /> : <Play size={13} />}
          {finished ? 'Replay motion' : playing ? 'Pause motion' : 'Play motion'}
        </button>
      )}
    </>
  )
}

export default VideoBackground