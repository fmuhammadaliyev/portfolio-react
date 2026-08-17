import { useEffect, useState } from 'react'

export default function CoordReadout() {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const pad = (n) => String(n).padStart(4, '0')

  return (
    <div id="coord">
      X: {pad(pos.x)} &nbsp; Y: {pad(pos.y)}
    </div>
  )
}
