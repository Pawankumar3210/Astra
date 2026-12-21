import { useEffect, useRef, type RefObject } from 'react'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function getFocusable(root: HTMLElement) {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((node) => {
    if (node.hasAttribute('disabled') || node.getAttribute('aria-hidden') === 'true') return false
    if (node.closest('[inert]')) return false
    return node.getClientRects().length > 0
  })
}

export function useFocusTrap(
  active: boolean,
  containerRef: RefObject<HTMLElement | null>,
) {
  const lastInside = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!active) return
    const root = containerRef.current
    if (!root) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const nodes = getFocusable(root)
      const current = document.activeElement as HTMLElement | null

      if (!nodes.length) {
        event.preventDefault()
        root.focus()
        return
      }

      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      const inside = current && root.contains(current)

      if (!inside) {
        event.preventDefault()
        ;(event.shiftKey ? last : first).focus()
        return
      }

      if (event.shiftKey && (current === first || !nodes.includes(current))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (current === last || !nodes.includes(current))) {
        event.preventDefault()
        first.focus()
      } else if (current) {
        lastInside.current = current
      }
    }

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null
      if (target && root.contains(target)) {
        lastInside.current = target
        return
      }

      const nodes = getFocusable(root)
      const restore =
        lastInside.current && root.contains(lastInside.current) && nodes.includes(lastInside.current)
          ? lastInside.current
          : nodes[0]
      restore?.focus()
    }

    const initial = getFocusable(root)[0]
    if (initial && !root.contains(document.activeElement)) initial.focus()

    document.addEventListener('keydown', onKeyDown, true)
    document.addEventListener('focusin', onFocusIn, true)
    return () => {
      document.removeEventListener('keydown', onKeyDown, true)
      document.removeEventListener('focusin', onFocusIn, true)
    }
  }, [active, containerRef])
}
