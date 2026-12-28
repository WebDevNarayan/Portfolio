import Lenis from 'lenis'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const lenis = new Lenis({
  smoothWheel: !reduced,
  anchors: { immediate: reduced },
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
})
