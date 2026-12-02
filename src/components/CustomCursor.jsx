import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    setEnabled(true)

    const pos = {
      tx: -100,
      ty: -100,
      dx: -100,
      dy: -100,
      rx: -100,
      ry: -100,
    }

    let visible = false
    let pressed = false
    let interactive = false
    let darkZone = false
    let cursorLabel = ''
    let rafId = 0

    const applyClasses = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      const label = labelRef.current
      if (!dot || !ring || !label) return

      dot.dataset.visible = visible ? 'true' : 'false'
      dot.dataset.pressed = pressed ? 'true' : 'false'
      dot.dataset.dark = darkZone ? 'true' : 'false'
      dot.dataset.hasLabel = cursorLabel ? 'true' : 'false'

      ring.dataset.visible = visible ? 'true' : 'false'
      ring.dataset.pressed = pressed ? 'true' : 'false'
      ring.dataset.interactive = interactive ? 'true' : 'false'
      ring.dataset.dark = darkZone ? 'true' : 'false'
      ring.dataset.hasLabel = cursorLabel ? 'true' : 'false'

      if (label.textContent !== cursorLabel) {
        label.textContent = cursorLabel
      }
    }

    const inspectTarget = (el) => {
      if (!el || !(el instanceof Element)) {
        interactive = false
        darkZone = false
        cursorLabel = ''
        return
      }
      const labeledEl = el.closest('[data-cursor]')
      cursorLabel = labeledEl ? labeledEl.getAttribute('data-cursor') || '' : ''

      const clickEl = el.closest('a, button, [role="button"], input, textarea, select')
      interactive = Boolean(clickEl || labeledEl)

      const darkEl = el.closest('footer#kontak, #fullscreen-menu, [data-cursor-theme="dark"]')
      darkZone = Boolean(darkEl) || document.documentElement.classList.contains('dark')
    }

    const onPointerMove = (e) => {
      pos.tx = e.clientX
      pos.ty = e.clientY
      if (!visible) {
        pos.dx = e.clientX
        pos.dy = e.clientY
        pos.rx = e.clientX
        pos.ry = e.clientY
        visible = true
      }
      inspectTarget(e.target)
      applyClasses()
    }

    const onPointerDown = () => {
      pressed = true
      applyClasses()
    }

    const onPointerUp = () => {
      pressed = false
      applyClasses()
    }

    const onLeave = () => {
      visible = false
      pressed = false
      cursorLabel = ''
      applyClasses()
    }

    const tick = () => {
      // Dot snaps almost instantaneously; outer ring springs with organic lag
      pos.dx += (pos.tx - pos.dx) * 0.55
      pos.dy += (pos.ty - pos.dy) * 0.55
      pos.rx += (pos.tx - pos.rx) * 0.16
      pos.ry += (pos.ty - pos.ry) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.dx}px, ${pos.dy}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0) translate(-50%, -50%)`
      }

      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="custom-cursor-label" />
      </div>
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  )
}
