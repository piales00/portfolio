import { useEffect, useRef } from 'react'

const CH = ' .·:-=+*#'

export function Field() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = ref.current!
    const x = c.getContext('2d')!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const css = getComputedStyle(document.documentElement)
    const color = css.getPropertyValue('--field').trim() || '#1f5a2c'
    const hot = css.getPropertyValue('--acc').trim() || '#3dff7a'
    let w = 0, h = 0, cw = 0, chh = 0, cols = 0, rows = 0, raf = 0, visible = true
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    function size() {
      const dpr = Math.min(devicePixelRatio, 2)
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * dpr
      c.height = h * dpr
      x.setTransform(dpr, 0, 0, dpr, 0, 0)
      const fs = w < 600 ? 11 : 13
      x.font = `500 ${fs}px "JetBrains Mono", monospace`
      x.textBaseline = 'top'
      cw = fs * 0.6
      chh = fs * 1.25
      cols = Math.ceil(w / cw)
      rows = Math.ceil(h / chh)
    }

    function frame(t: number) {
      m.x += (m.tx - m.x) * 0.08
      m.y += (m.ty - m.y) * 0.08
      x.clearRect(0, 0, w, h)
      const s = t * 0.00035
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const px = i * cw, py = j * chh
          let v = Math.sin(i * 0.09 + s * 2) + Math.cos(j * 0.14 - s * 1.4) + Math.sin((i + j) * 0.05 + s)
          v = (v + 3) / 6
          const dx = px - m.x, dy = py - m.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const ring = d < 220 ? Math.max(0, 1 - d / 220) : 0
          v = Math.min(1, v * 0.75 + ring * 0.9)
          const k = Math.floor(v * (CH.length - 1))
          if (k === 0) continue
          x.fillStyle = ring > 0.45 ? hot : color
          x.fillText(CH[k], px, py)
        }
      }
      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      m.tx = e.clientX - r.left
      m.ty = e.clientY - r.top
    }
    const leave = () => { m.tx = -9999; m.ty = -9999 }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(frame)
    })

    size()
    document.fonts?.ready.then(size)
    io.observe(c)
    addEventListener('resize', size)
    addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      removeEventListener('resize', size)
      removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return <canvas ref={ref} className="field" aria-hidden />
}
