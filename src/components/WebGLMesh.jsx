import { useRef, useEffect } from 'react'
import * as THREE from 'three'
import './MeshBackground.css'

function WebGLMesh() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 60

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(window.devicePixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.domElement.style.position = 'fixed'
    renderer.domElement.style.top = '0'
    renderer.domElement.style.left = '0'
    renderer.domElement.style.zIndex = '-2'
    renderer.domElement.style.pointerEvents = 'none'
    container.appendChild(renderer.domElement)

    const light = new THREE.DirectionalLight(0xffffff, 0.8)
    light.position.set(0.5, 1, 1)
    scene.add(light)
    scene.add(new THREE.AmbientLight(0x404040, 0.6))

    const geo = new THREE.PlaneGeometry(120, 60, 80, 40)
    const mat = new THREE.MeshStandardMaterial({ color: 0x111122, metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x0a0b1a, emissiveIntensity: 0.6 })
    const plane = new THREE.Mesh(geo, mat)
    plane.rotation.x = -0.6
    plane.position.y = -10
    scene.add(plane)

    const verts = geo.attributes.position.array

    let frame = 0

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    function animate() {
      frame += 0.01
      for (let i = 0; i < verts.length; i += 3) {
        const x = verts[i]
        const y = verts[i + 1]
        verts[i + 2] = Math.sin((x + frame * 8) * 0.05) * 2.2 + Math.cos((y + frame * 6) * 0.04) * 1.2
      }
      geo.attributes.position.needsUpdate = true

      // slow color shift
      const t = Date.now() * 0.0002
      mat.emissive.setHSL(0.6 + Math.sin(t) * 0.07, 0.6, 0.05)

      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }

    window.addEventListener('resize', onResize)
    animate()

    return () => {
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={containerRef} className="webgl-mesh" />
}

export default WebGLMesh
