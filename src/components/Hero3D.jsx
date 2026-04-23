import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls, Environment, MeshDistortMaterial } from '@react-three/drei'
import { useRef } from 'react'

function FloatingSphere() {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (ref.current) ref.current.rotation.y = Math.sin(t * 0.3) * 0.2
  })
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.9}>
      <mesh ref={ref} castShadow receiveShadow>
          <sphereGeometry args={[5.8, 64, 64]} />
          <MeshDistortMaterial
            color="#3b82f6"
            attach="material"
            distort={0.4}
            speed={1.5}
            roughness={0.1}
            metalness={0.8}
            emissive="#050505"
            emissiveIntensity={0.8}
          />
        </mesh>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 24], fov: 40 }}
      style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 10, 7]} intensity={0.8} />
      <FloatingSphere />
      <Environment preset="city" />
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
    </Canvas>
  )
}
