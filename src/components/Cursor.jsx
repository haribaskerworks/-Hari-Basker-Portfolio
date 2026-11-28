import { useEffect, useRef, useState } from 'react'
import './Cursor.css'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const pillRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setEnabled(pointerQuery.matches && !motionQuery.matches)
    sync()
    pointerQuery.addEventListener('change', sync)
    motionQuery.addEventListener('change', sync)
    return () => {
      pointerQuery.removeEventListener('change', sync)
      motionQuery.removeEventListener('change', sync)
    }
  }, [])

  useEffect(() => {
    if (!enabled) return
    const pill = pillRef.current
    const textEl = textRef.current
    if (!pill || !textEl) return

    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let lastTx = tx
    let rx = tx
    let ry = ty
    let tilt = -6
    let scale = 0.35
    let targetScale = 0.35
    let active = false
    let variant = 'view'
    let rafId = null

    const render = () => {
      const dx = tx - lastTx
      lastTx = tx

      rx += (tx - rx) * 0.2
      ry += (ty - ry) * 0.2
      scale += (targetScale - scale) * 0.22

      if (variant === 'open') {
        tilt += (0 - tilt) * 0.2
        pill.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`
      } else {
        const desiredTilt = Math.max(-16, Math.min(14, -6 + dx * 0.55))
        tilt += (desiredTilt - tilt) * 0.16

        const flipX = rx < 136 ? 14 : -10
        const flipY = ry < 56 ? 22 : -8
        const originX = rx < 136 ? '0%' : '-100%'
        const originY = ry < 56 ? '0%' : '-100%'

        pill.style.transform = `translate3d(${(rx + flipX).toFixed(1)}px, ${(ry + flipY).toFixed(1)}px, 0) translate(${originX}, ${originY}) rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }

      const targetRestTilt = variant === 'open' ? 0 : -6
      const settled =
        Math.abs(tx - rx) < 0.15 &&
        Math.abs(ty - ry) < 0.15 &&
        Math.abs(targetScale - scale) < 0.005 &&
        Math.abs(targetRestTilt - tilt) < 0.1

      if (!settled) {
        rafId = requestAnimationFrame(render)
      } else {
        rafId = null
      }
    }

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(render)
    }

    const updateTarget = (target) => {
      const viewTarget =
        target instanceof Element ? target.closest('[data-cursor-view]') : null

      if (viewTarget) {
        const label = viewTarget.getAttribute('data-cursor-view') || 'View'
        const nextVariant = viewTarget.getAttribute('data-cursor-variant') || 'view'
        if (textEl.textContent !== label) textEl.textContent = label
        if (variant !== nextVariant) {
          variant = nextVariant
          pill.dataset.variant = nextVariant
        }

        if (!active && scale < 0.45) {
          rx = tx
          ry = ty
          lastTx = tx
          tilt = variant === 'open' ? 0 : -6
        }
        active = true
        targetScale = 1
        pill.dataset.visible = 'true'
      } else {
        active = false
        targetScale = 0.35
        pill.dataset.visible = 'false'
      }
    }

    const onPointerMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      updateTarget(e.target)
      schedule()
    }

    const onPointerDown = () => {
      if (active) {
        targetScale = 0.92
        schedule()
      }
    }

    const onPointerUp = () => {
      if (active) {
        targetScale = 1
        schedule()
      }
    }

    const onMouseLeave = () => {
      active = false
      targetScale = 0.35
      pill.dataset.visible = 'false'
      schedule()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    document.documentElement.addEventListener('mouseleave', onMouseLeave)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      document.documentElement.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div
      className="cursor-view-pill"
      ref={pillRef}
      data-visible="false"
      data-variant="view"
      aria-hidden="true"
    >
      <span ref={textRef}>View</span>
    </div>
  )
}
