'use client'

import { useEffect, useState, type ComponentType, type ReactNode } from 'react'

type NavbarComponent = ComponentType

/**
 * Keep the 1k-line interactive Navbar out of first-load JS.
 * Static header (children) works without JS; hydrate the full nav on first intent.
 */
export default function NavbarGate({ children }: { children: ReactNode }) {
  const [Navbar, setNavbar] = useState<NavbarComponent | null>(null)

  useEffect(() => {
    let cancelled = false
    let loaded = false

    const load = () => {
      if (loaded) return
      loaded = true
      void import('./Navbar')
        .then((mod) => {
          if (!cancelled) setNavbar(() => mod.default)
        })
        .catch((error) => {
          console.error('Failed to load navbar', error)
          loaded = false
        })
    }

    const header = document.querySelector('[data-navbar-static]')
    const onIntent = () => load()
    header?.addEventListener('pointerdown', onIntent, { once: true, passive: true })
    header?.addEventListener('focusin', onIntent, { once: true })
    header?.addEventListener('keydown', onIntent, { once: true })

    return () => {
      cancelled = true
      header?.removeEventListener('pointerdown', onIntent)
      header?.removeEventListener('focusin', onIntent)
      header?.removeEventListener('keydown', onIntent)
    }
  }, [])

  if (Navbar) return <Navbar />
  return <>{children}</>
}
