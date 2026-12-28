import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const roles = ['Frontend Engineer', 'Full-Stack Developer', 'UI/UX Designer']

const TypedRole = ({ start }) => {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const role = roles[index]

  useEffect(() => {
    if (!start || reduced) return
    let delay = deleting ? 32 : 68
    if (!deleting && length === role.length) delay = 2000
    if (deleting && length === 0) delay = 260

    const timer = setTimeout(() => {
      if (!deleting && length === role.length) setDeleting(true)
      else if (deleting && length === 0) {
        setDeleting(false)
        setIndex((index + 1) % roles.length)
      } else setLength(length + (deleting ? -1 : 1))
    }, delay)
    return () => clearTimeout(timer)
  }, [start, reduced, index, length, deleting, role])

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {reduced ? roles[0] : role.slice(0, length)}
        {!reduced && <span className="caret" />}
      </span>
    </>
  )
}

export default TypedRole
