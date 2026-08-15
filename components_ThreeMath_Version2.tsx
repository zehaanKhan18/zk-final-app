import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useState } from 'react'

function RotatingMesh() {
  const ref = useRef<any>()
  useFrame((state, delta) => (ref.current.rotation.y += delta * 0.3))
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color={'#00ffb3'} />
    </mesh>
  )
}

export default function ThreeMath() {
  const [exporting, setExporting] = useState(false)

  async function exportPNG() {
    setExporting(true)
    try {
      const canvas = document.querySelector('canvas')
      if (!canvas) throw new Error('Canvas not found')
      const dataUrl = (canvas as HTMLCanvasElement).toDataURL('image/png')
      const a = document.createElement('a')
      a.href = dataUrl
      a.download = 'math-visual.png'
      a.click()
    } catch (err: any) {
      alert('Export error: ' + err.message)
    } finally {
      setExporting(false)
    }
  }

  return (
    <div>
      <div style={{ height: 240, background: '#0b1220' }}>
        <Canvas>
          <ambientLight />
          <pointLight position={[10, 10, 10]} />
          <RotatingMesh />
        </Canvas>
      </div>
      <div className="mt-2">
        <button onClick={exportPNG} className="px-4 py-2 bg-emerald-500 rounded">
          {exporting ? 'Exporting...' : 'Export PNG'}
        </button>
      </div>
    </div>
  )
}