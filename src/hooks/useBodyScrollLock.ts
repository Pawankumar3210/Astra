import { useEffect, useRef } from 'react'

let lockCount = 0
let previousOverflow = ''

export function useBodyScrollLock(active: boolean) {
  const locked = useRef(false)

  useEffect(() => {
    if (!active) return

    if (lockCount === 0) {
      previousOverflow = document.body.style.overflow
    }
    if (!locked.current) {
      lockCount += 1
      locked.current = true
      document.body.style.overflow = 'hidden'
    }

    return () => {
      if (!locked.current) return
      locked.current = false
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) {
        document.body.style.overflow = previousOverflow
      }
    }
  }, [active])
}
