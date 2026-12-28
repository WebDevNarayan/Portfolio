import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const Lines = ({ as: Tag = 'h2', lines, className, play }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-12%' })
  const show = play ?? inView

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className="block"
            initial={{ y: '115%' }}
            animate={show ? { y: 0 } : {}}
            transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export default Lines
