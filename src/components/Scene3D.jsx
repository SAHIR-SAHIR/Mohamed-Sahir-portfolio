import { useEffect, useRef } from 'react'

// Dependency-free 3D scene on a 2D canvas: a drifting particle field plus a wireframe orb.
// Pauses when off-screen, draws a single static frame under prefers-reduced-motion.
const ACCENT = '57,229,140'

const rotate = (p, ay, ax) => {
  const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax)
  const x1 = p.x * cy + p.z * sy
  const z1 = -p.x * sy + p.z * cy
  const y2 = p.y * cx - z1 * sx
  const z2 = p.y * sx + z1 * cx
  return { x: x1, y: y2, z: z2 }
}

const Scene3D = ({ className = '' }) => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf = 0, visible = true, t = 0
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const small = window.innerWidth < 640
    const field = Array.from({ length: small ? 36 : 80 }, () => ({
      x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: (Math.random() - 0.5) * 2,
    }))
    const ON = small ? 0 : 48
    const orb = Array.from({ length: ON }, (_, i) => {
      const k = (i + 0.5) / ON
      const phi = Math.acos(1 - 2 * k)
      const th = Math.PI * (1 + Math.sqrt(5)) * i
      return { x: Math.cos(th) * Math.sin(phi), y: Math.sin(th) * Math.sin(phi), z: Math.cos(phi) }
    })

    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05

      // Particle field
      const pts = field.map((p) => {
        const r = rotate(p, t * 0.06 + mouse.x * 0.35, mouse.y * 0.2 + Math.sin(t * 0.1) * 0.1)
        const s = 1 / (1.6 - r.z * 0.5)
        return { x: w / 2 + r.x * w * 0.62 * s, y: h / 2 + r.y * h * 0.62 * s, z: r.z }
      })
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y
          const d = Math.hypot(dx, dy)
          if (d < 120) {
            ctx.strokeStyle = `rgba(${ACCENT},${(1 - d / 120) * 0.14})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke()
          }
        }
      }
      pts.forEach((p) => {
        ctx.fillStyle = `rgba(${ACCENT},${0.25 + (p.z + 1) * 0.25})`
        ctx.beginPath(); ctx.arc(p.x, p.y, 1 + (p.z + 1) * 0.8, 0, Math.PI * 2); ctx.fill()
      })

      // Wireframe orb, tucked to the right edge so the face in the video stays clear
      if (ON) {
        const R = Math.min(w, h) * 0.13
        const cx = w * 0.9, cy = h * 0.3
        const op = orb.map((p) => {
          const r = rotate(p, t * 0.35 + mouse.x * 0.6, t * 0.18 + mouse.y * 0.4)
          const s = 1 / (1.8 - r.z * 0.5)
          return { x: cx + r.x * R * s * 1.4, y: cy + r.y * R * s * 1.4, z: r.z, ox: r.x, oy: r.y, oz: r.z }
        })
        for (let i = 0; i < op.length; i++) {
          for (let j = i + 1; j < op.length; j++) {
            const d3 = Math.hypot(op[i].ox - op[j].ox, op[i].oy - op[j].oy, op[i].oz - op[j].oz)
            if (d3 < 0.62) {
              const a = ((op[i].z + op[j].z) / 2 + 1) * 0.22 + 0.06
              ctx.strokeStyle = `rgba(${ACCENT},${a})`
              ctx.lineWidth = 1
              ctx.beginPath(); ctx.moveTo(op[i].x, op[i].y); ctx.lineTo(op[j].x, op[j].y); ctx.stroke()
            }
          }
        }
        op.forEach((p) => {
          ctx.fillStyle = `rgba(${ACCENT},${0.45 + (p.z + 1) * 0.28})`
          ctx.beginPath(); ctx.arc(p.x, p.y, 1.4 + (p.z + 1) * 0.9, 0, Math.PI * 2); ctx.fill()
        })
      }
    }

    const loop = () => {
      if (visible) { t += 0.016; draw() }
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    resize()
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw() })
    ro.observe(canvas.parentElement)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(canvas)

    if (reduce) {
      draw()
    } else {
      window.addEventListener('pointermove', onMove, { passive: true })
      raf = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect(); io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`} />
}

export default Scene3D