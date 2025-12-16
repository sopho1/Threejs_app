import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass'

export default function ThreeScene() {
  const mountRef = useRef(null)
  const tooltipRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    /* ================= SCENE ================= */
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000010)

    /* ================= CAMERA ================= */
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 100)
    camera.position.set(0, 0, 4)

    /* ================= RENDERER ================= */
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    /* ================= POSTPROCESSING ================= */
    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(
      new UnrealBloomPass(
        new THREE.Vector2(mount.clientWidth, mount.clientHeight),
        1.2,
        0.4,
        0.85
      )
    )

    /* ================= CONTROLS ================= */
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enablePan = false
    controls.minDistance = 1.5
    controls.maxDistance = 8

    /* ================= LIGHTS ================= */
    scene.add(new THREE.AmbientLight(0xffffff, 0.3))
    const sun = new THREE.DirectionalLight(0xffffff, 1)
    sun.position.set(5, 10, 7.5)
    scene.add(sun)

    /* ================= TEXTURES ================= */
    const loader = new THREE.TextureLoader()
    const dayMap = loader.load('https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg')
    const nightMap = loader.load('https://threejs.org/examples/textures/planets/earth_lights_2048.png')
    const cloudMap = loader.load('https://threejs.org/examples/textures/planets/earth_clouds_1024.png')
    const borderMap = loader.load('https://raw.githubusercontent.com/creativetimofficial/public-assets/master/argon-dashboard-pro/assets/img/earth-borders.png')

    const earthRadius = 1

    /* ================= EARTH ================= */
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(earthRadius, 64, 64),
      new THREE.MeshPhongMaterial({
        map: dayMap,
        emissiveMap: nightMap,
        emissiveIntensity: 1,
        specular: new THREE.Color(0x333333),
      })
    )
    scene.add(earth)

    /* ================= BORDERS ================= */
    scene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(earthRadius * 1.001, 64, 64),
        new THREE.MeshBasicMaterial({ map: borderMap, transparent: true, opacity: 0.35 })
      )
    )

    /* ================= CLOUDS ================= */
    const clouds = new THREE.Mesh(
      new THREE.SphereGeometry(earthRadius * 1.01, 64, 64),
      new THREE.MeshPhongMaterial({ map: cloudMap, transparent: true, opacity: 0.4 })
    )
    scene.add(clouds)

    /* ================= ATMOSPHERE ================= */
    scene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(earthRadius * 1.06, 64, 64),
        new THREE.MeshBasicMaterial({
          color: 0x4da6ff,
          transparent: true,
          opacity: 0.08,
          side: THREE.BackSide,
        })
      )
    )

    /* ================= STARS ================= */
    const starsGeo = new THREE.BufferGeometry()
    const starPos = []
    for (let i = 0; i < 2000; i++) {
      starPos.push((Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200, (Math.random() - 0.5) * 200)
    }
    starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
    scene.add(new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.25 })))

    /* ================= HELPERS ================= */
    function latLngToVec3(lat, lon, r) {
      const phi = (90 - lat) * (Math.PI / 180)
      const theta = (lon + 180) * (Math.PI / 180)
      return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      )
    }

    /* ================= CITIES ================= */
    const cities = [
      { name: 'New York', lat: 40.7, lon: -74 },
      { name: 'London', lat: 51.5, lon: -0.1 },
      { name: 'Paris', lat: 48.8, lon: 2.3 },
      { name: 'Tokyo', lat: 35.6, lon: 139.6 },
      { name: 'Dubai', lat: 25.2, lon: 55.3 },
      { name: 'Singapore', lat: 1.3, lon: 103.8 },
    ]

    const cityGroup = new THREE.Group()
    scene.add(cityGroup)

    const cityMeshes = []

    cities.forEach(city => {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          color: 0x66ccff,
          transparent: true,
          opacity: 0.9,
          blending: THREE.AdditiveBlending,
        })
      )
      sprite.scale.set(0.15, 0.15, 1)
      sprite.position.copy(latLngToVec3(city.lat, city.lon, earthRadius + 0.02))
      sprite.userData.city = city
      cityMeshes.push(sprite)
      cityGroup.add(sprite)
    })

    /* ================= FLIGHT ARCS ================= */
    cities.forEach((a, i) => {
      if (!cities[i + 1]) return
      const start = latLngToVec3(a.lat, a.lon, earthRadius + 0.02)
      const end = latLngToVec3(cities[i + 1].lat, cities[i + 1].lon, earthRadius + 0.02)

      const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(earthRadius * 1.4)
      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      const points = curve.getPoints(64)

      const arc = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color: 0x66ccff, transparent: true, opacity: 0.6 })
      )
      scene.add(arc)
    })

    /* ================= RAYCASTING ================= */
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    function onClick(e) {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const hits = raycaster.intersectObjects(cityMeshes)
      if (hits.length) {
        const city = hits[0].object.userData.city
        tooltipRef.current.innerText = city.name
        tooltipRef.current.style.opacity = 1

        const target = latLngToVec3(city.lat, city.lon, 2.5)
        camera.position.lerp(target, 0.25)
        controls.target.copy(latLngToVec3(city.lat, city.lon, earthRadius))
      }
    }

    renderer.domElement.addEventListener('click', onClick)

    /* ================= ANIMATION ================= */
    const clock = new THREE.Clock()
    let req
    function animate() {
      const t = clock.getElapsedTime()

      earth.rotation.y += 0.0006
      clouds.rotation.y += 0.001
      cityGroup.rotation.y += 0.0006

      cityMeshes.forEach((m, i) => {
        const s = 1 + Math.sin(t * 3 + i) * 0.4
        m.scale.setScalar(0.15 * s)
      })

      controls.update()
      composer.render()
      req = requestAnimationFrame(animate)
    }
    animate()

    /* ================= RESIZE ================= */
    function onResize() {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h)
      composer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    /* ================= CLEANUP ================= */
    return () => {
      cancelAnimationFrame(req)
      window.removeEventListener('resize', onResize)
      renderer.domElement.removeEventListener('click', onClick)
      controls.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      <div
        ref={tooltipRef}
        style={{
          position: 'absolute',
          bottom: 20,
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '6px 12px',
          background: 'rgba(0,0,0,0.75)',
          color: '#fff',
          borderRadius: 6,
          fontSize: 14,
          opacity: 0,
          pointerEvents: 'none',
          transition: 'opacity 0.3s',
        }}
      />
    </>
  )
}
