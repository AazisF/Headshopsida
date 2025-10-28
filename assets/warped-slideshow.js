import EmblaCarousel from 'embla-carousel'

document.addEventListener('DOMContentLoaded', () => {
  const emblaNode = document.querySelector('.embla')
  if (!emblaNode) return

  const viewport = emblaNode
  const container = emblaNode.querySelector('.embla__container')

  const embla = EmblaCarousel(viewport, {
    loop: true,
    align: 'start',
    speed: 3,
    draggable: true
  })

  // Autoplay
  const autoplay = () => {
    if (!embla) return
    embla.scrollNext()
  }
  setInterval(autoplay, 3000)

  // Warp effect (basic wave distortion using Three.js)
  const canvas = document.querySelector('.main-slideshow_webgl')
  if (canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    camera.position.z = 5

    const geometry = new THREE.PlaneGeometry(10, 5, 32, 32)
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true })
    const plane = new THREE.Mesh(geometry, material)
    scene.add(plane)

    function animate() {
      requestAnimationFrame(animate)
      plane.rotation.x = Math.sin(Date.now() * 0.001) * 0.05
      plane.rotation.y = Math.cos(Date.now() * 0.001) * 0.05
      renderer.render(scene, camera)
    }
    animate()
  }
})
