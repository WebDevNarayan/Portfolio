import { gsap } from 'gsap'
import { RoughEase } from 'gsap/EasePack'

gsap.registerPlugin(RoughEase)

const rough = (points) => RoughEase.config({ template: 'none', strength: 4, points, taper: 'out', randomize: true, clamp: true })

export const flicker = rough(50)
export const longFlicker = rough(110)
