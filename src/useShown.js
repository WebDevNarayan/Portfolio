import { createContext, useContext } from 'react'
import { useInView } from 'framer-motion'

export const Ready = createContext(false)

// True once the loading screen is gone and the element has reached the bottom of the window
export const useShown = (ref) => {
  const ready = useContext(Ready)
  const inView = useInView(ref, { once: true })
  return ready && inView
}
