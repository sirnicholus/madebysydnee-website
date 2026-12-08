'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { navigation } from './content'
import { BookButton, Wordmark } from './Editorial'

export function SiteHeader() {
  const path = usePathname()
  return <HeaderMenu key={path} path={path} />
}

function HeaderMenu({ path }: { path: string | null }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const wide = matchMedia('(min-width: 800px)')
    const links = Array.from(nav.current!.querySelectorAll('a'))
    links[0]?.focus()
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); menuButton.current?.focus() }
      if (e.key !== 'Tab') return
      const items = [menuButton.current, ...links]
      const index = items.findIndex(item => item === document.activeElement)
      e.preventDefault()
      items[(index + (e.shiftKey ? -1 : 1) + items.length) % items.length]?.focus()
    }
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !nav.current?.contains(e.target) && !menuButton.current?.contains(e.target)) close()
    }
    wide.addEventListener('change', close)
    document.addEventListener('keydown', keys)
    document.addEventListener('pointerdown', outside)
    return () => {
      wide.removeEventListener('change', close)
      document.removeEventListener('keydown', keys)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open])
  return <header className="site-header"><div className="shell header-inner">
    <Wordmark />
    <button ref={menuButton} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
      <span aria-hidden="true">{open ? '×' : '☰'}</span>
    </button>
    <nav ref={nav} className={`primary-nav ${open ? 'is-open' : ''}`} id="primary-nav" aria-label="Main navigation">
      {navigation.map(({ label, href }) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <BookButton label="BOOK YOUR STYLE" compact current={path === '/book'} />
  </div></header>
}
