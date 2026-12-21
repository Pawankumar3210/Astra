import { useEffect, useRef } from 'react'

const locks = new Set<symbol>()
let previousInert = false
let previousAriaHidden: string | null = null

export function useInertAppShell(active: boolean) {
  const id = useRef(Symbol('astra-overlay'))

  useEffect(() => {
    if (!active) return
    const shell = document.querySelector<HTMLElement>('.app-shell')
    if (!shell) return
    const lockId = id.current

    if (locks.size === 0) {
      previousInert = shell.inert
      previousAriaHidden = shell.getAttribute('aria-hidden')
    }
    locks.add(lockId)
    shell.inert = true
    shell.setAttribute('aria-hidden', 'true')

    return () => {
      locks.delete(lockId)
      if (locks.size === 0) {
        shell.inert = previousInert
        if (previousAriaHidden === null) shell.removeAttribute('aria-hidden')
        else shell.setAttribute('aria-hidden', previousAriaHidden)
      }
    }
  }, [active])
}
