import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useShown } from '../useShown'

const Reveal = ({ children, className }) => {
  const ref = useRef(null)
  const shown = useShown(ref)

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={shown ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
