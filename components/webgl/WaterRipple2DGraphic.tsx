'use client'

import { useEffect, useRef } from 'react'

interface WaterRipple2DGraphicProps {
  id?: string
  height?: number
}

export const WaterRipple2DGraphic = ({
  id,
  height = 300,
}: WaterRipple2DGraphicProps) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // WebGL 2 setup will go here in the next steps
  }, [])

  return (
    <div
      id={id}
      style={{
        height: `{height}px`,
        width: '100vw',
        backgroundColor: '#000000',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ height: '100%', width: '100%', display: 'block' }}
      />
    </div>
  )
}

export default WaterRipple2DGraphic
