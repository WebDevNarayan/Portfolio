import { useEffect, useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { flicker } from '../flicker'
import { useShown } from '../useShown'

const randomLetter = () => String.fromCharCode(97 + Math.floor(Math.random() * 26))

const playChars = (el, each, delay) => {
  const timeline = gsap.timeline()
  el.querySelectorAll('[data-char]').forEach((char, i) => {
    const at = delay + (i + 1) * each
    const letter = char.dataset.char
    const width = char.getBoundingClientRect().width
    timeline
      .call(() => { char.style.width = `${width}px`; char.textContent = randomLetter() }, null, at)
      .to(char, { opacity: 1, duration: 0.03 }, at)
      .call(() => { char.textContent = randomLetter() }, null, at + 0.06)
      .call(() => { char.textContent = letter; char.style.width = '' }, null, at + 0.12)
  })
  return timeline
}

const playWords = (el, each, delay) =>
  gsap.to(el.querySelectorAll('[data-word]'), {
    opacity: 1,
    duration: 1,
    delay,
    stagger: { each, from: 'random' },
    ease: flicker,
  })

// "chars" decodes one letter at a time, "words" flickers the words on in a random order
const Split = ({ text, effect = 'words', each = effect === 'chars' ? 0.08 : 0.09, delay = effect === 'chars' ? 0 : 0.3, className = '', onDone }) => {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const shown = useShown(ref)
  const done = useRef(onDone)
  useEffect(() => { done.current = onDone })

  useLayoutEffect(() => {
    if (reduced) return
    const el = ref.current
    const parts = el.querySelectorAll('[data-char],[data-word]')
    gsap.set(parts, { opacity: 0 })
    if (!shown) return
    const animation = (effect === 'chars' ? playChars : playWords)(el, each, delay)
    animation.eventCallback('onComplete', () => done.current?.())
    return () => {
      animation.kill()
      parts.forEach((part) => { if (part.dataset.char) part.textContent = part.dataset.char })
    }
  }, [shown, reduced, text, effect, each, delay])

  const words = text.split(' ')

  if (effect === 'words') {
    return (
      <span ref={ref} className={className}>
        {words.map((word, i) => <span key={i}><span data-word>{word}</span>{i < words.length - 1 && ' '}</span>)}
      </span>
    )
  }

  return (
    <span ref={ref} className={className}>
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span key={i}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, j) => <span key={j} data-char={char} className="inline-block text-center">{char}</span>)}
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </span>
  )
}

export default Split
