'use client'

import { useGLTF , Center} from '@react-three/drei'
import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'

export default function Model({ modelPath, scale = 0.5, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const groupRef = useRef(null)

  const { scene } = useGLTF(modelPath)
  const gl = useThree((state) => state.gl)

  // Keeps printed labels sharp where the surface curves away from the camera
  useEffect(() => {
    const anisotropy = gl.capabilities.getMaxAnisotropy()
    scene.traverse(({ material }) => {
      if (!material?.map) return
      material.map.anisotropy = anisotropy
      material.map.needsUpdate = true
    })
  }, [scene, gl])

  // Initial pop-in animation
  useEffect(() => {
    if (!groupRef.current) return

    gsap.fromTo(
      groupRef.current.scale,
      { x: 0, y: 0, z: 0 },
      {
        x: scale,
        y: scale,
        z: scale,
        duration: 0.9,
        ease: 'power3.out'
      }
    )
  }, [scale])

  // Smooth scale updates when parent changes size
  useEffect(() => {
    if (!groupRef.current) return

    gsap.to(groupRef.current.scale, {
      x: scale,
      y: scale,
      z: scale,
      duration: 0.6,
      ease: "power2.out"
    })
  }, [scale])

  // Idle rotation
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.78 * delta // ~0.013 per frame at 60fps
    }
  })

  return (
    <group ref={groupRef} scale={scale} position={position} rotation={rotation}>
      <Center>
   <primitive object={scene} />
      </Center>
    </group>
  )
}
