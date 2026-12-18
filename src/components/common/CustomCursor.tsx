import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)
    document.body.classList.add('custom-cursor-active')

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', onMove)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.body.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        className="custom-cursor"
        style={{ transform: `translate(calc(${pos.x}px - 14px), calc(${pos.y}px - 14px))` }}
      />
      <div
        className="custom-cursor-dot"
        style={{ transform: `translate(calc(${pos.x}px - 2px), calc(${pos.y}px - 2px))` }}
      />
    </>
  )
}