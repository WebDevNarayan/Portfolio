import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { useShown } from '../useShown'

const TILE = 30
const MOUSE = 0.3
const STRENGTH = 0.1
const RELAX = 0.9

const vertex = `#version 300 es
out vec2 uv;
void main() {
  uv = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
}`

const fragment = `#version 300 es
precision highp float;
uniform highp sampler2D grid;
uniform sampler2D picture;
uniform float lod;
in vec2 uv;
out vec4 colour;
void main() {
  colour = textureLod(picture, uv - 0.02 * texture(grid, uv).rg, lod);
}`

const createGrid = (canvas, image, amount) => {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false })
  if (!gl) return null

  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  gl.useProgram(program)
  gl.uniform1i(gl.getUniformLocation(program, 'grid'), 0)
  gl.uniform1i(gl.getUniformLocation(program, 'picture'), 1)

  const texture = (unit, min, mag) => {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, mag)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  texture(1, gl.LINEAR_MIPMAP_LINEAR, gl.LINEAR)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  texture(0, gl.NEAREST, gl.NEAREST)

  const mouse = { x: 0, y: 0, vx: 0, vy: 0 }
  let cols, rows, data, ratio
  let left = 0
  let running = false

  const resize = () => {
    const { clientWidth, clientHeight } = canvas
    const density = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(clientWidth * density)
    canvas.height = Math.round(clientHeight * density)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.uniform1f(gl.getUniformLocation(program, 'lod'), Math.max(0, Math.log2(image.naturalWidth / canvas.width)))
    cols = Math.max(1, Math.round(clientWidth / TILE))
    rows = Math.max(1, Math.round(clientHeight / TILE))
    ratio = clientHeight / clientWidth
    data = new Float32Array(cols * rows * 2)
  }

  const step = () => {
    const radius = cols * MOUSE
    let largest = 0
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const i = 2 * (col + row * cols)
        data[i] *= RELAX
        data[i + 1] *= RELAX
        const distance = (cols * mouse.x - col) ** 2 / ratio + (rows * (1 - mouse.y) - row) ** 2
        if (distance < radius ** 2) {
          const power = Math.min(10, radius / Math.sqrt(distance))
          data[i] += amount * STRENGTH * 100 * mouse.vx * power
          data[i + 1] -= amount * STRENGTH * 100 * mouse.vy * power
        }
        largest = Math.max(largest, Math.abs(data[i]), Math.abs(data[i + 1]))
      }
    }
    mouse.vx *= 0.9
    mouse.vy *= 0.9
    return largest
  }

  const tick = (time, delta) => {
    left += Math.min(delta, 80)
    let largest = 1
    while (left >= 16) {
      largest = step()
      left -= 16.67
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG32F, cols, rows, 0, gl.RG, gl.FLOAT, data)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    canvas.style.visibility = 'visible'
    if (largest < 0.01) stop()
  }
  // The real picture shows whenever the grid is at rest
  const stop = () => {
    gsap.ticker.remove(tick)
    running = false
    canvas.style.visibility = 'hidden'
  }
  const start = () => {
    if (running) return
    running = true
    left = 16.67
    gsap.ticker.add(tick)
  }

  resize()
  return {
    resize: () => { stop(); resize() },
    stop,
    scatter: () => {
      for (let i = 0; i < data.length; i++) data[i] = amount * (Math.random() * 255 - 125)
      start()
    },
    move: (x, y, entering) => {
      mouse.vx = entering ? 0 : x - mouse.x
      mouse.vy = entering ? 0 : y - mouse.y
      mouse.x = x
      mouse.y = y
      start()
    },
  }
}

const GridImage = ({ src, alt, width, height, amount = 1, className = '', ...props }) => {
  const box = useRef(null)
  const image = useRef(null)
  const canvas = useRef(null)
  const reduced = useReducedMotion()
  const shown = useShown(box)

  useEffect(() => {
    if (!shown || reduced) return
    let grid
    let cancelled = false
    let inside = false
    const el = box.current

    const onMove = (e) => {
      const { left, top, width: w, height: h } = el.getBoundingClientRect()
      grid?.move((e.clientX - left) / w, (e.clientY - top) / h, !inside)
      inside = true
    }
    const onLeave = () => { inside = false }
    const sizes = new ResizeObserver(() => {
      if (grid && canvas.current.clientWidth !== Math.round(canvas.current.width / Math.min(window.devicePixelRatio || 1, 2))) grid.resize()
    })

    image.current.decode().then(() => {
      if (cancelled) return
      grid = createGrid(canvas.current, image.current, amount)
      grid?.scatter()
      sizes.observe(el)
    }).catch(() => {})
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelled = true
      grid?.stop()
      sizes.disconnect()
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [shown, reduced, amount])

  return (
    <motion.div
      ref={box}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
      initial={{ opacity: 0 }}
      animate={shown ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <img ref={image} src={src} alt={alt} width={width} height={height} className="h-full w-full object-cover object-top" {...props} />
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none invisible absolute inset-0 h-full w-full" />
    </motion.div>
  )
}

export default GridImage
